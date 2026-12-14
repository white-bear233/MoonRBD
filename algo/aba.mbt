///|
priv struct Elimination {
  u_matrix : @math.DenseMat
  factor : @math.DenseMat
  effort : Array[Double]
}

///|
/// Articulated-body forward dynamics. Joint blocks never exceed 6 x 6.
/// Optional `f_ext[i]` is an external wrench applied ON body `i` in body `i`'s local frame.
pub fn aba(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  tau : Array[Double],
  g~ : @math.Vec3 = gravity(),
  f_ext? : Array[@math.Force],
) -> Array[Double] raise {
  guard tau.length() == m.nv else { fail("invalid torque dimension") }
  forward_kinematics(m, d, q, v~)
  let n = m.joints.length()
  if f_ext is Some(ext) {
    guard ext.length() == n else { fail("invalid f_ext length") }
  }
  let x = d.relative.map(transform)
  let ia = Array::makei(n, fn(i) { tensor(m.joints[i].body.inertia) })
  let pa = Array::makei(n, fn(i) {
    let vel = d.velocity[i]
    let bias_f = vel.cross_force(m.joints[i].body.inertia.apply(vel))
    let f = match f_ext {
      Some(ext) => bias_f.minus(ext[i])
      None => bias_f
    }
    flat(f.f, f.tau)
  })
  let bias = Array::makei(n, fn(i) {
    let c = d.velocity[i].cross(m.joints[i].motion(v))
    flat(c.linear, c.angular)
  })
  let s = Array::makei(n, fn(i) { subspace(m.joints[i]) })
  let blocks : Array[Elimination] = []
  for back in 0..<n {
    let i = n - 1 - back
    let j = m.joints[i]
    let u = ia[i].mul(s[i])
    let st = s[i].transpose()
    let factor = st.mul(u).cholesky()
    let projected = st.apply(pa[i])
    let effort = Array::makei(j.width, fn(k) { tau[j.iv + k] - projected[k] })
    blocks.push({ u_matrix: u, factor, effort, })
    let p = j.body.parent
    if p >= 0 {
      // Solve D Y = U^T column by column, then eliminate this joint.
      let columns = Array::makei(6, fn(k) {
        factor.solve_factor(Array::makei(j.width, fn(c) { u.at(k, c) }))
      })
      let reduction = u.mul(
        @math.matrix(j.width, 6, fn(r, c) { columns[c][r] }),
      )
      let reduced = @math.matrix(6, 6, fn(r, c) {
        ia[i].at(r, c) - reduction.at(r, c)
      })
      add_into(ia[p], x[i].transpose().mul(reduced).mul(x[i]))
      let cterm = reduced.apply(bias[i])
      let drive = u.apply(factor.solve_factor(effort))
      let contribution = x[i]
        .transpose()
        .apply(Array::makei(6, fn(k) { pa[i][k] + cterm[k] + drive[k] }))
      for k in 0..<6 {
        pa[p][k] += contribution[k]
      }
    }
  }
  let base = flat(g.scale(-1), @math.zero())
  let propagated : Array[Array[Double]] = []
  let result = Array::make(m.nv, 0.0)
  for i in 0..<n {
    let j = m.joints[i]
    let b = blocks[n - 1 - i]
    let p = j.body.parent
    let acc = x[i].apply(if p < 0 { base } else { propagated[p] })
    for k in 0..<6 {
      acc[k] += bias[i][k]
    }
    let reaction = b.u_matrix.transpose().apply(acc)
    let dd = b.factor.solve_factor(
      Array::makei(j.width, fn(k) { b.effort[k] - reaction[k] }),
    )
    let joint_acc = s[i].apply(dd)
    for k in 0..<6 {
      acc[k] += joint_acc[k]
    }
    propagated.push(acc)
    for k in 0..<j.width {
      result[j.iv + k] = dd[k]
    }
    let a = spatial(acc)
    d.acceleration[i] = {
      ..a,
      linear: a.linear.plus(d.world[i].r.inverse().rotate(g)),
    }
  }
  result
}
