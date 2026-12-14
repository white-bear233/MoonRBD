///|
test "deterministic contact-aware CEM planner slides Push-Cube toward target and cuts error" {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let q0 = push.neutral()
  q0[0] = 1.4
  let v0 = Array::make(push.nv, 0.0)
  // Target cube displacement: +0.08m in X, +0.03m in Y on the table.
  let goal_dx = 0.08
  let goal_dy = 0.03
  let step_cfg = @contact.StepConfig::default(
    solver=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Pgs,
      max_iters=180,
      tol=1.0e-5,
    ),
    margin=0.002,
    baumgarte=0.2,
    compliance=1.0e-4,
    gravity=push.gravity,
  )
  let cfg = @planner.CemConfig::default(
    horizon=5,
    substeps=4,
    action_dim=2,
    num_samples=20,
    num_elites=5,
    iterations=6,
    dt=0.01,
    action_low=[-10.0, -10.0],
    action_high=[10.0, 10.0],
    init_std=6.0,
    min_std=0.2,
    seed=2026L,
    step_config=step_cfg,
  )
  fn action_to_tau(
    q : Array[Double],
    v : Array[Double],
    act : Array[Double],
  ) -> Array[Double] {
    let tau = Array::make(push.nv, 0.0)
    // Hold arm parked while applying planar push force (Fx, Fy) to cube.
    tau[0] = 5.0 * (1.4 - q[0]) - 0.6 * v[0]
    tau[1] = -2.5 * q[1] - 0.25 * v[1]
    tau[2] = -0.15 * q[2] - 0.015 * v[2]
    tau[3] = act[0]
    tau[4] = act[1]
    tau
  }
  fn step_cost(
    _step : Int32,
    q : Array[Double],
    _v : Array[Double],
    act : Array[Double],
    res : @contact.StepResult,
  ) -> Double {
    let ex = q[3] - goal_dx
    let ey = q[4] - goal_dy
    // Contact-mode weighted cost: penalize lifting off table or excessive effort.
    let mut mode_penalty = 0.0
    if res.contacts.length() == 0 {
      mode_penalty = 2.0
    }
    1.0 * (ex * ex + ey * ey) +
    0.0005 * (act[0] * act[0] + act[1] * act[1]) +
    mode_penalty +
    10.0 * res.max_penetration
  }
  fn terminal_cost(q : Array[Double], v : Array[Double]) -> Double {
    let ex = q[3] - goal_dx
    let ey = q[4] - goal_dy
    250.0 * (ex * ex + ey * ey) + 0.1 * (v[3] * v[3] + v[4] * v[4])
  }

  let res1 = @planner.plan_cem(
    push, q0, v0, cfg, action_to_tau, step_cost, terminal_cost,
  )
  let res2 = @planner.plan_cem(
    push, q0, v0, cfg, action_to_tau, step_cost, terminal_cost,
  )
  // CEM dramatically reduces cost and moves cube close to target.
  let init_err = (goal_dx * goal_dx + goal_dy * goal_dy).sqrt()
  let final_dx = res1.final_q[3] - goal_dx
  let final_dy = res1.final_q[4] - goal_dy
  let final_err = (final_dx * final_dx + final_dy * final_dy).sqrt()
  assert_true(res1.best_cost < res1.initial_cost * 0.25)
  assert_true(final_err < init_err * 0.35)
  // Bit-identical determinism across repeated runs.
  assert_true(res1.best_cost == res2.best_cost)
  for i in 0..<res1.final_q.length() {
    assert_true(res1.final_q[i] == res2.final_q[i])
  }
}
