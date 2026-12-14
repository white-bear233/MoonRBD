///|
test "CLI subcommands inspect, dynamics, sim, audit, plan and bench emit valid JSON" {
  let ins = run_cli(["moonrbd", "inspect", "--model", "franka_panda", "--json"])
  assert_true(ins.contains("\"nq\":9"))
  assert_true(ins.contains("\"nv\":9"))

  let dyn_out = run_cli(["moonrbd", "dynamics", "--model", "ur5", "--json"])
  assert_true(dyn_out.contains("\"model\":\"ur5\""))
  assert_true(dyn_out.contains("\"deriv_ift_err\""))

  let sim_out = run_cli([
    "moonrbd", "sim", "--model", "push_cube", "--steps", "40", "--solver", "admm",
    "--json",
  ])
  assert_true(sim_out.contains("\"event_count\""))

  let aud_clean = run_cli(["moonrbd", "audit", "--json"])
  assert_true(aud_clean.contains("\"passed\":true"))
  let aud_bad = run_cli(["moonrbd", "audit", "--corrupt", "--json"])
  assert_true(aud_bad.contains("\"passed\":false"))

  let plan_out = run_cli(["moonrbd", "plan", "--json"])
  assert_true(plan_out.contains("\"best_cost\""))

  let bench_out = run_cli(["moonrbd", "bench", "--iters", "10", "--json"])
  assert_true(bench_out.contains("\"rnea_us\""))
}
