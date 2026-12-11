///|
pub(all) enum JointType {
  Fixed
  Revolute(@math.Vec3)
  FreeFlyer
}

///|
pub(all) struct Body {
  name : String
  parent : Int32
  joint : JointType
  placement : @math.SE3
  inertia : @math.Inertia
}

///|
pub struct Joint {
  body : Body
  iq : Int32
  iv : Int32
  width : Int32
}

///|
pub struct Model {
  joints : ReadOnlyArray[Joint]
  nq : Int32
  nv : Int32
}

///|
pub fn build(bodies : Array[Body]) -> Model raise {
  let mut nq = 0
  let mut nv = 0
  let names : Map[String, Bool] = Map([])
  let joints = ReadOnlyArray::makei(bodies.length(), i => {
    let b = bodies[i]
    guard b.parent >= -1 && b.parent < i && !names.contains(b.name) else {
      fail("invalid parent or duplicate body: " + b.name)
    }
    names[b.name] = true
    let joint = match b.joint {
      Revolute(axis) => Revolute(axis.unit())
      other => other
    }
    let (q, v) = match joint {
      Fixed => (0, 0)
      Revolute(_) => (1, 1)
      FreeFlyer => (7, 6)
    }
    let placement : @math.SE3 = {
      p: b.placement.p,
      r: b.placement.r.normalized(),
    }
    let j = { body: { ..b, joint, placement, }, iq: nq, iv: nv, width: v, }
    nq += q
    nv += v
    j
  })
  { joints, nq, nv, }
}

///|
pub struct Data {
  world : Array[@math.SE3]
  relative : Array[@math.SE3]
  velocity : Array[@math.Motion]
  acceleration : Array[@math.Motion]
}

///|
pub fn zero_motion() -> @math.Motion {
  { linear: @math.zero(), angular: @math.zero(), }
}

///|
pub fn Model::data(m : Model) -> Data {
  let n = m.joints.length()
  {
    world: Array::make(n, @math.identity()),
    relative: Array::make(n, @math.identity()),
    velocity: Array::make(n, zero_motion()),
    acceleration: Array::make(n, zero_motion()),
  }
}
