///|
test "Push-Cube exhibits full contact-mode lifecycle: MakeContact, Stick, StickToSlip, SlipToStick, BreakContact" {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let d = push.data()
  // Start with pusher arm swung away (j1=1.4) and cube lifted 15mm above the table.
  let mut q = push.neutral()
  q[0] = 1.4
  q[5] = 0.015
  let mut v = Array::make(push.nv, 0.0)
  let dt = 0.004
  let cfg = @contact.StepConfig::default(
    solver=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=600,
      tol=1.0e-7,
    ),
    margin=0.002,
    baumgarte=0.25,
    compliance=1.0e-5,
    gravity=push.gravity,
  )
  let mut prev_modes : Array[@contact.PairMode] = []
  let mut saw_make = false
  let mut saw_stick_to_slip = false
  let mut saw_slip_to_stick = false
  let mut saw_break = false
  let mut max_pen = 0.0
  let mut x_before_push = 0.0
  let mut x_after_gentle = 0.0
  let mut x_after_hard = 0.0

  // Total 170 steps (0.68s) across 5 physical phases:
  // [0..29]    Drop & settle on table -> MakeContact + Stick
  // [30..49]   Gentle push Fx=1.0 N (< mu*m*g = 2.45 N) -> remain Stick
  // [50..74]   Strong push Fx=7.0 N (> mu*m*g) -> StickToSlip & slide in +X
  // [75..144]  Release push Fx=0 (0.28s > v_max/(mu*g) = 0.19s) -> decelerate & SlipToStick
  // [145..169] Lift upward Fz=10.0 N (> m*g = 4.905 N) -> BreakContact & Separate
  for step in 0..<170 {
    let tau = Array::make(push.nv, 0.0)
    // Hold pusher arm parked at j1 = 1.4 rad with stable inertia-matched PD gains.
    tau[0] = 6.0 * (1.4 - q[0]) - 0.8 * v[0]
    tau[1] = -3.0 * q[1] - 0.3 * v[1]
    tau[2] = -0.2 * q[2] - 0.02 * v[2]
    if step >= 30 && step < 50 {
      tau[3] = 1.0
    } else if step >= 50 && step < 75 {
      tau[3] = 7.0
    } else if step >= 145 {
      tau[5] = 10.0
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
      config=cfg,
    )
    max_pen = max_pen.max(res.max_penetration)
    for ev in res.events {
      match ev.kind {
        MakeContact => saw_make = true
        StickToSlip => saw_stick_to_slip = true
        SlipToStick => saw_slip_to_stick = true
        BreakContact => saw_break = true
      }
    }
    q = res.q_next
    v = res.v_next
    prev_modes = res.pair_modes
    if step == 29 {
      x_before_push = q[3]
    } else if step == 49 {
      x_after_gentle = q[3]
    } else if step == 74 {
      x_after_hard = q[3]
    }
  }
  assert_true(saw_make)
  assert_true(saw_stick_to_slip)
  assert_true(saw_slip_to_stick)
  assert_true(saw_break)
  // Static friction held cube practically stationary during gentle push (< 2mm drift).
  assert_true((x_after_gentle - x_before_push).abs() < 2.0e-3)
  // Strong push meaningfully slid the cube forward in +X (> 3cm).
  assert_true(x_after_hard - x_after_gentle > 0.03)
  // Cube lifted off table in final phase (dz > 5mm above resting height).
  assert_true(q[5] > 0.005)
  // No severe table penetration throughout entire simulation.
  assert_true(max_pen < 0.008)
}

///|
test "Push-Cube articulated pusher arm drives cube across table deterministically" {
  fn run_push_sim() -> (Array[Double], Array[Double], Bool) raise {
    let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
    let d = push.data()
    // Start pusher arm bent behind cube left face (x_cube_left = 0.37).
    let mut q = push.neutral()
    q[0] = 0.72
    q[1] = -1.65
    q[2] = 0.93
    let mut v = Array::make(push.nv, 0.0)
    let dt = 0.002
    let cfg = @contact.StepConfig::default(
      solver=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Pgs,
        max_iters=400,
        tol=1.0e-6,
      ),
      margin=0.002,
      baumgarte=0.2,
      compliance=1.0e-5,
      gravity=push.gravity,
    )
    let mut prev_modes : Array[@contact.PairMode] = []
    let mut touched_cube = false
    for step in 0..<120 {
      // Sweep pusher arm smoothly toward +X through cube position.
      let t_frac = step.to_double() / 120.0
      let q0_des = 0.72 - 0.60 * t_frac
      let q1_des = -1.65 + 1.30 * t_frac
      let q2_des = 0.93 - 0.70 * t_frac
      let tau = Array::make(push.nv, 0.0)
      tau[0] = 18.0 * (q0_des - q[0]) - 1.2 * v[0]
      tau[1] = 10.0 * (q1_des - q[1]) - 0.6 * v[1]
      tau[2] = 0.8 * (q2_des - q[2]) - 0.04 * v[2]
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
        config=cfg,
      )
      for c in res.contacts {
        if c.body_a >= 0 && c.body_b >= 0 {
          touched_cube = true
        }
      }
      q = res.q_next
      v = res.v_next
      prev_modes = res.pair_modes
    }
    (q, v, touched_cube)
  }

  let (q1, v1, hit1) = run_push_sim()
  let (q2, v2, hit2) = run_push_sim()
  assert_true(hit1 && hit2)
  // Cube must be pushed noticeably across the table.
  let disp = (q1[3] * q1[3] + q1[4] * q1[4]).sqrt()
  assert_true(disp > 0.02)
  // Cube must stay on top of the table (no tunneling).
  assert_true(q1[5] > -0.01)
  // Bit-identical determinism across repeated runs.
  for i in 0..<q1.length() {
    assert_true(q1[i] == q2[i])
  }
  for i in 0..<v1.length() {
    assert_true(v1[i] == v2[i])
  }
}

///|
test "Peg-in-Hole sidewall friction jams off-center peg compared to centered insertion" {
  let peg = @parser.parse_mjcf(@fixtures.peg_in_hole_mjcf)
  let cfg = @contact.StepConfig::default(
    solver=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Admm,
      max_iters=500,
      tol=1.0e-7,
    ),
    margin=0.003,
    baumgarte=0.2,
    compliance=1.0e-5,
    gravity=peg.gravity,
  )
  let dt = 0.001

  // Run A: centered insertion (tx=0, rx=ry=0) with downward force Fz = -4.0 N.
  let da = peg.data()
  let mut qa = [0.0, 0.0, -0.08, 0.0, 0.0, 0.0]
  let mut va = Array::make(peg.nv, 0.0)
  for step in 0..<80 {
    let tau = [
      0.0,
      0.0,
      -4.0,
      -40.0 * qa[3] - 0.4 * va[3],
      -40.0 * qa[4] - 0.4 * va[4],
      -10.0 * qa[5] - 0.1 * va[5],
    ]
    let res = @contact.step_moreau_jean(
      peg,
      da,
      qa,
      va,
      tau,
      dt,
      step~,
      time=step.to_double() * dt,
      config=cfg,
    )
    qa = res.q_next
    va = res.v_next
  }

  // Run B: pressed against +X sidewall (Fx = +25 N, Fz = -4.0 N) with upright wrist guidance.
  // Normal force 25 N * mu(0.6) = 15 N friction limit > |Fz + mg| (~9.9 N) -> sidewall sticking/jamming!
  let db = peg.data()
  let mut qb = [0.004, 0.0, -0.08, 0.0, 0.0, 0.0]
  let mut vb = Array::make(peg.nv, 0.0)
  let mut prev_b : Array[@contact.PairMode] = []
  let mut saw_wall_contact = false
  let mut max_pen_b = 0.0
  for step in 0..<80 {
    let tau = [
      25.0,
      0.0,
      -4.0,
      -40.0 * qb[3] - 0.4 * vb[3],
      -40.0 * qb[4] - 0.4 * vb[4],
      -10.0 * qb[5] - 0.1 * vb[5],
    ]
    let res = @contact.step_moreau_jean(
      peg,
      db,
      qb,
      vb,
      tau,
      dt,
      step~,
      time=step.to_double() * dt,
      prev_modes=prev_b,
      config=cfg,
    )
    max_pen_b = max_pen_b.max(res.max_penetration)
    if res.contacts.length() > 0 {
      saw_wall_contact = true
    }
    qb = res.q_next
    vb = res.v_next
    prev_b = res.pair_modes
  }
  assert_true(saw_wall_contact)
  // Wall blocks +X penetration: peg center x stays near clearance ~0.004m (< 0.01m).
  assert_true(qb[0] < 0.01)
  assert_true(max_pen_b < 0.006)
  // Centered peg descends strictly deeper (more negative tz) than sidewall-jammed peg!
  assert_true(qa[2] < qb[2] - 0.02)
}
