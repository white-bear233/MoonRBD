///|
pub(all) struct Motion {
  linear : Vec3
  angular : Vec3
}

///|
pub(all) struct Force {
  f : Vec3
  tau : Vec3
}

///|
pub fn Motion::zero() -> Motion {
  { linear: zero(), angular: zero(), }
}

///|
pub fn Motion::plus(a : Motion, b : Motion) -> Motion {
  { linear: a.linear.plus(b.linear), angular: a.angular.plus(b.angular), }
}

///|
pub fn Motion::minus(a : Motion, b : Motion) -> Motion {
  { linear: a.linear.minus(b.linear), angular: a.angular.minus(b.angular), }
}

///|
pub fn Motion::scale(a : Motion, k : Double) -> Motion {
  { linear: a.linear.scale(k), angular: a.angular.scale(k), }
}

///|
pub fn Motion::neg(a : Motion) -> Motion {
  { linear: a.linear.neg(), angular: a.angular.neg(), }
}

///|
pub fn Motion::to_array(a : Motion) -> Array[Double] {
  [a.linear.x, a.linear.y, a.linear.z, a.angular.x, a.angular.y, a.angular.z]
}

///|
pub fn Motion::cross(a : Motion, b : Motion) -> Motion {
  {
    linear: a.angular.cross(b.linear).plus(a.linear.cross(b.angular)),
    angular: a.angular.cross(b.angular),
  }
}

///|
pub fn Motion::cross_force(a : Motion, b : Force) -> Force {
  {
    f: a.angular.cross(b.f),
    tau: a.angular.cross(b.tau).plus(a.linear.cross(b.f)),
  }
}

///|
pub fn Force::zero() -> Force {
  { f: zero(), tau: zero(), }
}

///|
pub fn Force::plus(a : Force, b : Force) -> Force {
  { f: a.f.plus(b.f), tau: a.tau.plus(b.tau), }
}

///|
pub fn Force::minus(a : Force, b : Force) -> Force {
  { f: a.f.minus(b.f), tau: a.tau.minus(b.tau), }
}

///|
pub fn Force::scale(a : Force, k : Double) -> Force {
  { f: a.f.scale(k), tau: a.tau.scale(k), }
}

///|
pub fn Force::neg(a : Force) -> Force {
  { f: a.f.neg(), tau: a.tau.neg(), }
}

///|
pub fn Force::to_array(a : Force) -> Array[Double] {
  [a.f.x, a.f.y, a.f.z, a.tau.x, a.tau.y, a.tau.z]
}

///|
pub fn Force::power(a : Force, v : Motion) -> Double {
  a.f.dot(v.linear) + a.tau.dot(v.angular)
}

///|
/// Map a local motion into the parent frame: A_v = X(A_M_B) * B_v.
pub fn SE3::act_motion(x : SE3, v : Motion) -> Motion {
  let w = x.r.rotate(v.angular)
  { angular: w, linear: x.r.rotate(v.linear).plus(x.p.cross(w)), }
}

///|
/// Inverse motion map from parent frame into local frame: B_v = X(A_M_B)^(-1) * A_v.
pub fn SE3::act_inv_motion(x : SE3, v : Motion) -> Motion {
  let rt = x.r.inverse()
  {
    angular: rt.rotate(v.angular),
    linear: rt.rotate(v.linear.minus(x.p.cross(v.angular))),
  }
}

///|
/// Map a local wrench into the parent frame: A_f = X*(A_M_B) * B_f.
pub fn SE3::act_force(x : SE3, v : Force) -> Force {
  let f = x.r.rotate(v.f)
  { f, tau: x.r.rotate(v.tau).plus(x.p.cross(f)), }
}

///|
/// Inverse wrench map from parent frame into local frame: B_f = X*(A_M_B)^(-1) * A_f.
pub fn SE3::act_inv_force(x : SE3, v : Force) -> Force {
  let rt = x.r.inverse()
  { f: rt.rotate(v.f), tau: rt.rotate(v.tau.minus(x.p.cross(v.f))), }
}

///|
/// 6x6 motion adjoint matrix X such that X * [v; w] = x.act_motion([v; w]).
pub fn SE3::adjoint_matrix(x : SE3) -> DenseMat {
  let rot = Mat3::from_quat(x.r)
  let pxr = skew(x.p).mul(rot)
  let r = [
    [rot.row0.x, rot.row0.y, rot.row0.z],
    [rot.row1.x, rot.row1.y, rot.row1.z],
    [rot.row2.x, rot.row2.y, rot.row2.z],
  ]
  let p = [
    [pxr.row0.x, pxr.row0.y, pxr.row0.z],
    [pxr.row1.x, pxr.row1.y, pxr.row1.z],
    [pxr.row2.x, pxr.row2.y, pxr.row2.z],
  ]
  matrix(6, 6, fn(i, j) {
    if i < 3 && j < 3 {
      r[i][j]
    } else if i < 3 && j >= 3 {
      p[i][j - 3]
    } else if i >= 3 && j >= 3 {
      r[i - 3][j - 3]
    } else {
      0.0
    }
  })
}

///|
/// 6x6 inverse motion transform X^(-1) = adjoint_matrix(x.inverse()).
pub fn SE3::inv_adjoint_matrix(x : SE3) -> DenseMat {
  x.inverse().adjoint_matrix()
}

///|
/// 6x6 dual force transform X* such that X* * [f; tau] = x.act_force([f; tau]).
pub fn SE3::dual_adjoint_matrix(x : SE3) -> DenseMat {
  x.inv_adjoint_matrix().transpose()
}

///|
pub struct Inertia {
  mass : Double
  com : Vec3
  central : Mat3
}

///|
/// Build a physically valid rigid-body spatial inertia.
/// Checks positive finite mass, symmetric positive-definite central tensor,
/// and the rigid-body principal moment triangle inequality (l0 + l1 >= l2).
pub fn inertia(mass : Double, com : Vec3, central : Mat3) -> Inertia raise {
  guard mass > 0 && mass.is_finite() && com.norm().is_finite() else {
    fail("invalid mass or center of mass")
  }
  let eigs = central.symmetric_eigenvalues()
  guard eigs.x > 0 && eigs.y > 0 && eigs.z > 0 else {
    fail("inertia matrix is not positive definite")
  }
  guard eigs.x + eigs.y >= eigs.z * (1.0 - 1.0e-9) else {
    fail("inertia violates principal moment triangle inequality")
  }
  { mass, com, central, }
}

///|
/// A fixed frame without an inertial element contributes no momentum.
pub fn massless() -> Inertia {
  { mass: 0, com: zero(), central: diagonal(0, 0, 0), }
}

///|
pub fn Inertia::is_massless(i : Inertia) -> Bool {
  i.mass == 0
}

///|
pub fn Inertia::apply(i : Inertia, v : Motion) -> Force {
  let f = v.linear.plus(v.angular.cross(i.com)).scale(i.mass)
  { f, tau: i.central.apply(v.angular).plus(i.com.cross(f)), }
}

///|
/// Transform spatial inertia expressed in frame B into frame A given x = A_M_B.
pub fn SE3::act_inertia(x : SE3, i : Inertia) -> Inertia {
  if i.mass == 0 {
    return massless()
  }
  let rot = Mat3::from_quat(x.r)
  {
    mass: i.mass,
    com: x.act_point(i.com),
    central: rot.mul(i.central).mul(rot.transpose()),
  }
}

///|
/// Transform spatial inertia expressed in frame A into frame B given x = A_M_B.
pub fn SE3::act_inv_inertia(x : SE3, i : Inertia) -> Inertia {
  x.inverse().act_inertia(i)
}

///|
/// Parallel-axis shift m * (||d||^2 * I - d d^T) when moving reference from CoM by d.
fn parallel_axis_shift(mass : Double, d : Vec3) -> Mat3 {
  let d2 = d.dot(d)
  diagonal(d2, d2, d2).sub(outer(d, d)).scale(mass)
}

///|
/// Merge two rigid-body inertias expressed in the same frame via parallel-axis theorem.
pub fn Inertia::plus(a : Inertia, b : Inertia) -> Inertia {
  if a.mass == 0 {
    return b
  }
  if b.mass == 0 {
    return a
  }
  let mass = a.mass + b.mass
  let com = a.com.scale(a.mass).plus(b.com.scale(b.mass)).scale(1.0 / mass)
  let da = a.com.minus(com)
  let db = b.com.minus(com)
  let central = a.central
    .add(parallel_axis_shift(a.mass, da))
    .add(b.central)
    .add(parallel_axis_shift(b.mass, db))
  { mass, com, central, }
}

///|
/// Convert spatial inertia into its symmetric 6x6 matrix in [linear; angular] coordinates.
pub fn Inertia::to_matrix(i : Inertia) -> DenseMat {
  let cx = skew(i.com)
  let mcx = cx.scale(i.mass)
  // Upper-right block = -m [c]_x (since m * (w x c) = -m * (c x w)); lower-left = m [c]_x.
  let ur = mcx.scale(-1)
  let ll = mcx
  // Lower-right block = I_c + m (||c||^2 I - c c^T) = I_c - m [c]_x^2.
  let lr = i.central.add(parallel_axis_shift(i.mass, i.com))
  let ur_r = [
    [ur.row0.x, ur.row0.y, ur.row0.z],
    [ur.row1.x, ur.row1.y, ur.row1.z],
    [ur.row2.x, ur.row2.y, ur.row2.z],
  ]
  let ll_r = [
    [ll.row0.x, ll.row0.y, ll.row0.z],
    [ll.row1.x, ll.row1.y, ll.row1.z],
    [ll.row2.x, ll.row2.y, ll.row2.z],
  ]
  let lr_r = [
    [lr.row0.x, lr.row0.y, lr.row0.z],
    [lr.row1.x, lr.row1.y, lr.row1.z],
    [lr.row2.x, lr.row2.y, lr.row2.z],
  ]
  matrix(6, 6, fn(r, c) {
    if r < 3 && c < 3 {
      if r == c {
        i.mass
      } else {
        0.0
      }
    } else if r < 3 && c >= 3 {
      ur_r[r][c - 3]
    } else if r >= 3 && c < 3 {
      ll_r[r - 3][c]
    } else {
      lr_r[r - 3][c - 3]
    }
  })
}
