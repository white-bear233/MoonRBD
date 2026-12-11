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
pub fn Motion::plus(a : Motion, b : Motion) -> Motion {
  { linear: a.linear.plus(b.linear), angular: a.angular.plus(b.angular), }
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
pub fn Force::plus(a : Force, b : Force) -> Force {
  { f: a.f.plus(b.f), tau: a.tau.plus(b.tau), }
}

///|
pub fn Force::power(a : Force, v : Motion) -> Double {
  a.f.dot(v.linear) + a.tau.dot(v.angular)
}

///|
/// Map a local motion or wrench into the parent frame.
pub fn SE3::act_motion(x : SE3, v : Motion) -> Motion {
  let w = x.r.rotate(v.angular)
  { angular: w, linear: x.r.rotate(v.linear).plus(x.p.cross(w)), }
}

///|
pub fn SE3::act_force(x : SE3, v : Force) -> Force {
  let f = x.r.rotate(v.f)
  { f, tau: x.r.rotate(v.tau).plus(x.p.cross(f)), }
}

///|
pub struct Inertia {
  mass : Double
  com : Vec3
  central : Mat3
}

///|
pub fn inertia(mass : Double, com : Vec3, central : Mat3) -> Inertia raise {
  guard mass > 0 && mass.is_finite() && com.norm().is_finite() else {
    fail("invalid mass or center of mass")
  }
  let a = central.row0
  let b = central.row1
  let c = central.row2
  let m = matrix(3, 3, fn(i, j) {
    [[a.x, a.y, a.z], [b.x, b.y, b.z], [c.x, c.y, c.z]][i][j]
  })
  ignore(m.cholesky())
  { mass, com, central, }
}

///|
/// A fixed frame without an inertial element contributes no momentum.
pub fn massless() -> Inertia {
  { mass: 0, com: zero(), central: diagonal(0, 0, 0), }
}

///|
pub fn Inertia::apply(i : Inertia, v : Motion) -> Force {
  let f = v.linear.plus(v.angular.cross(i.com)).scale(i.mass)
  { f, tau: i.central.apply(v.angular).plus(i.com.cross(f)), }
}
