///|
pub(all) enum ReferenceFrame {
  Local
  World
  LocalWorldAligned
}

///|
/// Populate `d.frame_world` from `d.world` (assumes `forward_kinematics` already ran).
pub fn update_frame_placements(m : @model.Model, d : @model.Data) -> Unit raise {
  guard d.frame_world.length() == m.frames.length() &&
    d.world.length() == m.joints.length() else {
    fail("incompatible Data")
  }
  for i in 0..<m.frames.length() {
    let f = m.frames[i]
    d.frame_world[i] = if f.parent_joint < 0 {
      f.placement
    } else {
      d.world[f.parent_joint].compose(f.placement)
    }
  }
}

///|
fn joint_subspace_motions(j : @model.Joint) -> Array[@math.Motion] {
  match j.body.joint {
    Fixed => []
    Revolute(w) => [{ linear: @math.zero(), angular: w, }]
    Prismatic(u) => [{ linear: u, angular: @math.zero(), }]
    Planar =>
      [
        { linear: @math.vec(1, 0, 0), angular: @math.zero(), },
        { linear: @math.vec(0, 1, 0), angular: @math.zero(), },
        { linear: @math.zero(), angular: @math.vec(0, 0, 1), },
      ]
    Spherical =>
      [
        { linear: @math.zero(), angular: @math.vec(1, 0, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 1, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 0, 1), },
      ]
    FreeFlyer =>
      [
        { linear: @math.vec(1, 0, 0), angular: @math.zero(), },
        { linear: @math.vec(0, 1, 0), angular: @math.zero(), },
        { linear: @math.vec(0, 0, 1), angular: @math.zero(), },
        { linear: @math.zero(), angular: @math.vec(1, 0, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 1, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 0, 1), },
      ]
  }
}

///|
fn put_motion_col(mat : @math.DenseMat, col : Int32, m : @math.Motion) -> Unit {
  mat.put(0, col, m.linear.x)
  mat.put(1, col, m.linear.y)
  mat.put(2, col, m.linear.z)
  mat.put(3, col, m.angular.x)
  mat.put(4, col, m.angular.y)
  mat.put(5, col, m.angular.z)
}

///|
fn get_motion_col(mat : @math.DenseMat, col : Int32) -> @math.Motion {
  {
    linear: @math.vec(mat.at(0, col), mat.at(1, col), mat.at(2, col)),
    angular: @math.vec(mat.at(3, col), mat.at(4, col), mat.at(5, col)),
  }
}

///|
/// Compute the 6 x nv world-frame geometric Jacobian matrix across all joints
/// (also updates `d.world`, `d.frame_world`, and `d.jacobian`).
pub fn compute_joint_jacobians(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
) -> @math.DenseMat raise {
  forward_kinematics(m, d, q)
  update_frame_placements(m, d)
  guard d.jacobian.rows == 6 && d.jacobian.cols == m.nv else {
    fail("incompatible Data jacobian")
  }
  for r in 0..<6 {
    for c in 0..<m.nv {
      d.jacobian.put(r, c, 0.0)
    }
  }
  for i in 0..<m.joints.length() {
    let j = m.joints[i]
    let cols = joint_subspace_motions(j)
    for k in 0..<cols.length() {
      let world_col = d.world[i].act_motion(cols[k])
      put_motion_col(d.jacobian, j.iv + k, world_col)
    }
  }
  d.jacobian.copy()
}

///|
fn jacobian_for_pose(
  m : @model.Model,
  d : @model.Data,
  parent_joint : Int32,
  pose : @math.SE3,
  ref_frame : ReferenceFrame,
) -> @math.DenseMat raise {
  guard parent_joint >= -1 && parent_joint < m.joints.length() else {
    fail("invalid parent joint index")
  }
  let out = @math.DenseMat::zero(6, m.nv)
  if parent_joint < 0 {
    return out
  }
  let lwa : @math.SE3 = { p: pose.p, r: @math.Quat::identity(), }
  let mut idx = parent_joint
  while idx >= 0 {
    let j = m.joints[idx]
    for k in 0..<j.width {
      let col = j.iv + k
      let wcol = get_motion_col(d.jacobian, col)
      let mapped = match ref_frame {
        World => wcol
        Local => pose.act_inv_motion(wcol)
        LocalWorldAligned => lwa.act_inv_motion(wcol)
      }
      put_motion_col(out, col, mapped)
    }
    idx = j.body.parent
  }
  out
}

///|
/// Extract the 6 x nv Jacobian of joint `joint_id` expressed in `ref_frame`.
/// Requires `compute_joint_jacobians(m, d, q)` to have been called.
pub fn get_joint_jacobian(
  m : @model.Model,
  d : @model.Data,
  joint_id : Int32,
  ref_frame : ReferenceFrame,
) -> @math.DenseMat raise {
  guard joint_id >= 0 && joint_id < m.joints.length() else {
    fail("invalid joint index")
  }
  jacobian_for_pose(m, d, joint_id, d.world[joint_id], ref_frame)
}

///|
/// Extract the 6 x nv Jacobian of frame `frame_id` expressed in `ref_frame`.
/// Requires `compute_joint_jacobians(m, d, q)` to have been called.
pub fn get_frame_jacobian(
  m : @model.Model,
  d : @model.Data,
  frame_id : Int32,
  ref_frame : ReferenceFrame,
) -> @math.DenseMat raise {
  guard frame_id >= 0 && frame_id < m.frames.length() else {
    fail("invalid frame index")
  }
  let f = m.frames[frame_id]
  jacobian_for_pose(m, d, f.parent_joint, d.frame_world[frame_id], ref_frame)
}

///|
/// Compute the time variation dJ/dt (6 x nv) of the world-frame joint Jacobian
/// analytically at state (q, v). Also populates `d.world`, `d.velocity`,
/// `d.frame_world`, and `d.jacobian`.
pub fn compute_joint_jacobians_time_variation(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
) -> @math.DenseMat raise {
  forward_kinematics(m, d, q, v~)
  update_frame_placements(m, d)
  let dj_world = @math.DenseMat::zero(6, m.nv)
  for r in 0..<6 {
    for c in 0..<m.nv {
      d.jacobian.put(r, c, 0.0)
    }
  }
  for i in 0..<m.joints.length() {
    let j = m.joints[i]
    let cols = joint_subspace_motions(j)
    let v_world = d.world[i].act_motion(d.velocity[i])
    for k in 0..<cols.length() {
      let col = j.iv + k
      let j_col = d.world[i].act_motion(cols[k])
      put_motion_col(d.jacobian, col, j_col)
      put_motion_col(dj_world, col, v_world.cross(j_col))
    }
  }
  dj_world
}

///|
fn jacobian_time_variation_for_pose(
  m : @model.Model,
  d : @model.Data,
  dj_world : @math.DenseMat,
  parent_joint : Int32,
  pose : @math.SE3,
  ref_frame : ReferenceFrame,
) -> @math.DenseMat raise {
  guard parent_joint >= -1 && parent_joint < m.joints.length() else {
    fail("invalid parent joint index")
  }
  let out = @math.DenseMat::zero(6, m.nv)
  if parent_joint < 0 {
    return out
  }
  let vf_world = d.world[parent_joint].act_motion(d.velocity[parent_joint])
  let lwa : @math.SE3 = { p: pose.p, r: @math.Quat::identity(), }
  // Classical linear velocity of frame origin in world axes: p_dot = v_world - p_f x w_world.
  let p_dot = vf_world.linear.minus(pose.p.cross(vf_world.angular))
  let mut idx = parent_joint
  while idx >= 0 {
    let j = m.joints[idx]
    for k in 0..<j.width {
      let col = j.iv + k
      let j_col = get_motion_col(d.jacobian, col)
      let dj_col = get_motion_col(dj_world, col)
      let mapped : @math.Motion = match ref_frame {
        World => dj_col
        Local => pose.act_inv_motion(dj_col.minus(vf_world.cross(j_col)))
        LocalWorldAligned => {
          let base = lwa.act_inv_motion(dj_col)
          {
            linear: base.linear.minus(p_dot.cross(j_col.angular)),
            angular: base.angular,
          }
        }
      }
      put_motion_col(out, col, mapped)
    }
    idx = j.body.parent
  }
  out
}

///|
/// Extract dJ/dt (6 x nv) for joint `joint_id` in `ref_frame`.
/// Requires `dj_world = compute_joint_jacobians_time_variation(m, d, q, v)`.
pub fn get_joint_jacobian_time_variation(
  m : @model.Model,
  d : @model.Data,
  dj_world : @math.DenseMat,
  joint_id : Int32,
  ref_frame : ReferenceFrame,
) -> @math.DenseMat raise {
  guard joint_id >= 0 && joint_id < m.joints.length() else {
    fail("invalid joint index")
  }
  jacobian_time_variation_for_pose(
    m,
    d,
    dj_world,
    joint_id,
    d.world[joint_id],
    ref_frame,
  )
}

///|
/// Extract dJ/dt (6 x nv) for frame `frame_id` in `ref_frame`.
/// Requires `dj_world = compute_joint_jacobians_time_variation(m, d, q, v)`.
pub fn get_frame_jacobian_time_variation(
  m : @model.Model,
  d : @model.Data,
  dj_world : @math.DenseMat,
  frame_id : Int32,
  ref_frame : ReferenceFrame,
) -> @math.DenseMat raise {
  guard frame_id >= 0 && frame_id < m.frames.length() else {
    fail("invalid frame index")
  }
  let f = m.frames[frame_id]
  jacobian_time_variation_for_pose(
    m,
    d,
    dj_world,
    f.parent_joint,
    d.frame_world[frame_id],
    ref_frame,
  )
}
