///|
const PI : Double = 3.14159265358979323846

///|
priv struct MjCompiler {
  angle_scale : Double
  eulerseq : String
  global_coords : Bool
  inertia_from_geom : String
  autolimits : Bool
}

///|
priv struct MjDefaultClass {
  tags : Map[String, Map[String, String]]
}

///|
fn MjDefaultClass::empty() -> MjDefaultClass {
  { tags: Map([]), }
}

///|
fn MjDefaultClass::clone(self : MjDefaultClass) -> MjDefaultClass {
  let tags : Map[String, Map[String, String]] = Map([])
  for tag, attrs in self.tags {
    let copy : Map[String, String] = Map([])
    for k, v in attrs {
      copy[k] = v
    }
    tags[tag] = copy
  }
  { tags, }
}

///|
fn MjDefaultClass::overlay(self : MjDefaultClass, node : Node) -> Unit {
  for child in node.children {
    if child.name == "default" {
      continue
    }
    let map = match self.tags.get(child.name) {
      Some(m) => m
      None => {
        let m : Map[String, String] = Map([])
        self.tags[child.name] = m
        m
      }
    }
    for k, v in child.attrs {
      map[k] = v
    }
  }
}

///|
fn collect_defaults(
  node : Node,
  parent_cls : MjDefaultClass,
  classes : Map[String, MjDefaultClass],
) -> Unit raise {
  let cls = parent_cls.clone()
  cls.overlay(node)
  let name = node.attrs.get("class").unwrap_or("main")
  if name != "main" && classes.contains(name) {
    node.bad("class", "duplicate MJCF default class " + name)
  }
  classes[name] = cls
  for child in node.children {
    if child.name == "default" {
      collect_defaults(child, cls, classes)
    }
  }
}

///|
fn resolve_node(
  node : Node,
  tag_override : String,
  active_class : String,
  classes : Map[String, MjDefaultClass],
) -> Node raise {
  let cls_name = node.attrs.get("class").unwrap_or(active_class)
  let merged : Map[String, String] = Map([])
  // Apply "main" defaults first, then specific class if different.
  if classes.get("main") is Some(main_cls) {
    if main_cls.tags.get(tag_override) is Some(d) {
      for k, v in d {
        merged[k] = v
      }
    }
  }
  if cls_name != "main" {
    match classes.get(cls_name) {
      Some(cls) =>
        if cls.tags.get(tag_override) is Some(d) {
          for k, v in d {
            merged[k] = v
          }
        }
      None =>
        if node.attrs.contains("class") {
          node.bad("class", "unknown MJCF default class " + cls_name)
        }
    }
  }
  for k, v in node.attrs {
    merged[k] = v
  }
  { ..node, attrs: merged, }
}

///|
fn parse_mj_compiler(root : Node) -> MjCompiler raise {
  let mut angle_scale = PI / 180.0
  let mut eulerseq = "xyz"
  let mut global_coords = false
  let mut inertia_from_geom = "auto"
  let mut autolimits = true
  if root.child("compiler") is Some(c) {
    if c.attrs.get("angle") is Some(a) {
      match a {
        "degree" => angle_scale = PI / 180.0
        "radian" => angle_scale = 1.0
        _ => c.bad("angle", "expected degree or radian")
      }
    }
    if c.attrs.get("eulerseq") is Some(seq) {
      ignore(
        @math.Quat::from_euler(seq, @math.zero()) catch {
          _ => c.bad("eulerseq", "invalid Euler sequence")
        },
      )
      eulerseq = seq
    }
    if c.attrs.get("coordinate") is Some(coord) {
      match coord {
        "local" => global_coords = false
        "global" => global_coords = true
        _ => c.bad("coordinate", "expected local or global")
      }
    }
    if c.attrs.get("inertiafromgeom") is Some(ifg) {
      match ifg {
        "auto" | "true" | "false" => inertia_from_geom = ifg
        _ => c.bad("inertiafromgeom", "expected auto, true or false")
      }
    }
    if c.attrs.get("autolimits") is Some(al) {
      match al {
        "true" => autolimits = true
        "false" => autolimits = false
        _ => c.bad("autolimits", "expected true or false")
      }
    }
  }
  { angle_scale, eulerseq, global_coords, inertia_from_geom, autolimits, }
}

///|
fn mj_pose(n : Node, comp : MjCompiler) -> @math.SE3 raise {
  let mut orient_count = 0
  for key in ["quat", "euler", "axisangle", "xyaxes", "zaxis"] {
    if n.attrs.contains(key) {
      orient_count += 1
    }
  }
  guard orient_count <= 1 else {
    n.bad("quat", "multiple orientation attributes specified")
  }
  let r = if n.attrs.contains("quat") {
    let v = n.numbers("quat", 4)
    @math.Quat::from_wxyz(v[0], v[1], v[2], v[3]).normalized() catch {
      _ => n.bad("quat", "invalid quaternion")
    }
  } else if n.attrs.contains("euler") {
    let e = n.vec("euler").scale(comp.angle_scale)
    @math.Quat::from_euler(comp.eulerseq, e) catch {
      _ => n.bad("euler", "invalid euler orientation")
    }
  } else if n.attrs.contains("axisangle") {
    let v = n.numbers("axisangle", 4)
    @math.Quat::from_axis_angle(
      @math.vec(v[0], v[1], v[2]),
      v[3] * comp.angle_scale,
    ) catch {
      _ => n.bad("axisangle", "invalid axisangle orientation")
    }
  } else if n.attrs.contains("xyaxes") {
    let v = n.numbers("xyaxes", 6)
    @math.Quat::from_xyaxes(
      @math.vec(v[0], v[1], v[2]),
      @math.vec(v[3], v[4], v[5]),
    ) catch {
      _ => n.bad("xyaxes", "invalid xyaxes orientation")
    }
  } else if n.attrs.contains("zaxis") {
    let z = n.vec("zaxis")
    @math.Quat::from_zaxis(z) catch {
      _ => n.bad("zaxis", "invalid zaxis orientation")
    }
  } else {
    @math.Quat::identity()
  }
  { p: n.optional_vec("pos", @math.zero()), r, }
}

///|
fn parse_mj_contact_material(g : Node) -> @model.ContactMaterial raise {
  let def = @model.ContactMaterial::default()
  let friction = if g.attrs.contains("friction") {
    let vals = g.any_numbers("friction")
    guard vals.length() >= 1 && vals.length() <= 3 else {
      g.bad("friction", "expected 1 to 3 friction values")
    }
    for v in vals {
      guard v >= 0 else { g.bad("friction", "expected non-negative friction") }
    }
    let f0 = vals[0]
    let f1 = if vals.length() >= 2 { vals[1] } else { def.friction.y }
    let f2 = if vals.length() >= 3 { vals[2] } else { def.friction.z }
    @math.vec(f0, f1, f2)
  } else {
    def.friction
  }
  let condim = g.optional_int("condim", def.condim)
  guard condim == 1 || condim == 3 || condim == 4 || condim == 6 else {
    g.bad("condim", "expected condim in {1, 3, 4, 6}")
  }
  let contype = g.optional_int("contype", def.contype)
  let conaffinity = g.optional_int("conaffinity", def.conaffinity)
  let solref = if g.attrs.contains("solref") {
    let v = g.numbers("solref", 2)
    (v[0], v[1])
  } else {
    def.solref
  }
  let solimp = if g.attrs.contains("solimp") {
    let v = g.any_numbers("solimp")
    guard v.length() >= 3 && v.length() <= 5 else {
      g.bad("solimp", "expected 3 to 5 solimp values")
    }
    (v[0], v[1], v[2])
  } else {
    def.solimp
  }
  { friction, condim, contype, conaffinity, solref, solimp, }
}

///|
fn parse_mj_geom_shape_and_pose(
  g : Node,
  comp : MjCompiler,
) -> (@model.GeometryShape, @math.SE3) raise {
  let gtype = g.attrs.get("type").unwrap_or("sphere")
  if g.attrs.contains("fromto") {
    let ft = g.numbers("fromto", 6)
    let p1 = @math.vec(ft[0], ft[1], ft[2])
    let p2 = @math.vec(ft[3], ft[4], ft[5])
    let d = p2.minus(p1)
    let len = d.norm()
    guard len > 0 else { g.bad("fromto", "degenerate fromto endpoints") }
    let half_len = len * 0.5
    let r = @math.Quat::from_zaxis(d) catch {
      _ => g.bad("fromto", "invalid fromto axis")
    }
    let pose : @math.SE3 = { p: p1.plus(p2).scale(0.5), r, }
    let sizes = g.any_numbers("size")
    guard sizes.length() >= 1 && sizes[0] > 0 else {
      g.bad("size", "expected positive size for fromto geom")
    }
    let shape : @model.GeometryShape = match gtype {
      "capsule" => Capsule(sizes[0], half_len)
      "cylinder" => Cylinder(sizes[0], half_len)
      "box" => {
        let sy = if sizes.length() >= 2 { sizes[1] } else { sizes[0] }
        guard sy > 0 else { g.bad("size", "expected positive size") }
        Box(@math.vec(sizes[0], sy, half_len))
      }
      "ellipsoid" => {
        let sy = if sizes.length() >= 2 { sizes[1] } else { sizes[0] }
        guard sy > 0 else { g.bad("size", "expected positive size") }
        Ellipsoid(@math.vec(sizes[0], sy, half_len))
      }
      _ => g.bad("fromto", "fromto not supported for geom type " + gtype)
    }
    return (shape, pose)
  }
  let pose = mj_pose(g, comp)
  let shape : @model.GeometryShape = match gtype {
    "plane" => Plane(@math.vec(0, 0, 1))
    "sphere" => {
      let s = g.any_numbers("size")
      guard s.length() >= 1 && s[0] > 0 else {
        g.bad("size", "expected positive sphere radius")
      }
      Sphere(s[0])
    }
    "box" => {
      let h = g.vec("size")
      guard h.x > 0 && h.y > 0 && h.z > 0 else {
        g.bad("size", "expected positive half-sizes")
      }
      Box(h)
    }
    "capsule" => {
      let s = g.numbers("size", 2)
      guard s[0] > 0 && s[1] > 0 else {
        g.bad("size", "expected positive capsule radius and half-length")
      }
      Capsule(s[0], s[1])
    }
    "cylinder" => {
      let s = g.numbers("size", 2)
      guard s[0] > 0 && s[1] > 0 else {
        g.bad("size", "expected positive cylinder radius and half-length")
      }
      Cylinder(s[0], s[1])
    }
    "ellipsoid" => {
      let e = g.vec("size")
      guard e.x > 0 && e.y > 0 && e.z > 0 else {
        g.bad("size", "expected positive ellipsoid semi-axes")
      }
      Ellipsoid(e)
    }
    "mesh" => {
      let mname = g.attr("mesh")
      Mesh(mname, @math.vec(1, 1, 1))
    }
    _ => g.bad("type", "unsupported MJCF geom type " + gtype)
  }
  (shape, pose)
}

///|
fn geom_local_inertia(
  g : Node,
  shape : @model.GeometryShape,
) -> @math.Inertia? raise {
  let vol = match shape {
    Plane(_) | Mesh(_, _) => return None
    Sphere(r) => 4.0 / 3.0 * PI * r * r * r
    Box(h) => 8.0 * h.x * h.y * h.z
    Cylinder(r, h) => 2.0 * PI * r * r * h
    Capsule(r, h) => 2.0 * PI * r * r * h + 4.0 / 3.0 * PI * r * r * r
    Ellipsoid(e) => 4.0 / 3.0 * PI * e.x * e.y * e.z
  }
  let m = if g.attrs.contains("mass") {
    g.scalar("mass")
  } else {
    let rho = g.optional_scalar("density", 1000.0)
    guard rho >= 0 else { g.bad("density", "expected non-negative density") }
    if rho == 0 {
      return None
    }
    vol * rho
  }
  guard m > 0 else { g.bad("mass", "expected positive mass") }
  let t = match shape {
    Sphere(r) => {
      let iv = 0.4 * m * r * r
      @math.diagonal(iv, iv, iv)
    }
    Box(h) =>
      @math.diagonal(
        m * (h.y * h.y + h.z * h.z) / 3.0,
        m * (h.x * h.x + h.z * h.z) / 3.0,
        m * (h.x * h.x + h.y * h.y) / 3.0,
      )
    Cylinder(r, h) => {
      let izz = 0.5 * m * r * r
      let ixx = m * (0.25 * r * r + h * h / 3.0)
      @math.diagonal(ixx, ixx, izz)
    }
    Capsule(r, h) => {
      let vc = 2.0 * PI * r * r * h
      let vs = 4.0 / 3.0 * PI * r * r * r
      let mc = m * vc / (vc + vs)
      let ms = m * vs / (vc + vs)
      let izz = 0.5 * mc * r * r + 0.4 * ms * r * r
      let ixx = mc * (0.25 * r * r + h * h / 3.0) +
        ms * (0.4 * r * r + h * h + 0.75 * r * h)
      @math.diagonal(ixx, ixx, izz)
    }
    Ellipsoid(e) =>
      @math.diagonal(
        0.2 * m * (e.y * e.y + e.z * e.z),
        0.2 * m * (e.x * e.x + e.z * e.z),
        0.2 * m * (e.x * e.x + e.y * e.y),
      )
    Plane(_) | Mesh(_, _) => return None
  }
  Some(checked(g, m, @math.zero(), t))
}

///|
fn parse_mj_explicit_inertia(
  i : Node,
  comp : MjCompiler,
) -> @math.Inertia raise {
  let x = mj_pose(i, comp)
  let mass = i.scalar("mass")
  let tensor = if i.attrs.contains("fullinertia") {
    let f = i.numbers("fullinertia", 6)
    // MuJoCo fullinertia order: ixx iyy izz ixy ixz iyz
    @math.Mat3::from_rows(
      @math.vec(f[0], f[3], f[4]),
      @math.vec(f[3], f[1], f[5]),
      @math.vec(f[4], f[5], f[2]),
    )
  } else {
    let d = i.vec("diaginertia")
    @math.diagonal(d.x, d.y, d.z)
  }
  checked(i, mass, x.p, rotated_tensor(x.r, tensor))
}

///|
fn parse_mj_joint_meta(
  j : Node,
  kind : String,
  comp : MjCompiler,
) -> (@model.JointLimit, @model.JointDynamics) raise {
  let limited_str = j.attrs.get("limited").unwrap_or("auto")
  let has_range = j.attrs.contains("range")
  let is_limited = match limited_str {
    "true" => true
    "false" => false
    "auto" => comp.autolimits && has_range
    _ => j.bad("limited", "expected true, false or auto")
  }
  let limit : @model.JointLimit = if is_limited && has_range {
    let rng = j.numbers("range", 2)
    let scale = if kind == "hinge" { comp.angle_scale } else { 1.0 }
    let lo = rng[0] * scale
    let hi = rng[1] * scale
    guard lo <= hi else { j.bad("range", "lower range exceeds upper range") }
    { lower: Some(lo), upper: Some(hi), effort: None, velocity: None, }
  } else {
    @model.JointLimit::unbounded()
  }
  let damping = j.optional_scalar("damping", 0.0)
  let friction = j.optional_scalar("frictionloss", 0.0)
  let armature = j.optional_scalar("armature", 0.0)
  guard damping >= 0 else { j.bad("damping", "expected non-negative damping") }
  guard friction >= 0 else {
    j.bad("frictionloss", "expected non-negative frictionloss")
  }
  guard armature >= 0 else {
    j.bad("armature", "expected non-negative armature")
  }
  (limit, { damping, friction, armature, })
}

///|
fn parse_mj_geom_object(
  g : Node,
  fallback_name : String,
  parent_joint : Int32,
  frame_shift : @math.SE3,
  shape : @model.GeometryShape,
  local_pose : @math.SE3,
) -> @model.GeometryObject raise {
  let name = g.attrs.get("name").unwrap_or(fallback_name)
  let material = parse_mj_contact_material(g)
  let rgba = if g.attrs.contains("rgba") {
    let v = g.numbers("rgba", 4)
    (v[0], v[1], v[2], v[3])
  } else {
    (0.5, 0.5, 0.5, 1.0)
  }
  let role : @model.GeometryRole = if material.contype == 0 &&
    material.conaffinity == 0 {
    Visual
  } else {
    Both
  }
  {
    name,
    parent_joint,
    placement: frame_shift.compose(local_pose),
    shape,
    role,
    material,
    rgba,
  }
}

///|
/// Parse a MuJoCo MJCF XML model into a MoonRBD Model.
/// Supports <compiler>, <option>, nested <default> class inheritance,
/// multi-joint bodies with nonzero joint pos, all orientation encodings,
/// explicit full/diag inertia and composite multi-geom inertia, sites, geoms, and actuators.
pub fn parse_mjcf(source : String) -> @model.Model raise {
  let root = parse_xml(source)
  guard root.name == "mujoco" else { root.bad("", "expected mujoco") }
  compile_mjcf(root)
}

///|
fn compile_mjcf(root : Node) -> @model.Model raise {
  for child in root.children {
    match child.name {
      "tendon" | "flexcomp" | "equality" =>
        child.bad("", "unsupported MJCF section " + child.name)
      _ => ()
    }
  }
  let comp = parse_mj_compiler(root)
  let mut gravity = @math.vec(0, 0, -9.81)
  let mut timestep = 0.002
  if root.child("option") is Some(opt) {
    gravity = opt.optional_vec("gravity", gravity)
    timestep = opt.optional_scalar("timestep", timestep)
  }
  let classes : Map[String, MjDefaultClass] = Map([])
  let base_cls = MjDefaultClass::empty()
  classes["main"] = base_cls
  for child in root.children {
    if child.name == "default" {
      collect_defaults(child, base_cls, classes)
    }
  }
  let world = root.need("worldbody")
  let bodies : Array[@model.Body] = []
  let limits : Array[@model.JointLimit] = []
  let dynamics : Array[@model.JointDynamics] = []
  let frames : Array[@model.Frame] = []
  let geoms : Array[@model.GeometryObject] = []
  let joint_map : Map[String, Int32] = Map([])
  let mut auto_geom_id = 0
  let mut auto_body_id = 0
  // Parse world-level static geoms and sites directly under <worldbody>.
  for child in world.children {
    if child.name == "geom" {
      let rg = resolve_node(child, "geom", "main", classes)
      let (shape, pose) = parse_mj_geom_shape_and_pose(rg, comp)
      let fallback = "world_geom_" + auto_geom_id.to_string()
      auto_geom_id += 1
      geoms.push(
        parse_mj_geom_object(rg, fallback, -1, @math.identity(), shape, pose),
      )
    } else if child.name == "site" {
      let rs = resolve_node(child, "site", "main", classes)
      let sname = rs.attrs
        .get("name")
        .unwrap_or("world_site_" + frames.length().to_string())
      frames.push({
        name: sname,
        parent_joint: -1,
        placement: mj_pose(rs, comp),
        kind: Sensor,
      })
    }
  }
  fn visit(
    n : Node,
    parent : Int32,
    parent_world : @math.SE3,
    parent_shift_inv : @math.SE3,
    inherited_class : String,
  ) -> Unit raise {
    let active_class = n.attrs.get("childclass").unwrap_or(inherited_class)
    if active_class != "main" && !classes.contains(active_class) {
      n.bad("childclass", "unknown MJCF default class " + active_class)
    }
    let body_name = match n.attrs.get("name") {
      Some(s) => s
      None => {
        let id = auto_body_id
        auto_body_id += 1
        "body_" + id.to_string()
      }
    }
    let raw_pose = mj_pose(n, comp)
    let rel_from_parent_body = if comp.global_coords {
      parent_world.inverse().compose(raw_pose)
    } else {
      raw_pose
    }
    let body_world = if comp.global_coords {
      raw_pose
    } else {
      parent_world.compose(rel_from_parent_body)
    }
    let rel_from_parent_joint = parent_shift_inv.compose(rel_from_parent_body)
    // Parse all geoms in body local coordinates first (for both collision & inertia inference).
    let local_geoms : Array[(Node, @model.GeometryShape, @math.SE3)] = []
    let mut inferred = @math.massless()
    for c in n.children {
      if c.name == "geom" {
        let rg = resolve_node(c, "geom", active_class, classes)
        let (shape, gpose) = parse_mj_geom_shape_and_pose(rg, comp)
        local_geoms.push((rg, shape, gpose))
        if geom_local_inertia(rg, shape) is Some(gi) {
          inferred = inferred.plus(gpose.act_inertia(gi))
        }
      }
    }
    let body_inertia = match comp.inertia_from_geom {
      "true" => inferred
      "false" =>
        match n.child("inertial") {
          Some(i) => parse_mj_explicit_inertia(i, comp)
          None => @math.massless()
        }
      _ =>
        match n.child("inertial") {
          Some(i) => parse_mj_explicit_inertia(i, comp)
          None => inferred
        }
    }
    let js = n.children
      .iter()
      .filter(fn(c) { c.name == "joint" || c.name == "freejoint" })
      .collect()
    let mut final_joint_idx = -1
    let mut shift_inv = @math.identity()
    if js.is_empty() {
      let idx = bodies.length()
      bodies.push({
        parent,
        name: body_name,
        joint: Fixed,
        placement: rel_from_parent_joint,
        inertia: body_inertia,
      })
      limits.push(@model.JointLimit::unbounded())
      dynamics.push(@model.JointDynamics::zero())
      frames.push({
        name: body_name,
        parent_joint: idx,
        placement: @math.identity(),
        kind: Body,
      })
      final_joint_idx = idx
    } else {
      let mut cur_parent = parent
      let mut prev_pos = @math.zero()
      for k in 0..<js.length() {
        let raw_j = js[k]
        let is_free_tag = raw_j.name == "freejoint"
        let rj = if is_free_tag {
          raw_j
        } else {
          resolve_node(raw_j, "joint", active_class, classes)
        }
        let kind = if is_free_tag {
          "free"
        } else {
          rj.attrs.get("type").unwrap_or("hinge")
        }
        let jpos = if is_free_tag {
          @math.zero()
        } else {
          rj.optional_vec("pos", @math.zero())
        }
        let jtype : @model.JointType = match kind {
          "free" => {
            guard cur_parent == -1 && js.length() == 1 else {
              rj.bad("type", "free joint must be sole joint at world root")
            }
            FreeFlyer
          }
          "hinge" => {
            let axis = rj.optional_vec("axis", @math.vec(0, 0, 1))
            Revolute(axis.unit() catch { _ => rj.bad("axis", "zero axis") })
          }
          "slide" => {
            let axis = rj.optional_vec("axis", @math.vec(0, 0, 1))
            Prismatic(axis.unit() catch { _ => rj.bad("axis", "zero axis") })
          }
          "ball" => Spherical
          _ => rj.bad("type", "unsupported MJCF joint type " + kind)
        }
        let (jlim, jdyn) = if is_free_tag {
          (@model.JointLimit::unbounded(), @model.JointDynamics::zero())
        } else {
          parse_mj_joint_meta(rj, kind, comp)
        }
        let is_last = k == js.length() - 1
        let placement : @math.SE3 = if k == 0 {
          rel_from_parent_joint.compose({ p: jpos, r: @math.Quat::identity(), })
        } else {
          { p: jpos.minus(prev_pos), r: @math.Quat::identity(), }
        }
        let node_name = if is_last {
          body_name
        } else {
          body_name + "__j" + k.to_string()
        }
        let this_shift_inv : @math.SE3 = {
          p: jpos.neg(),
          r: @math.Quat::identity(),
        }
        let node_inertia = if is_last {
          this_shift_inv.act_inertia(body_inertia)
        } else {
          @math.massless()
        }
        let idx = bodies.length()
        bodies.push({
          parent: cur_parent,
          name: node_name,
          joint: jtype,
          placement,
          inertia: node_inertia,
        })
        limits.push(jlim)
        dynamics.push(jdyn)
        if rj.attrs.get("name") is Some(jname) {
          joint_map[jname] = idx
          if jname != node_name {
            frames.push({
              name: jname,
              parent_joint: idx,
              placement: @math.identity(),
              kind: Joint,
            })
          }
        }
        if is_last {
          frames.push({
            name: body_name,
            parent_joint: idx,
            placement: this_shift_inv,
            kind: Body,
          })
          final_joint_idx = idx
          shift_inv = this_shift_inv
        }
        cur_parent = idx
        prev_pos = jpos
      }
    }
    for entry in local_geoms {
      let (rg, shape, gpose) = entry
      let fallback = body_name + "_geom_" + auto_geom_id.to_string()
      auto_geom_id += 1
      geoms.push(
        parse_mj_geom_object(
          rg, fallback, final_joint_idx, shift_inv, shape, gpose,
        ),
      )
    }
    for c in n.children {
      if c.name == "site" {
        let rs = resolve_node(c, "site", active_class, classes)
        let sname = rs.attrs
          .get("name")
          .unwrap_or(body_name + "_site_" + frames.length().to_string())
        frames.push({
          name: sname,
          parent_joint: final_joint_idx,
          placement: shift_inv.compose(mj_pose(rs, comp)),
          kind: Sensor,
        })
      }
    }
    for c in n.children {
      if c.name == "body" {
        visit(c, final_joint_idx, body_world, shift_inv, active_class)
      }
    }
  }
  for c in world.children {
    if c.name == "body" {
      visit(c, -1, @math.identity(), @math.identity(), "main")
    }
  }
  guard !bodies.is_empty() else { world.bad("body", "missing body") }
  // Parse <actuator> definitions targeting named joints.
  let actuators : Array[@model.ActuatorSpec] = []
  if root.child("actuator") is Some(act_root) {
    for a in act_root.children {
      let tag = a.name
      match tag {
        "motor" | "position" | "velocity" | "general" => {
          let ra = resolve_node(a, tag, "main", classes)
          let jname = ra.attr("joint")
          let jidx = match joint_map.get(jname) {
            Some(i) => i
            None => ra.bad("joint", "unknown actuator target joint " + jname)
          }
          let aname = ra.attrs
            .get("name")
            .unwrap_or(tag + "_" + actuators.length().to_string())
          let gear = if ra.attrs.contains("gear") {
            let gvals = ra.any_numbers("gear")
            guard gvals.length() >= 1 else {
              ra.bad("gear", "expected gear value")
            }
            gvals[0]
          } else {
            1.0
          }
          let ctrl_range : (Double, Double)? = if ra.attrs.contains("ctrlrange") {
            let cr = ra.numbers("ctrlrange", 2)
            guard cr[0] <= cr[1] else {
              ra.bad("ctrlrange", "lower ctrlrange exceeds upper")
            }
            Some((cr[0], cr[1]))
          } else {
            None
          }
          let force_range : (Double, Double)? = if ra.attrs.contains(
              "forcerange",
            ) {
            let fr = ra.numbers("forcerange", 2)
            guard fr[0] <= fr[1] else {
              ra.bad("forcerange", "lower forcerange exceeds upper")
            }
            Some((fr[0], fr[1]))
          } else {
            None
          }
          let kind : @model.ActuatorKind = match tag {
            "motor" => Motor
            "position" =>
              Position(
                ra.optional_scalar("kp", 1.0),
                ra.optional_scalar("kv", 0.0),
              )
            "velocity" => Velocity(ra.optional_scalar("kv", 1.0))
            _ => General
          }
          actuators.push({
            name: aname,
            joint_index: jidx,
            kind,
            gear,
            ctrl_range,
            force_range,
          })
        }
        _ => a.bad("", "unsupported MJCF actuator type " + tag)
      }
    }
  }
  @model.build_full(
    bodies,
    frames~,
    limits~,
    dynamics~,
    geoms~,
    actuators~,
    gravity~,
    timestep~,
  )
}
