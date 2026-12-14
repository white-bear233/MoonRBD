///|
pub(all) struct ContactProblem {
  contacts : Array[ContactPoint]
  jc : @math.DenseMat
  delassus : @math.DenseMat
  v_free : Array[Double]
  v_free_gen : Array[Double]
  minv : @math.DenseMat
}

///|
/// Assemble the 3K x nv contact velocity Jacobian J_c mapping generalized velocity `v`
/// to per-contact relative velocity (v_B - v_A) expressed in each contact's (t1, t2, n) frame.
/// Assumes `compute_joint_jacobians(m, d, q)` has been called.
pub fn contact_jacobian(
  m : @model.Model,
  d : @model.Data,
  contacts : Array[ContactPoint],
) -> @math.DenseMat {
  let k = contacts.length()
  let jc = @math.DenseMat::zero(3 * k, m.nv)
  for ci in 0..<k {
    let c = contacts[ci]
    let row0 = 3 * ci
    fn add_body(body_idx : Int32, sign : Double) -> Unit {
      let mut idx = body_idx
      while idx >= 0 {
        let j = m.joints[idx]
        for r in 0..<j.width {
          let col = j.iv + r
          let j_lin = @math.vec(
            d.jacobian.at(0, col),
            d.jacobian.at(1, col),
            d.jacobian.at(2, col),
          )
          let j_ang = @math.vec(
            d.jacobian.at(3, col),
            d.jacobian.at(4, col),
            d.jacobian.at(5, col),
          )
          // World linear velocity of contact point p = v_world - p x w_world.
          let vp = j_lin.minus(c.point.cross(j_ang)).scale(sign)
          jc.put(row0, col, jc.at(row0, col) + c.tangent1.dot(vp))
          jc.put(row0 + 1, col, jc.at(row0 + 1, col) + c.tangent2.dot(vp))
          jc.put(row0 + 2, col, jc.at(row0 + 2, col) + c.normal.dot(vp))
        }
        idx = j.body.parent
      }
    }
    if c.body_b >= 0 {
      add_body(c.body_b, 1.0)
    }
    if c.body_a >= 0 {
      add_body(c.body_a, -1.0)
    }
  }
  jc
}

///|
/// Build the velocity-level Delassus contact problem G = J_c M^(-1) J_c^T + R
/// and free contact velocity v_free (including Baumgarte penetration stabilization
/// and speculative gap velocity for separated contacts within detection margin).
pub fn build_contact_problem(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  tau : Array[Double],
  dt : Double,
  contacts : Array[ContactPoint],
  baumgarte~ : Double = 0.2,
  compliance~ : Double = 1.0e-6,
  g~ : @math.Vec3 = @algo.gravity(),
) -> ContactProblem raise {
  guard dt > 0 && dt.is_finite() else { fail("invalid timestep") }
  // Account for joint passive damping in unconstrained free acceleration.
  let eff_tau = Array::makei(m.nv, fn(k) { tau[k] })
  for i in 0..<m.joints.length() {
    let j = m.joints[i]
    let damp = m.dynamics[i].damping
    if damp > 0 {
      for r in 0..<j.width {
        eff_tau[j.iv + r] -= damp * v[j.iv + r]
      }
    }
  }
  let a_free = @algo.aba(m, d, q, v, eff_tau, g~)
  let v_free_gen = Array::makei(m.nv, fn(k) { v[k] + dt * a_free[k] })
  let minv = @algo.compute_minverse(m, d, q)
  ignore(@algo.compute_joint_jacobians(m, d, q))
  let jc = contact_jacobian(m, d, contacts)
  let k = contacts.length()
  let dim = 3 * k
  let delassus = if k == 0 {
    @math.DenseMat::zero(0, 0)
  } else {
    let gm = jc.mul(minv).mul(jc.transpose())
    for ci in 0..<k {
      let reg = compliance.max(contacts[ci].compliance)
      for r in 0..<3 {
        let idx = 3 * ci + r
        gm.put(idx, idx, gm.at(idx, idx) + reg)
      }
    }
    gm
  }
  let v_free = if k == 0 { [] } else { jc.apply(v_free_gen) }
  for ci in 0..<k {
    let phi = contacts[ci].signed_distance
    let n_idx = 3 * ci + 2
    if phi < 0.0 {
      // Baumgarte stabilization pushes penetrating contacts out smoothly.
      v_free[n_idx] += baumgarte * phi / dt
    } else if phi > 0.0 {
      // Speculative unilateral gap prevents premature impulse before closure.
      v_free[n_idx] += phi / dt
    }
  }
  ignore(dim)
  { contacts, jc, delassus, v_free, v_free_gen, minv, }
}
