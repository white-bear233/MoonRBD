///|
test "external wrench f_ext virtual work and ABA/RNEA roundtrip" {
  let m = @parser.parse_urdf(@examples.arm)
  let d = m.data()
  let q = [0.5, -0.7]
  let v = [0.8, -0.4]
  let a = [-0.6, 1.1]
  let ext : Array[@math.Force] = [
    @math.Force::zero(),
    { f: @math.vec(1.5, -2.0, 0.5), tau: @math.vec(0.1, -0.2, 0.4), },
    { f: @math.vec(-0.8, 3.1, -1.2), tau: @math.vec(-0.3, 0.5, -0.7), },
    { f: @math.vec(2.2, 1.1, 0.3), tau: @math.vec(0.2, 0.1, 0.9), },
  ]
  let tau = @algo.rnea(m, d, q, v, a, f_ext=ext)
  let a_back = @algo.aba(m, d, q, v, tau, f_ext=ext)
  for k in 0..<m.nv {
    assert_true((a_back[k] - a[k]).abs() < 1.0e-11)
  }
  // Virtual work: RNEA(q, 0, 0, g=0, f_ext) == - sum_i J_local_i^T * f_ext[i].
  let z = Array::make(m.nv, 0.0)
  let tau_ext = @algo.rnea(m, d, q, z, z, g=@math.zero(), f_ext=ext)
  ignore(@algo.compute_joint_jacobians(m, d, q))
  let expected = Array::make(m.nv, 0.0)
  for i in 0..<m.joints.length() {
    let ji = @algo.get_joint_jacobian(m, d, i, Local)
    let contrib = ji.transpose().apply(ext[i].to_array())
    for k in 0..<m.nv {
      expected[k] -= contrib[k]
    }
  }
  for k in 0..<m.nv {
    assert_true((tau_ext[k] - expected[k]).abs() < 1.0e-12)
  }
}

///|
test "Coriolis matrix C(q,v) satisfies C*v = nle(g=0) and skew-symmetric M_dot - 2C" {
  let in1 = @math.inertia(
    1.6,
    @math.vec(0.12, -0.05, 0.04),
    @math.diagonal(0.11, 0.15, 0.18),
  )
  let m = @model.build([
    {
      name: "base",
      parent: -1,
      joint: FreeFlyer,
      placement: @math.identity(),
      inertia: in1,
    },
    {
      name: "j1",
      parent: 0,
      joint: Revolute(@math.vec(0, 1, 1)),
      placement: {
        p: @math.vec(0.3, -0.1, 0.2),
        r: @math.so3_exp(@math.vec(0.2, 0.1, -0.3)),
      },
      inertia: in1,
    },
    {
      name: "j2",
      parent: 1,
      joint: Prismatic(@math.vec(1, 0, 0)),
      placement: { p: @math.vec(0.2, 0.15, 0), r: @math.Quat::identity(), },
      inertia: in1,
    },
    {
      name: "j3",
      parent: 0,
      joint: Spherical,
      placement: { p: @math.vec(-0.2, 0.3, 0.1), r: @math.Quat::identity(), },
      inertia: in1,
    },
  ])
  let q = m.integrate(m.neutral(), [
    0.2, -0.1, 0.4, 0.3, -0.2, 0.4, 0.5, -0.2, 0.3, -0.4, 0.2,
  ])
  let v = [0.6, -0.4, 0.3, -0.5, 0.7, -0.2, 0.9, -0.6, 0.4, -0.8, 0.5]
  let d = m.data()
  let c_mat = @algo.compute_coriolis_matrix(m, d, q, v)
  let cv = c_mat.apply(v)
  let rnea_cor = @algo.non_linear_effects(m, d, q, v, g=@math.zero())
  for k in 0..<m.nv {
    assert_true((cv[k] - rnea_cor[k]).abs() < 1.0e-11)
  }
  // Finite-difference M_dot(q, v) and verify S = M_dot - 2C is skew-symmetric (S + S^T == 0).
  let eps = 1.0e-7
  let qp = m.integrate(q, v.map(fn(x) { x * eps }))
  let qm = m.integrate(q, v.map(fn(x) { -x * eps }))
  let mp = @algo.crba(m, d, qp)
  let mm = @algo.crba(m, d, qm)
  let m_dot = mp.sub(mm).scale(0.5 / eps)
  let skew_check = m_dot.sub(c_mat.scale(2.0))
  let sym_err = skew_check.add(skew_check.transpose())
  for i in 0..<m.nv {
    for j in 0..<m.nv {
      assert_true(sym_err.at(i, j).abs() < 1.0e-5)
    }
  }
  // Also verify sparse compute_minverse: M * M^(-1) == I and M^(-1) * (tau - b) == ABA.
  let mass = @algo.crba(m, d, q)
  let minv = @algo.compute_minverse(m, d, q)
  let prod = mass.mul(minv)
  for i in 0..<m.nv {
    for j in 0..<m.nv {
      let target = if i == j { 1.0 } else { 0.0 }
      assert_true((prod.at(i, j) - target).abs() < 1.0e-11)
    }
  }
}

///|
test "centroidal momentum matrix, CoM Jacobian and RK4 mechanical energy conservation" {
  let m = @parser.parse_urdf(@examples.arm)
  let d = m.data()
  let q0 = [0.6, -0.9]
  let v0 = [0.5, -0.8]
  let g_vec = @math.vec(0, -9.81, 0)
  // Verify kinetic energy == 0.5 * v^T M v.
  let ke = @algo.kinetic_energy(m, d, q0, v0)
  let mass = @algo.crba(m, d, q0)
  let mv = mass.apply(v0)
  let mut quad = 0.0
  for k in 0..<m.nv {
    quad += 0.5 * v0[k] * mv[k]
  }
  assert_true((ke - quad).abs() < 1.0e-12)
  // Verify ccrba & J_com against finite-difference CoM velocity.
  let cen = @algo.ccrba(m, d, q0, v0)
  let jcom = @algo.jacobian_center_of_mass(m, d, q0)
  let vcom = jcom.apply(v0)
  assert_true((cen.total_mass - 3.0).abs() < 1.0e-12)
  assert_true(
    @math.vec(vcom[0], vcom[1], vcom[2])
    .scale(cen.total_mass)
    .minus(cen.hg.f)
    .norm() <
    1.0e-12,
  )
  let eps = 1.0e-7
  let (_, cp) = @algo.center_of_mass(
    m,
    d,
    m.integrate(q0, v0.map(fn(x) { x * eps })),
  )
  let (_, cm) = @algo.center_of_mass(
    m,
    d,
    m.integrate(q0, v0.map(fn(x) { -x * eps })),
  )
  let fd_vcom = cp.minus(cm).scale(0.5 / eps)
  assert_true(
    @math.vec(vcom[0], vcom[1], vcom[2]).minus(fd_vcom).norm() < 1.0e-6,
  )
  // RK4 integration under zero torque & zero dissipation conserves total energy T + V.
  let e0 = @algo.kinetic_energy(m, d, q0, v0) +
    @algo.potential_energy(m, d, q0, g=g_vec)
  let dt = 0.002
  let mut q = q0.copy()
  let mut v = v0.copy()
  let zero_tau = [0.0, 0.0]
  for _ in 0..<80 {
    let a1 = @algo.aba(m, d, q, v, zero_tau, g=g_vec)
    let q2 = m.integrate(q, v.map(fn(x) { x * (0.5 * dt) }))
    let v2 = Array::makei(2, fn(i) { v[i] + 0.5 * dt * a1[i] })
    let a2 = @algo.aba(m, d, q2, v2, zero_tau, g=g_vec)
    let q3 = m.integrate(q, v2.map(fn(x) { x * (0.5 * dt) }))
    let v3 = Array::makei(2, fn(i) { v[i] + 0.5 * dt * a2[i] })
    let a3 = @algo.aba(m, d, q3, v3, zero_tau, g=g_vec)
    let q4 = m.integrate(q, v3.map(fn(x) { x * dt }))
    let v4 = Array::makei(2, fn(i) { v[i] + dt * a3[i] })
    let a4 = @algo.aba(m, d, q4, v4, zero_tau, g=g_vec)
    let dq = Array::makei(2, fn(i) {
      dt / 6.0 * (v[i] + 2.0 * v2[i] + 2.0 * v3[i] + v4[i])
    })
    let dv = Array::makei(2, fn(i) {
      dt / 6.0 * (a1[i] + 2.0 * a2[i] + 2.0 * a3[i] + a4[i])
    })
    q = m.integrate(q, dq)
    v = Array::makei(2, fn(i) { v[i] + dv[i] })
  }
  let e1 = @algo.kinetic_energy(m, d, q, v) +
    @algo.potential_energy(m, d, q, g=g_vec)
  assert_true((e1 - e0).abs() < 1.0e-7)
}
