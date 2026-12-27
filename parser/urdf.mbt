///|
fn origin(n : Node?) -> @math.SE3 raise {
  guard n is Some(o) else { return @math.identity() }
  let r = o.optional_vec("rpy", @math.zero())
  {
    p: o.optional_vec("xyz", @math.zero()),
    r: @math.so3_exp(@math.vec(0, 0, r.z))
    .compose(@math.so3_exp(@math.vec(0, r.y, 0)))
    .compose(@math.so3_exp(@math.vec(r.x, 0, 0))),
  }
}

///|
fn rotated_tensor(r : @math.Quat, a : @math.Mat3) -> @math.Mat3 {
  let rot = @math.Mat3::from_quat(r)
  rot.mul(a).mul(rot.transpose())
}

///|
fn checked(
  n : Node,
  m : Double,
  p : @math.Vec3,
  t : @math.Mat3,
) -> @math.Inertia raise {
  @math.inertia(m, p, t) catch {
    _ =>
      n.bad(
        "inertia", "expected positive mass, positive definite inertia and valid principal moments",
      )
  }
}

///|
fn urdf_inertia(link : Node) -> @math.Inertia raise {
  guard link.child("inertial") is Some(i) else { return @math.massless() }
  let x = origin(i.child("origin"))
  let t = i.need("inertia")
  let xy = t.scalar("ixy")
  let xz = t.scalar("ixz")
  let yz = t.scalar("iyz")
  let a : @math.Mat3 = {
    row0: @math.vec(t.scalar("ixx"), xy, xz),
    row1: @math.vec(xy, t.scalar("iyy"), yz),
    row2: @math.vec(xz, yz, t.scalar("izz")),
  }
  checked(t, i.need("mass").scalar("value"), x.p, rotated_tensor(x.r, a))
}

///|
fn parse_urdf_limit(joint_node : Node) -> @model.JointLimit raise {
  guard joint_node.child("limit") is Some(lim) else {
    return @model.JointLimit::unbounded()
  }
  let lower : Double? = if lim.attrs.contains("lower") {
    Some(lim.scalar("lower"))
  } else {
    None
  }
  let upper : Double? = if lim.attrs.contains("upper") {
    Some(lim.scalar("upper"))
  } else {
    None
  }
  let effort : Double? = if lim.attrs.contains("effort") {
    let e = lim.scalar("effort")
    guard e >= 0 else { lim.bad("effort", "expected non-negative effort") }
    Some(e)
  } else {
    None
  }
  let velocity : Double? = if lim.attrs.contains("velocity") {
    let v = lim.scalar("velocity")
    guard v >= 0 else { lim.bad("velocity", "expected non-negative velocity") }
    Some(v)
  } else {
    None
  }
  if lower is Some(lo) && upper is Some(hi) {
    guard lo <= hi else { lim.bad("upper", "lower limit exceeds upper limit") }
  }
  { lower, upper, effort, velocity, }
}

///|
fn parse_urdf_dynamics(joint_node : Node) -> @model.JointDynamics raise {
  guard joint_node.child("dynamics") is Some(jdyn) else {
    return @model.JointDynamics::zero()
  }
  let damping = jdyn.optional_scalar("damping", 0.0)
  let friction = jdyn.optional_scalar("friction", 0.0)
  guard damping >= 0 else {
    jdyn.bad("damping", "expected non-negative damping")
  }
  guard friction >= 0 else {
    jdyn.bad("friction", "expected non-negative friction")
  }
  { damping, friction, armature: 0.0, }
}

///|
fn parse_urdf_geometry_shape(geom_node : Node) -> @model.GeometryShape raise {
  if geom_node.child("box") is Some(b) {
    let full = b.vec("size")
    guard full.x > 0 && full.y > 0 && full.z > 0 else {
      b.bad("size", "expected positive box dimensions")
    }
    // URDF <box size="lx ly lz"/> specifies full side lengths; GeometryShape::Box stores half-extents.
    return Box(full.scale(0.5))
  }
  if geom_node.child("sphere") is Some(s) {
    let r = s.scalar("radius")
    guard r > 0 else { s.bad("radius", "expected positive radius") }
    return Sphere(r)
  }
  if geom_node.child("cylinder") is Some(c) {
    let r = c.scalar("radius")
    let len = c.scalar("length")
    guard r > 0 && len > 0 else {
      c.bad("length", "expected positive cylinder radius and length")
    }
    return Cylinder(r, len * 0.5)
  }
  if geom_node.child("mesh") is Some(m) {
    let filename = m.attr("filename")
    let scale = m.optional_vec("scale", @math.vec(1, 1, 1))
    guard scale.x > 0 && scale.y > 0 && scale.z > 0 else {
      m.bad("scale", "expected positive mesh scale")
    }
    return Mesh(filename, scale)
  }
  geom_node.bad("geometry", "missing or unsupported geometry shape")
}

///|
fn parse_rgba_node(
  mat_node : Node?,
  palette : Map[String, (Double, Double, Double, Double)],
) -> (Double, Double, Double, Double) raise {
  guard mat_node is Some(m) else { return (0.7, 0.7, 0.7, 1.0) }
  if m.child("color") is Some(c) && c.attrs.contains("rgba") {
    let v = c.numbers("rgba", 4)
    return (v[0], v[1], v[2], v[3])
  }
  if m.attrs.get("name") is Some(name) && palette.get(name) is Some(rgba) {
    return rgba
  }
  (0.7, 0.7, 0.7, 1.0)
}

///|
fn collect_urdf_link_geoms(
  link : Node,
  link_name : String,
  joint_index : Int32,
  palette : Map[String, (Double, Double, Double, Double)],
  out : Array[@model.GeometryObject],
) -> Unit raise {
  let mut col_idx = 0
  let mut vis_idx = 0
  for child in link.children {
    if child.name == "collision" || child.name == "visual" {
      let role : @model.GeometryRole = if child.name == "collision" {
        Collision
      } else {
        Visual
      }
      let idx = if child.name == "collision" {
        let cur = col_idx
        col_idx += 1
        cur
      } else {
        let cur = vis_idx
        vis_idx += 1
        cur
      }
      let gname = child.attrs
        .get("name")
        .unwrap_or(link_name + "_" + child.name + "_" + idx.to_string())
      let placement = origin(child.child("origin"))
      let shape = parse_urdf_geometry_shape(child.need("geometry"))
      let rgba = parse_rgba_node(child.child("material"), palette)
      out.push({
        name: gname,
        parent_joint: joint_index,
        placement,
        shape,
        role,
        material: @model.ContactMaterial::default(),
        rgba,
      })
    }
  }
}

///|
/// Parse a URDF 1.0 XML robot description into a MoonRBD Model.
/// Supports fixed, revolute, continuous, prismatic, planar, and floating joints,
/// plus limits, dynamics, visual/collision geometries, and body/joint frames.
pub fn parse_urdf(
  source : String,
  free_flyer~ : Bool = false,
) -> @model.Model raise {
  let root = parse_xml(source)
  guard root.name == "robot" else { root.bad("", "expected robot") }
  compile_urdf(root, free_flyer)
}

///|
fn compile_urdf(root : Node, free_flyer : Bool) -> @model.Model raise {
  let palette : Map[String, (Double, Double, Double, Double)] = Map([])
  for n in root.children {
    if n.name == "material" && n.attrs.get("name") is Some(mname) {
      if n.child("color") is Some(c) && c.attrs.contains("rgba") {
        let v = c.numbers("rgba", 4)
        palette[mname] = (v[0], v[1], v[2], v[3])
      }
    }
  }
  let links : Map[String, Node] = Map([])
  let incoming : Map[String, Node] = Map([])
  let children : Map[String, Array[Node]] = Map([])
  for n in root.children {
    if n.name == "link" {
      let name = n.attr("name")
      guard !links.contains(name) else { n.bad("name", "duplicate link") }
      links[name] = n
    }
  }
  let names : Map[String, Bool] = Map([])
  for n in root.children {
    if n.name == "joint" {
      let name = n.attr("name")
      guard !names.contains(name) else { n.bad("name", "duplicate joint") }
      names[name] = true
      let p = n.need("parent")
      let c = n.need("child")
      let parent = p.attr("link")
      let child = c.attr("link")
      guard links.contains(parent) else {
        p.bad("link", "unknown parent " + parent)
      }
      guard links.contains(child) && !incoming.contains(child) else {
        c.bad("link", "unknown child or multiple parents")
      }
      incoming[child] = n
      match children.get(parent) {
        Some(list) => list.push(n)
        None => children[parent] = [n]
      }
    }
  }
  let bases = links.keys().filter(fn(k) { !incoming.contains(k) }).collect()
  guard bases.length() == 1 else { root.bad("link", "expected one root link") }
  let bodies : Array[@model.Body] = []
  let limits : Array[@model.JointLimit] = []
  let dynamics : Array[@model.JointDynamics] = []
  let frames : Array[@model.Frame] = []
  let geoms : Array[@model.GeometryObject] = []
  fn visit(
    name : String,
    parent : Int32,
    kind : @model.JointType,
    x : @math.SE3,
    lim : @model.JointLimit,
    jdyn : @model.JointDynamics,
    joint_name : String?,
  ) -> Unit raise {
    let index = bodies.length()
    let link_node = links[name]
    bodies.push({
      name,
      parent,
      joint: kind,
      placement: x,
      inertia: urdf_inertia(link_node),
    })
    limits.push(lim)
    dynamics.push(jdyn)
    frames.push({
      name,
      parent_joint: index,
      placement: @math.identity(),
      kind: Body,
    })
    if joint_name is Some(jn) && jn != name {
      let fk : @model.FrameKind = match kind {
        Fixed => FixedJoint
        _ => Joint
      }
      frames.push({
        name: jn,
        parent_joint: index,
        placement: @math.identity(),
        kind: fk,
      })
    }
    collect_urdf_link_geoms(link_node, name, index, palette, geoms)
    if children.get(name) is Some(kids) {
      for n in kids {
        let jtype = n.attr("type")
        let joint : @model.JointType = match jtype {
          "fixed" => Fixed
          "revolute" | "continuous" => {
            let axis = match n.child("axis") {
              Some(a) => a.vec("xyz")
              None => @math.vec(1, 0, 0)
            }
            Revolute(axis.unit() catch { _ => n.bad("axis", "zero axis") })
          }
          "prismatic" => {
            let axis = match n.child("axis") {
              Some(a) => a.vec("xyz")
              None => @math.vec(1, 0, 0)
            }
            Prismatic(axis.unit() catch { _ => n.bad("axis", "zero axis") })
          }
          "planar" => {
            if n.child("axis") is Some(a) {
              let ax = a.vec("xyz").unit() catch {
                  _ => a.bad("xyz", "zero axis")
                }
              guard ax.cross(@math.vec(0, 0, 1)).norm() < 1.0e-6 else {
                a.bad("xyz", "URDF planar joint requires z-axis normal (0 0 1)")
              }
            }
            Planar
          }
          "floating" => FreeFlyer
          _ => n.bad("type", "unsupported URDF joint")
        }
        visit(
          n.need("child").attr("link"),
          index,
          joint,
          origin(n.child("origin")),
          parse_urdf_limit(n),
          parse_urdf_dynamics(n),
          Some(n.attr("name")),
        )
      }
    }
  }
  let root_joint : @model.JointType = if free_flyer { FreeFlyer } else { Fixed }
  visit(
    bases[0],
    -1,
    root_joint,
    @math.identity(),
    @model.JointLimit::unbounded(),
    @model.JointDynamics::zero(),
    None,
  )
  guard bodies.length() == links.length() else {
    root.bad("joint", "disconnected cycle")
  }
  @model.build_full(bodies, frames~, limits~, dynamics~, geoms~)
}
