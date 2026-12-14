///|
/// Recursive Newton–Euler inverse dynamics. Gravity is expressed in world coordinates.
pub fn rnea(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  a : Array[Double],
  g~ : @math.Vec3 = gravity(),
) -> Array[Double] raise {
  forward_kinematics(m, d, q, v~, a~)
  let n = m.joints.length()
  let forces = Array::makei(n, fn(i) {
    let body = m.joints[i].body.inertia
    let effective : @math.Motion = {
      ..d.acceleration[i],
      linear: d.acceleration[i].linear.minus(d.world[i].r.inverse().rotate(g)),
    }
    body
    .apply(effective)
    .plus(d.velocity[i].cross_force(body.apply(d.velocity[i])))
  })
  let tau = Array::make(m.nv, 0.0)
  for back in 0..<n {
    let i = n - 1 - back
    let j = m.joints[i]
    let f = forces[i]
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
  tau
}
