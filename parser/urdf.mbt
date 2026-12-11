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
  fn row(v : @math.Vec3) -> @math.Vec3 {
    r.rotate(a.apply(r.inverse().rotate(v)))
  }
  {
    row0: row(@math.vec(1, 0, 0)),
    row1: row(@math.vec(0, 1, 0)),
    row2: row(@math.vec(0, 0, 1)),
  }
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
      n.bad("inertia", "expected positive mass and positive definite inertia")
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
pub fn parse_urdf(source : String) -> @model.Model raise {
  let root = parse_xml(source)
  guard root.name == "robot" else { root.bad("", "expected robot") }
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
  fn visit(
    name : String,
    parent : Int32,
    kind : @model.JointType,
    x : @math.SE3,
  ) -> Unit raise {
    let index = bodies.length()
    bodies.push({
      name,
      parent,
      joint: kind,
      placement: x,
      inertia: urdf_inertia(links[name]),
    })
    if children.get(name) is Some(kids) {
      for n in kids {
        let joint : @model.JointType = match n.attr("type") {
          "fixed" => Fixed
          "revolute" | "continuous" => {
            let axis = match n.child("axis") {
              Some(a) => a.vec("xyz")
              None => @math.vec(1, 0, 0)
            }
            Revolute(axis.unit() catch { _ => n.bad("axis", "zero axis") })
          }
          _ => n.bad("type", "unsupported URDF joint")
        }
        visit(
          n.need("child").attr("link"),
          index,
          joint,
          origin(n.child("origin")),
        )
      }
    }
  }
  visit(bases[0], -1, Fixed, @math.identity())
  guard bodies.length() == links.length() else {
    root.bad("joint", "disconnected cycle")
  }
  @model.build(bodies)
}
