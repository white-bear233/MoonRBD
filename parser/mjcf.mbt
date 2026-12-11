///|
fn mj_pose(n : Node) -> @math.SE3 raise {
  for key in ["euler", "axisangle", "xyaxes", "zaxis"] {
    if n.attrs.contains(key) {
      n.bad(key, "use quat for MJCF orientation")
    }
  }
  let r = if n.attrs.contains("quat") {
    let v = n.numbers("quat", 4)
    let q : @math.Quat = { w: v[0], x: v[1], y: v[2], z: v[3], }
    q.normalized() catch {
      _ => n.bad("quat", "invalid quaternion")
    }
  } else {
    @math.identity().r
  }
  { p: n.optional_vec("pos", @math.zero()), r, }
}

///|
fn mj_inertia(body : Node) -> @math.Inertia raise {
  if body.child("inertial") is Some(i) {
    let x = mj_pose(i)
    let d = i.vec("diaginertia")
    return checked(
      i,
      i.scalar("mass"),
      x.p,
      rotated_tensor(x.r, @math.diagonal(d.x, d.y, d.z)),
    )
  }
  guard body.child("geom") is Some(g) else { return @math.massless() }
  guard body.children.iter().filter(fn(n) { n.name == "geom" }).count() == 1 &&
    g.attr("type") == "box" else {
    g.bad("type", "inertia inference requires one box")
  }
  let h = g.vec("size")
  guard h.x > 0 && h.y > 0 && h.z > 0 else {
    g.bad("size", "expected positive half-sizes")
  }
  let m = if g.attrs.contains("mass") {
    g.scalar("mass")
  } else {
    let rho = if g.attrs.contains("density") {
      g.scalar("density")
    } else {
      1000.0
    }
    8 * h.x * h.y * h.z * rho
  }
  let x = mj_pose(g)
  let t = @math.diagonal(
    m * (h.y * h.y + h.z * h.z) / 3,
    m * (h.x * h.x + h.z * h.z) / 3,
    m * (h.x * h.x + h.y * h.y) / 3,
  )
  checked(g, m, x.p, rotated_tensor(x.r, t))
}

///|
pub fn parse_mjcf(source : String) -> @model.Model raise {
  let root = parse_xml(source)
  guard root.name == "mujoco" else { root.bad("", "expected mujoco") }
  let world = root.need("worldbody")
  let bodies : Array[@model.Body] = []
  fn visit(n : Node, parent : Int32) -> Unit raise {
    let js = n.children
      .iter()
      .filter(fn(c) { c.name == "joint" || c.name == "freejoint" })
      .collect()
    guard js.length() <= 1 else {
      n.bad("joint", "one joint per body supported")
    }
    let joint : @model.JointType = if js.is_empty() {
      Fixed
    } else {
      let j = js[0]
      let kind = if j.name == "freejoint" {
        "free"
      } else {
        j.attrs.get("type").unwrap_or("hinge")
      }
      match kind {
        "free" => {
          guard parent == -1 else {
            j.bad("type", "free joint must be at root")
          }
          FreeFlyer
        }
        "hinge" => {
          guard j.optional_vec("pos", @math.zero()).norm() == 0 else {
            j.bad("pos", "hinge must be at body origin")
          }
          let axis = j.optional_vec("axis", @math.vec(0, 0, 1))
          Revolute(axis.unit() catch { _ => j.bad("axis", "zero axis") })
        }
        _ => j.bad("type", "unsupported MJCF joint")
      }
    }
    let i = bodies.length()
    bodies.push({
      parent,
      name: n.attr("name"),
      joint,
      placement: mj_pose(n),
      inertia: mj_inertia(n),
    })
    for c in n.children {
      if c.name == "body" {
        visit(c, i)
      }
    }
  }
  for c in world.children {
    if c.name == "body" {
      visit(c, -1)
    }
  }
  guard !bodies.is_empty() else { world.bad("body", "missing body") }
  @model.build(bodies)
}
