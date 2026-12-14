///|
test "PGS and ADMM agree with analytical single-contact solution across Stick, Slip and Separate" {
  let cases : Array[(Double, Double, Double, Double, @contact.ContactMode)] = [
    // (vt1, vt2, vn, mu, expected_mode)
    (0.1, -0.05, -1.0, 0.6, @contact.ContactMode::Stick),
    (2.5, -1.5, -1.0, 0.4, @contact.ContactMode::Slip),
    (0.3, 0.2, 0.5, 0.5, @contact.ContactMode::Separate),
  ]
  for tc in cases {
    let (vx, vy, vz, mu, expected) = tc
    let g_val = 2.0
    let ana = @contact.solve_contact(@math.vec(vx, vy, vz), mu, g=g_val)
    assert_true(ana.mode.label() == expected.label())
    let cp : @contact.ContactPoint = {
      geom_a: 0,
      geom_b: 1,
      body_a: -1,
      body_b: 0,
      point: @math.zero(),
      normal: @math.vec(0, 0, 1),
      tangent1: @math.vec(1, 0, 0),
      tangent2: @math.vec(0, 1, 0),
      signed_distance: 0.0,
      mu,
      compliance: 0.0,
    }
    let prob : @contact.ContactProblem = {
      contacts: [cp],
      jc: @math.DenseMat::identity(3),
      delassus: @math.DenseMat::identity(3).scale(g_val),
      v_free: [vx, vy, vz],
      v_free_gen: [vx, vy, vz],
      minv: @math.DenseMat::identity(3).scale(g_val),
    }
    let pgs = @contact.solve_pgs(
      prob,
      config=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Pgs,
        max_iters=400,
        tol=1.0e-10,
      ),
    )
    let admm = @contact.solve_admm(
      prob,
      config=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Admm,
        max_iters=400,
        tol=1.0e-10,
      ),
    )
    assert_true(pgs.converged)
    assert_true(admm.converged)
    assert_true(pgs.kkt_residual < 1.0e-9)
    assert_true(admm.kkt_residual < 1.0e-9)
    assert_true(pgs.impulses[0].minus(ana.impulse).norm() < 1.0e-8)
    assert_true(admm.impulses[0].minus(ana.impulse).norm() < 1.0e-8)
    assert_true(pgs.modes[0].label() == expected.label())
    assert_true(admm.modes[0].label() == expected.label())
  }
}

///|
test "multi-contact Push-Cube 4-corner PGS and ADMM converge and agree on sticking and sliding" {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let d = push.data()
  // Swing pusher arm away (j1 = 1.2 rad) so only the 4 cube bottom corners touch the table plane.
  let q0 = push.neutral()
  q0[0] = 1.2
  @algo.forward_kinematics(push, d, q0)
  let contacts = @contact.detect_contacts(push, d, margin=0.002)
  assert_true(contacts.length() == 4)

  // Case A: small lateral velocity -> all 4 cube-table corners stick.
  let v_stick = [0.0, 0.0, 0.0, 0.002, 0.0, 0.0, 0.0, 0.0, 0.0]
  let tau0 = Array::make(push.nv, 0.0)
  let prob_stick = @contact.build_contact_problem(
    push,
    d,
    q0,
    v_stick,
    tau0,
    0.002,
    contacts,
    g=push.gravity,
  )
  let pgs_s = @contact.solve_pgs(
    prob_stick,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Pgs,
      max_iters=1500,
      tol=1.0e-8,
    ),
  )
  let admm_s = @contact.solve_admm(
    prob_stick,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=1500,
      tol=1.0e-8,
    ),
  )
  assert_true(pgs_s.kkt_residual < 1.0e-6)
  assert_true(admm_s.kkt_residual < 1.0e-6)
  // Total upward normal impulse equals cube weight * dt = 0.5 * 9.81 * 0.002 = 0.00981 N*s.
  let mut sum_n_pgs = 0.0
  let mut sum_n_admm = 0.0
  for i in 0..<4 {
    sum_n_pgs += pgs_s.impulses[i].z
    sum_n_admm += admm_s.impulses[i].z
    assert_true(pgs_s.modes[i].label() == "Stick")
    assert_true(admm_s.modes[i].label() == "Stick")
  }
  assert_true((sum_n_pgs - 0.5 * 9.81 * 0.002).abs() < 1.0e-4)
  assert_true((sum_n_pgs - sum_n_admm).abs() < 1.0e-5)

  // Case B: fast lateral velocity -> all 4 cube-table corners slip and PGS/ADMM match impulses!
  let v_slip = [0.0, 0.0, 0.0, 1.5, -0.5, 0.0, 0.0, 0.0, 0.0]
  let prob_slip = @contact.build_contact_problem(
    push,
    d,
    q0,
    v_slip,
    tau0,
    0.002,
    contacts,
    g=push.gravity,
  )
  let pgs_sl = @contact.solve_pgs(
    prob_slip,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Pgs,
      max_iters=1500,
      tol=1.0e-8,
    ),
  )
  let admm_sl = @contact.solve_admm(
    prob_slip,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=1500,
      tol=1.0e-8,
    ),
  )
  assert_true(pgs_sl.kkt_residual < 1.0e-6)
  assert_true(admm_sl.kkt_residual < 1.0e-6)
  let mut total_pgs = @math.zero()
  let mut total_admm = @math.zero()
  for i in 0..<4 {
    total_pgs = total_pgs.plus(pgs_sl.impulses[i])
    total_admm = total_admm.plus(admm_sl.impulses[i])
    assert_true(pgs_sl.modes[i].label() == "Slip")
    assert_true(admm_sl.modes[i].label() == "Slip")
    // Verify post-contact velocity agreement between PGS and ADMM.
    assert_true(
      pgs_sl.velocities[i].minus(admm_sl.velocities[i]).norm() < 1.0e-5,
    )
  }
  assert_true(total_pgs.minus(total_admm).norm() < 1.0e-5)
}

///|
test "Peg-in-Hole sidewall multi-contact PGS and ADMM agree and warm-start accelerates ADMM" {
  let peg = @parser.parse_mjcf(@fixtures.peg_in_hole_mjcf)
  let d = peg.data()
  // Peg shifted +X into wall_px and tilted slightly while pushing down & right.
  let q = [0.006, 0.0, -0.12, 0.0, 0.04, 0.0]
  let v = [0.3, 0.05, -0.4, 0.0, 0.1, 0.0]
  let tau = [12.0, 0.0, -8.0, 0.0, 0.0, 0.0]
  @algo.forward_kinematics(peg, d, q, v~)
  let contacts = @contact.detect_contacts(peg, d, margin=0.005)
  assert_true(contacts.length() >= 1)
  let prob = @contact.build_contact_problem(
    peg,
    d,
    q,
    v,
    tau,
    0.001,
    contacts,
    g=peg.gravity,
  )
  let pgs = @contact.solve_pgs(
    prob,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Pgs,
      max_iters=2000,
      tol=1.0e-8,
    ),
  )
  let admm = @contact.solve_admm(
    prob,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=2000,
      tol=1.0e-8,
    ),
  )
  assert_true(pgs.kkt_residual < 1.0e-6)
  assert_true(admm.kkt_residual < 1.0e-6)
  for i in 0..<contacts.length() {
    assert_true(pgs.velocities[i].minus(admm.velocities[i]).norm() < 1.0e-5)
  }
  // Warm-starting ADMM with the converged solution should finish in <= 20 iterations.
  let warm = @contact.solve_admm(
    prob,
    config=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=200,
      tol=1.0e-8,
      warm_start=admm.impulse_vec,
    ),
  )
  assert_true(warm.converged)
  assert_true(warm.iterations <= 20)
}
