///|
pub(all) enum JointType {
  Fixed
  Revolute(@math.Vec3)
  Prismatic(@math.Vec3)
  Planar
  Spherical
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
pub(all) enum FrameKind {
  Body
  Joint
  FixedJoint
  Sensor
  Operational
}

///|
pub(all) struct Frame {
  name : String
  parent_joint : Int32
  placement : @math.SE3
  kind : FrameKind
}

///|
pub(all) struct JointLimit {
  lower : Double?
  upper : Double?
  effort : Double?
  velocity : Double?
}

///|
pub fn JointLimit::unbounded() -> JointLimit {
  { lower: None, upper: None, effort: None, velocity: None, }
}

///|
pub(all) struct JointDynamics {
  damping : Double
  friction : Double
  armature : Double
}

///|
pub fn JointDynamics::zero() -> JointDynamics {
  { damping: 0.0, friction: 0.0, armature: 0.0, }
}

///|
pub(all) enum GeometryShape {
  Plane(@math.Vec3)
  Sphere(Double)
  Box(@math.Vec3)
  Capsule(Double, Double)
  Cylinder(Double, Double)
  Ellipsoid(@math.Vec3)
  Mesh(String, @math.Vec3)
}

///|
pub(all) struct ContactMaterial {
  friction : @math.Vec3
  condim : Int32
  contype : Int32
  conaffinity : Int32
  solref : (Double, Double)
  solimp : (Double, Double, Double)
}

///|
pub fn ContactMaterial::default() -> ContactMaterial {
  {
    friction: @math.vec(1.0, 0.005, 0.0001),
    condim: 3,
    contype: 1,
    conaffinity: 1,
    solref: (0.02, 1.0),
    solimp: (0.9, 0.95, 0.001),
  }
}

///|
pub(all) enum GeometryRole {
  Collision
  Visual
  Both
}

///|
pub(all) struct GeometryObject {
  name : String
  parent_joint : Int32
  placement : @math.SE3
  shape : GeometryShape
  role : GeometryRole
  material : ContactMaterial
  rgba : (Double, Double, Double, Double)
}

///|
pub(all) enum ActuatorKind {
  Motor
  Position(Double, Double)
  Velocity(Double)
  General
}

///|
pub(all) struct ActuatorSpec {
  name : String
  joint_index : Int32
  kind : ActuatorKind
  gear : Double
  ctrl_range : (Double, Double)?
  force_range : (Double, Double)?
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
  dof_parents : ReadOnlyArray[Int32]
  frames : ReadOnlyArray[Frame]
  limits : ReadOnlyArray[JointLimit]
  dynamics : ReadOnlyArray[JointDynamics]
  geoms : ReadOnlyArray[GeometryObject]
  actuators : ReadOnlyArray[ActuatorSpec]
  gravity : @math.Vec3
  timestep : Double
}

///|
fn joint_dims(joint : JointType) -> (Int32, Int32) {
  match joint {
    Fixed => (0, 0)
    Revolute(_) => (1, 1)
    Prismatic(_) => (1, 1)
    Planar => (4, 3)
    Spherical => (4, 3)
    FreeFlyer => (7, 6)
  }
}

///|
pub fn build(bodies : Array[Body]) -> Model raise {
  build_full(bodies)
}

///|
pub fn build_full(
  bodies : Array[Body],
  frames~ : Array[Frame] = [],
  limits~ : Array[JointLimit] = [],
  dynamics~ : Array[JointDynamics] = [],
  geoms~ : Array[GeometryObject] = [],
  actuators~ : Array[ActuatorSpec] = [],
  gravity~ : @math.Vec3 = @math.vec(0, 0, -9.81),
  timestep~ : Double = 0.002,
) -> Model raise {
  guard gravity.norm().is_finite() && timestep > 0 && timestep.is_finite() else {
    fail("invalid gravity or timestep")
  }
  let mut nq = 0
  let mut nv = 0
  let names : Map[String, Bool] = Map([])
  let last_dof : Array[Int32] = []
  let dof_parents_arr : Array[Int32] = []
  let joints = ReadOnlyArray::makei(bodies.length(), i => {
    let b = bodies[i]
    guard b.parent >= -1 && b.parent < i && !names.contains(b.name) else {
      fail("invalid parent or duplicate body: " + b.name)
    }
    names[b.name] = true
    let joint = match b.joint {
      Revolute(axis) => Revolute(axis.unit())
      Prismatic(axis) => Prismatic(axis.unit())
      other => other
    }
    let (q, v) = joint_dims(joint)
    let placement : @math.SE3 = {
      p: b.placement.p,
      r: b.placement.r.normalized(),
    }
    let ancestor_dof = if b.parent < 0 { -1 } else { last_dof[b.parent] }
    for k in 0..<v {
      let parent_dof = if k == 0 { ancestor_dof } else { nv + k - 1 }
      dof_parents_arr.push(parent_dof)
    }
    last_dof.push(if v > 0 { nv + v - 1 } else { ancestor_dof })
    let j = { body: { ..b, joint, placement, }, iq: nq, iv: nv, width: v, }
    nq += q
    nv += v
    j
  })
  let n = joints.length()
  let resolved_limits = if limits.is_empty() {
    ReadOnlyArray::makei(n, fn(_) { JointLimit::unbounded() })
  } else {
    guard limits.length() == n else { fail("limits length mismatch") }
    ReadOnlyArray::from_array(limits)
  }
  let resolved_dynamics = if dynamics.is_empty() {
    ReadOnlyArray::makei(n, fn(_) { JointDynamics::zero() })
  } else {
    guard dynamics.length() == n else { fail("dynamics length mismatch") }
    ReadOnlyArray::from_array(dynamics)
  }
  let all_frames : Array[Frame] = []
  let seen_frames : Map[String, Bool] = Map([])
  if frames.is_empty() {
    for i in 0..<n {
      let f : Frame = {
        name: joints[i].body.name,
        parent_joint: i,
        placement: @math.identity(),
        kind: Body,
      }
      seen_frames[f.name] = true
      all_frames.push(f)
    }
  } else {
    for f in frames {
      guard f.parent_joint >= -1 && f.parent_joint < n else {
        fail("invalid frame parent_joint: " + f.name)
      }
      let norm_f : Frame = {
        ..f,
        placement: { p: f.placement.p, r: f.placement.r.normalized(), },
      }
      seen_frames[norm_f.name] = true
      all_frames.push(norm_f)
    }
    for i in 0..<n {
      let name = joints[i].body.name
      if !seen_frames.contains(name) {
        all_frames.push({
          name,
          parent_joint: i,
          placement: @math.identity(),
          kind: Body,
        })
      }
    }
  }
  let checked_geoms : Array[GeometryObject] = []
  for g in geoms {
    guard g.parent_joint >= -1 && g.parent_joint < n else {
      fail("invalid geometry parent_joint: " + g.name)
    }
    checked_geoms.push({
      ..g,
      placement: { p: g.placement.p, r: g.placement.r.normalized(), },
    })
  }
  for a in actuators {
    guard a.joint_index >= 0 && a.joint_index < n else {
      fail("invalid actuator joint_index: " + a.name)
    }
  }
  {
    joints,
    nq,
    nv,
    dof_parents: ReadOnlyArray::from_array(dof_parents_arr),
    frames: ReadOnlyArray::from_array(all_frames),
    limits: resolved_limits,
    dynamics: resolved_dynamics,
    geoms: ReadOnlyArray::from_array(checked_geoms),
    actuators: ReadOnlyArray::from_array(actuators),
    gravity,
    timestep,
  }
}

///|
pub fn Model::find_joint(m : Model, name : String) -> Int32? {
  for i in 0..<m.joints.length() {
    if m.joints[i].body.name == name {
      return Some(i)
    }
  }
  None
}

///|
pub fn Model::find_frame(m : Model, name : String) -> Int32? {
  for i in 0..<m.frames.length() {
    if m.frames[i].name == name {
      return Some(i)
    }
  }
  None
}

///|
/// Append another model onto `parent_joint` (-1 for world root) with relative `placement`.
/// Optional `prefix` disambiguates body/frame/geom/actuator names when merging models.
pub fn Model::append_model(
  base : Model,
  other : Model,
  parent_joint : Int32,
  placement : @math.SE3,
  prefix~ : String = "",
) -> Model raise {
  let offset = base.joints.length()
  guard parent_joint >= -1 && parent_joint < offset else {
    fail("invalid append parent_joint")
  }
  let bodies : Array[Body] = []
  let limits : Array[JointLimit] = []
  let dynamics : Array[JointDynamics] = []
  for i in 0..<offset {
    bodies.push(base.joints[i].body)
    limits.push(base.limits[i])
    dynamics.push(base.dynamics[i])
  }
  for i in 0..<other.joints.length() {
    let b = other.joints[i].body
    let new_parent = if b.parent < 0 { parent_joint } else { b.parent + offset }
    let new_placement = if b.parent < 0 {
      placement.compose(b.placement)
    } else {
      b.placement
    }
    bodies.push({
      ..b,
      name: prefix + b.name,
      parent: new_parent,
      placement: new_placement,
    })
    limits.push(other.limits[i])
    dynamics.push(other.dynamics[i])
  }
  let frames : Array[Frame] = []
  for f in base.frames {
    frames.push(f)
  }
  for f in other.frames {
    let new_parent = if f.parent_joint < 0 {
      parent_joint
    } else {
      f.parent_joint + offset
    }
    let new_placement = if f.parent_joint < 0 {
      placement.compose(f.placement)
    } else {
      f.placement
    }
    frames.push({
      ..f,
      name: prefix + f.name,
      parent_joint: new_parent,
      placement: new_placement,
    })
  }
  let geoms : Array[GeometryObject] = []
  for g in base.geoms {
    geoms.push(g)
  }
  for g in other.geoms {
    let new_parent = if g.parent_joint < 0 {
      parent_joint
    } else {
      g.parent_joint + offset
    }
    let new_placement = if g.parent_joint < 0 {
      placement.compose(g.placement)
    } else {
      g.placement
    }
    geoms.push({
      ..g,
      name: prefix + g.name,
      parent_joint: new_parent,
      placement: new_placement,
    })
  }
  let actuators : Array[ActuatorSpec] = []
  for a in base.actuators {
    actuators.push(a)
  }
  for a in other.actuators {
    actuators.push({
      ..a,
      name: prefix + a.name,
      joint_index: a.joint_index + offset,
    })
  }
  build_full(
    bodies,
    frames~,
    limits~,
    dynamics~,
    geoms~,
    actuators~,
    gravity=base.gravity,
    timestep=base.timestep,
  )
}

///|
/// Preallocated workspace buffers separated from immutable Model topology.
pub struct Data {
  world : Array[@math.SE3]
  relative : Array[@math.SE3]
  velocity : Array[@math.Motion]
  acceleration : Array[@math.Motion]
  frame_world : Array[@math.SE3]
  forces : Array[@math.Force]
  composite_inertia : Array[@math.Inertia]
  tau : Array[Double]
  qdd : Array[Double]
  mass : @math.DenseMat
  jacobian : @math.DenseMat
}

///|
pub fn zero_motion() -> @math.Motion {
  { linear: @math.zero(), angular: @math.zero(), }
}

///|
pub fn Model::data(m : Model) -> Data {
  let n = m.joints.length()
  let nf = m.frames.length()
  {
    world: Array::make(n, @math.identity()),
    relative: Array::make(n, @math.identity()),
    velocity: Array::make(n, zero_motion()),
    acceleration: Array::make(n, zero_motion()),
    frame_world: Array::make(nf, @math.identity()),
    forces: Array::make(n, @math.Force::zero()),
    composite_inertia: Array::make(n, @math.massless()),
    tau: Array::make(m.nv, 0.0),
    qdd: Array::make(m.nv, 0.0),
    mass: @math.DenseMat::zero(m.nv, m.nv),
    jacobian: @math.DenseMat::zero(6, m.nv),
  }
}
