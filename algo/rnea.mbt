///|
/// Recursive Newton–Euler inverse dynamics.
/// Gravity is expressed in world coordinates; optional `f_ext[i]` is an external
/// wrench applied ON body `i` expressed in body `i`'s local frame (Pinocchio convention).
pub fn rnea(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  a : Array[Double],
  g~ : @math.Vec3 = gravity(),
  f_ext? : Array[@math.Force],
) -> Array[Double] raise {
  forward_kinematics(m, d, q, v~, a~)
  let n = m.joints.length()
  if f_ext is Some(ext) {
    guard ext.length() == n else { fail("invalid f_ext length") }
  }
  let forces = Array::makei(n, fn(i) {
    let body = m.joints[i].body.inertia
    let effective : @math.Motion = {
      ..d.acceleration[i],
      linear: d.acceleration[i].linear.minus(d.world[i].r.inverse().rotate(g)),
    }
    let net = body
      .apply(effective)
      .plus(d.velocity[i].cross_force(body.apply(d.velocity[i])))
    match f_ext {
      Some(ext) => net.minus(ext[i])
      None => net
    }
  })
  let tau = Array::make(m.nv, 0.0)
  for back in 0..<n {
    let i = n - 1 - back
    let j = m.joints[i]
    let f = forces[i]
    d.forces[i] = f
    match j.body.joint {
      Fixed => ()
      Revolute(axis) => tau[j.iv] = axis.dot(f.tau)
      Prismatic(axis) => tau[j.iv] = axis.dot(f.f)
      Planar => {
        tau[j.iv] = f.f.x
        tau[j.iv + 1] = f.f.y
        tau[j.iv + 2] = f.tau.z
      }
      Spherical => {
        tau[j.iv] = f.tau.x
        tau[j.iv + 1] = f.tau.y
        tau[j.iv + 2] = f.tau.z
      }
      FreeFlyer => {
        let wrench = flat(f.f, f.tau)
        for k in 0..<6 {
          tau[j.iv + k] = wrench[k]
        }
      }
    }
    let p = j.body.parent
    if p >= 0 {
      forces[p] = forces[p].plus(d.relative[i].act_force(f))
    }
  }
  for k in 0..<m.nv {
    d.tau[k] = tau[k]
  }
  tau
}

///|
/// Generalized gravity vector g(q) = RNEA(q, 0, 0).
pub fn compute_generalized_gravity(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  g~ : @math.Vec3 = gravity(),
) -> Array[Double] raise {
  let z = Array::make(m.nv, 0.0)
  rnea(m, d, q, z, z, g~)
}

///|
/// Non-linear effects b(q, v) = C(q, v) v + g(q) = RNEA(q, v, 0).
pub fn non_linear_effects(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  g~ : @math.Vec3 = gravity(),
) -> Array[Double] raise {
  let z = Array::make(m.nv, 0.0)
  rnea(m, d, q, v, z, g~)
}
