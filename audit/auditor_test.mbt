///|
test "physics auditor passes clean Moreau-Jean rollout and catches corrupted world-model hallucinations" {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let d = push.data()
  let dt = 0.004
  let step_cfg = @contact.StepConfig::default(
    solver=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=400,
      tol=1.0e-7,
    ),
    margin=0.002,
    baumgarte=0.2,
    compliance=1.0e-5,
    gravity=push.gravity,
  )

  // 1. Generate a clean physical rollout: cube rests, gets pushed into slip, then glides.
  let mut q = push.neutral()
  q[0] = 1.4
  let mut v = Array::make(push.nv, 0.0)
  let clean_frames : Array[@audit.RolloutFrame] = []
  let mut prev_modes : Array[@contact.PairMode] = []
  for step in 0..<35 {
    let tau = Array::make(push.nv, 0.0)
    tau[0] = 6.0 * (1.4 - q[0]) - 0.8 * v[0]
    tau[1] = -3.0 * q[1] - 0.3 * v[1]
    tau[2] = -0.2 * q[2] - 0.02 * v[2]
    if step >= 10 && step < 25 {
      tau[3] = 7.0
    }
    let res = @contact.step_moreau_jean(
      push,
      d,
      q,
      v,
      tau,
      dt,
      step~,
      time=step.to_double() * dt,
      prev_modes~,
      config=step_cfg,
    )
    clean_frames.push({
      time: step.to_double() * dt,
      q: q.copy(),
      v: v.copy(),
      tau,
      expected_modes: res.pair_modes,
    })
    q = res.q_next
    v = res.v_next
    prev_modes = res.pair_modes
  }

  let audit_cfg = @audit.AuditConfig::default(step_config=step_cfg)
  let clean_report = @audit.audit_rollout(
    push,
    clean_frames,
    dt,
    config=audit_cfg,
  )
  assert_true(clean_report.passed)
  assert_true(clean_report.max_dynamics_residual < 1.0e-3)
  assert_true(clean_report.max_penetration < 0.002)
  assert_true(clean_report.max_kinematic_error < 1.0e-9)
  assert_true(clean_report.mode_accuracy == 1.0)
  assert_true(clean_report.mode_edit_distance == 0)
  assert_true(clean_report.physics_score > 98.0)

  // 2. Corrupt rollout like a learned world-model hallucination:
  //    - sink cube 2.5cm into table (penetration violation)
  //    - inject unphysical sideways velocity jump without force (friction-cone & dynamics residual violation)
  //    - flip expected mode label to Separate while penetrating (mode accuracy & edit distance violation)
  let bad_frames : Array[@audit.RolloutFrame] = []
  for i in 0..<clean_frames.length() {
    let cf = clean_frames[i]
    let bq = cf.q.copy()
    let bv = cf.v.copy()
    let mut exp = cf.expected_modes
    if i >= 12 && i <= 20 {
      bq[5] -= 0.025
      bv[3] += 2.5
      bv[5] -= 1.2
      exp = [{ geom_a: 0, geom_b: 4, mode: @contact.ContactMode::Separate, }]
    }
    bad_frames.push({
      time: cf.time,
      q: bq,
      v: bv,
      tau: cf.tau,
      expected_modes: exp,
    })
  }
  let bad_report = @audit.audit_rollout(push, bad_frames, dt, config=audit_cfg)
  assert_true(!bad_report.passed)
  assert_true(bad_report.max_penetration > 0.02)
  assert_true(bad_report.max_dynamics_residual > 10.0)
  assert_true(
    bad_report.max_friction_violation > 1.0 ||
    bad_report.max_tensile_violation > 1.0,
  )
  assert_true(bad_report.mode_accuracy < 0.85)
  assert_true(bad_report.physics_score < clean_report.physics_score - 30.0)

  // 3. JSON and CSV exporters produce well-formed structured reports.
  let js = bad_report.to_json()
  assert_true(js.contains("\"physics_score\""))
  assert_true(js.contains("\"passed\":false"))
  let csv = clean_report.to_csv()
  assert_true(csv.contains("dynamics_residual"))
}

///|
test "auditor rejects incomplete states, non-finite values and inconsistent timestamps" {
  let m = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let first : @audit.RolloutFrame = {
    time: 1.0,
    q: m.neutral(),
    v: Array::make(m.nv, 0.0),
    tau: Array::make(m.nv, 0.0),
    expected_modes: [],
  }
  let second = { ..first, time: 1.005, }
  fn rejected(frames : Array[@audit.RolloutFrame]) -> Bool {
    try {
      ignore(@audit.audit_rollout(m, frames, 0.005))
      false
    } catch {
      _ => true
    }
  }
  assert_true(rejected([]))
  assert_true(rejected([first]))
  assert_true(rejected([first, first]))
  assert_true(rejected([first, { ..second, time: 0.995, }]))
  assert_true(rejected([first, { ..second, time: 1.010, }]))
  assert_true(rejected([first, { ..second, time: 0.0 / 0.0, }]))
  assert_true(rejected([first, { ..second, q: [], }]))
  assert_true(rejected([first, { ..second, v: [], }]))
  assert_true(rejected([first, { ..second, tau: [], }]))
  let bad_tau = Array::make(m.nv, 1.0 / 0.0)
  assert_true(rejected([first, { ..second, tau: bad_tau, }]))
}

///|
test "frame verdicts use the same configured thresholds as the rollout" {
  let m = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let dt = 0.005
  let q = m.neutral()
  q[0] = 1.4
  let zero = Array::make(m.nv, 0.0)
  let step = @contact.step_moreau_jean(m, m.data(), q, zero, zero, dt)
  // A 7 mm/s velocity error for the 0.5 kg cube gives a 0.7 N residual.
  let v = step.v_next.copy()
  v[3] += 0.007
  let frames : Array[@audit.RolloutFrame] = [
    { time: 1.0, q, v: zero, tau: zero, expected_modes: [], },
    { time: 1.0 + dt, q: step.q_next, v, tau: zero, expected_modes: [], },
  ]
  let report = @audit.audit_rollout(m, frames, dt)
  assert_true((report.max_dynamics_residual - 0.7).abs() < 1.0e-8)
  assert_true(!report.passed && !report.frames[0].physics_passed)
  assert_true(report.frames[1].physics_passed)
  let json = report.to_json()
  assert_true(json.contains("\"mode_checked_frames\":0"))
  assert_true(json.contains("\"physics_passed\":false"))
  let relaxed = @audit.audit_rollout(
    m,
    frames,
    dt,
    config=@audit.AuditConfig::default(dynamics_residual_tol=1.0),
  )
  assert_true(relaxed.passed && relaxed.frames[0].physics_passed)
}

///|
test "Levenshtein edit distance measures contact-mode sequence divergence accurately" {
  assert_true(
    @audit.levenshtein_distance(
      ["0-4:MakeContact", "0-4:StickToSlip", "0-4:SlipToStick"],
      ["0-4:MakeContact", "0-4:StickToSlip", "0-4:SlipToStick"],
    ) ==
    0,
  )
  assert_true(
    @audit.levenshtein_distance(
      ["0-4:MakeContact", "0-4:StickToSlip", "0-4:SlipToStick"],
      ["0-4:MakeContact", "0-4:BreakContact"],
    ) ==
    2,
  )
}
