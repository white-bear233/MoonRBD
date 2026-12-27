///|
fn load_preset(name : String) -> (@model.Model, String) raise {
  match name {
    "planar_2link" | "2link" =>
      (@parser.parse_urdf(@fixtures.planar_2link_urdf), "tip")
    "ur5" => (@parser.parse_urdf(@fixtures.ur5_urdf), "ee_link")
    "franka" | "franka_panda" | "panda" =>
      (@parser.parse_urdf(@fixtures.franka_panda_urdf), "panda_tcp")
    "push_cube" | "push" =>
      (@parser.parse_mjcf(@fixtures.push_cube_mjcf), "cube_center")
    "peg_in_hole" | "peg" =>
      (@parser.parse_mjcf(@fixtures.peg_in_hole_mjcf), "peg_tip")
    _ =>
      fail(
        "unknown model '\{name}'. Available: planar_2link, ur5, franka_panda, push_cube, peg_in_hole",
      )
  }
}

///|
fn det_rng(seed : Int32) -> () -> Double {
  let mut s = seed
  () => {
    s = (s * 73 + 41) % 997
    (s.to_double() + 0.5) / 498.5 - 1.0
  }
}

///|
fn flag_value(args : Array[String], flag : String, fallback : String) -> String {
  for i in 0..<args.length() {
    if args[i] == flag && i + 1 < args.length() {
      return args[i + 1]
    }
  }
  fallback
}

///|
fn has_flag(args : Array[String], flag : String) -> Bool {
  for a in args {
    if a == flag {
      return true
    }
  }
  false
}

///|
fn parse_int_flag(
  args : Array[String],
  flag : String,
  fallback : Int32,
) -> Int32 {
  let raw = flag_value(args, flag, "")
  if raw == "" {
    return fallback
  }
  let mut acc : Int32 = 0
  let mut seen = false
  for c in raw.to_array() {
    if c >= '0' && c <= '9' {
      acc = acc * 10 + (c.to_int() - '0'.to_int())
      seen = true
    } else {
      return fallback
    }
  }
  if seen {
    acc
  } else {
    fallback
  }
}

///|
fn quoted(s : String) -> String {
  Json::string(s).stringify()
}

///|
struct InputModel {
  model : @model.Model
  name : String
  tip : String
  preset : String
  format : String
}

///|
fn load_input(args : Array[String], fallback : String) -> InputModel raise {
  let name = flag_value(args, "--model", fallback)
  let explicit = has_flag(args, "--file")
  if explicit && has_flag(args, "--model") {
    fail("choose either --file or --model")
  }
  if explicit ||
    name.has_suffix(".urdf") ||
    name.has_suffix(".mjcf") ||
    name.has_suffix(".xml") {
    let path = if explicit { flag_value(args, "--file", "") } else { name }
    guard path != "" && !path.has_prefix("--") else {
      fail("--file requires a path")
    }
    let xml = @fs.read_file_to_string(path) catch {
      @fs.IOError(reason) => fail("cannot read \{path}: \{reason}")
    }
    let (model, format) = @parser.parse_model(xml) catch {
      e => fail("invalid model \{path}: \{e}")
    }
    let tip = if model.frames.length() > 0 {
      model.frames[model.frames.length() - 1].name
    } else {
      ""
    }
    return { model, name: path, tip, preset: "", format, }
  }
  let (model, tip) = load_preset(name)
  { model, name, tip, preset: name, format: "preset", }
}

///|
fn cmd_inspect(args : Array[String]) -> String raise {
  let { model: m, name, tip, format, .. } = load_input(args, "franka_panda")
  let d = m.data()
  let q0 = m.neutral()
  let (mass, com) = @algo.center_of_mass(m, d, q0)
  let mut col_geoms : Int32 = 0
  let mut vis_geoms : Int32 = 0
  for g in m.geoms {
    match g.role {
      Collision => col_geoms += 1
      Visual => vis_geoms += 1
      Both => {
        col_geoms += 1
        vis_geoms += 1
      }
    }
  }
  if has_flag(args, "--json") {
    "{\"model\":\{quoted(name)},\"format\":\{quoted(format)},\"nq\":\{m.nq},\"nv\":\{m.nv},\"bodies\":\{m.joints.length()},\"frames\":\{m.frames.length()},\"collision_geoms\":\{col_geoms},\"visual_geoms\":\{vis_geoms},\"actuators\":\{m.actuators.length()},\"movable_mass\":\{mass},\"com\":[\{com.x},\{com.y},\{com.z}],\"tip_frame\":\{quoted(tip)}}"
  } else {
    let sb = StringBuilder()
    sb.write_string("MoonRBD Model Inspection: \{name} (\{format})\n")
    sb.write_string(
      "  nq=\{m.nq}  nv=\{m.nv}  bodies=\{m.joints.length()}  frames=\{m.frames.length()}  actuators=\{m.actuators.length()}\n",
    )
    sb.write_string(
      "  geoms: collision=\{col_geoms}, visual=\{vis_geoms}  movable_mass=\{mass} kg\n",
    )
    sb.write_string("  neutral CoM: (\{com.x}, \{com.y}, \{com.z})\n")
    sb.write_string("  tip frame: \{tip}")
    sb.to_string()
  }
}

///|
fn cmd_dynamics(args : Array[String]) -> String raise {
  let { model: m, name, tip, .. } = load_input(args, "franka_panda")
  guard m.nv > 0 else { fail("dynamics requires a movable joint") }
  let d = m.data()
  let next = det_rng(37)
  let q = m.integrate(m.neutral(), Array::makei(m.nv, fn(_) { next() * 0.45 }))
  let v = Array::makei(m.nv, fn(_) { next() * 0.6 })
  let a = Array::makei(m.nv, fn(_) { next() * 0.8 })
  let tau = @algo.rnea(m, d, q, v, a, g=m.gravity)
  let qdd = @algo.aba(m, d, q, v, tau, g=m.gravity)
  let mass = @algo.crba(m, d, q)
  let minv = @algo.compute_minverse(m, d, q)
  let cor = @algo.compute_coriolis_matrix(m, d, q, v)
  let cen = @algo.ccrba(m, d, q, v)
  let ke = @algo.kinetic_energy(m, d, q, v)
  let pe = @algo.potential_energy(m, d, q, g=m.gravity)
  ignore(@algo.compute_joint_jacobians(m, d, q))
  let rd = @deriv.compute_rnea_derivatives(m, d, q, v, a, g=m.gravity)
  let ad = @deriv.compute_aba_derivatives(m, d, q, v, tau, g=m.gravity)
  let mut aba_err = 0.0
  for i in 0..<m.nv {
    aba_err = aba_err.max((qdd[i] - a[i]).abs())
  }
  let prod = mass.mul(minv)
  let mut inv_err = 0.0
  for i in 0..<m.nv {
    for j in 0..<m.nv {
      let target = if i == j { 1.0 } else { 0.0 }
      inv_err = inv_err.max((prod.at(i, j) - target).abs())
    }
  }
  let cv = cor.apply(v)
  let nle0 = @algo.rnea(m, d, q, v, Array::make(m.nv, 0.0), g=@math.zero())
  let mut cor_err = 0.0
  for i in 0..<m.nv {
    cor_err = cor_err.max((cv[i] - nle0[i]).abs())
  }
  let mut deriv_err = 0.0
  let check_dq = minv.mul(rd.dtau_dq).scale(-1.0)
  for i in 0..<m.nv {
    for j in 0..<m.nv {
      deriv_err = deriv_err.max((check_dq.at(i, j) - ad.da_dq.at(i, j)).abs())
    }
  }
  let tip_pos = match m.find_frame(tip) {
    Some(fid) => d.frame_world[fid].p
    None => d.world[m.joints.length() - 1].p
  }
  if has_flag(args, "--json") {
    "{\"model\":\{quoted(name)},\"nq\":\{m.nq},\"nv\":\{m.nv},\"tip_pos\":[\{tip_pos.x},\{tip_pos.y},\{tip_pos.z}],\"com\":[\{cen.com.x},\{cen.com.y},\{cen.com.z}],\"ke\":\{ke},\"pe\":\{pe},\"aba_rnea_err\":\{aba_err},\"mass_minv_err\":\{inv_err},\"coriolis_err\":\{cor_err},\"deriv_ift_err\":\{deriv_err}}"
  } else {
    "MoonRBD Dynamics (\{name}, nq=\{m.nq}, nv=\{m.nv}):\n" +
    "  tip(\{tip})=(\{tip_pos.x}, \{tip_pos.y}, \{tip_pos.z})  CoM=(\{cen.com.x}, \{cen.com.y}, \{cen.com.z})\n" +
    "  KE=\{ke} J  PE=\{pe} J\n" +
    "  invariants: ABA(RNEA)=\{aba_err}  M*Minv-I=\{inv_err}  C*v-c=\{cor_err}  IFT(ABA/RNEA)=\{deriv_err}"
  }
}

///|
fn cmd_sim(args : Array[String]) -> String raise {
  let { model: m, name, preset, .. } = load_input(args, "push_cube")
  guard m.nv > 0 else { fail("simulation requires a movable joint") }
  let steps = parse_int_flag(args, "--steps", 80)
  let solver_str = flag_value(args, "--solver", "admm")
  guard solver_str == "pgs" || solver_str == "admm" else {
    fail("expected --solver pgs or admm")
  }
  let solver : @contact.SolverMethod = if solver_str == "pgs" {
    Pgs
  } else {
    Admm
  }
  let d = m.data()
  let mut q = m.neutral()
  let mut v = Array::make(m.nv, 0.0)
  let peg = preset == "peg_in_hole" || preset == "peg"
  let push = preset == "push_cube" || preset == "push"
  let dt = if preset == "" { m.timestep } else if peg { 0.002 } else { 0.004 }
  if push {
    q[0] = 1.4
    q[5] = 0.01
  } else if peg {
    q[0] = 0.004
    q[2] = -0.09
  }
  let cfg = @contact.StepConfig::default(
    solver=@contact.SolverConfig::default(solver~, max_iters=500, tol=1.0e-7),
    margin=0.003,
    baumgarte=0.2,
    compliance=1.0e-5,
    gravity=m.gravity,
  )
  let mut prev_modes : Array[@contact.PairMode] = []
  let mut max_pen = 0.0
  let mut max_kkt = 0.0
  let events : Array[@contact.ContactModeEvent] = []
  for step in 0..<steps {
    let tau = Array::make(m.nv, 0.0)
    if push {
      tau[0] = 6.0 * (1.4 - q[0]) - 0.8 * v[0]
      tau[1] = -3.0 * q[1] - 0.3 * v[1]
      tau[2] = -0.2 * q[2] - 0.02 * v[2]
      if step >= 25 && step < 55 {
        tau[3] = 7.0
      }
    } else if peg {
      tau[0] = 20.0
      tau[2] = -4.0
      tau[3] = -20.0 * q[3] - 0.25 * v[3]
      tau[4] = -20.0 * q[4] - 0.25 * v[4]
    }
    let res = @contact.step_moreau_jean(
      m,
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
    max_kkt = max_kkt.max(res.solution.kkt_residual)
    for ev in res.events {
      events.push(ev)
    }
    q = res.q_next
    v = res.v_next
    prev_modes = res.pair_modes
  }
  if has_flag(args, "--json") {
    let ev_sb = StringBuilder()
    ev_sb.write_char('[')
    for i in 0..<events.length() {
      if i > 0 {
        ev_sb.write_char(',')
      }
      let e = events[i]
      ev_sb.write_string(
        "{\"step\":\{e.step},\"time\":\{e.time},\"pair\":[\{e.geom_a},\{e.geom_b}],\"kind\":\"\{e.kind.label()}\",\"from\":\"\{e.from_mode.label()}\",\"to\":\"\{e.to_mode.label()}\"}",
      )
    }
    ev_sb.write_char(']')
    "{\"model\":\{quoted(name)},\"solver\":\"\{solver_str}\",\"steps\":\{steps},\"dt\":\{dt},\"max_penetration\":\{max_pen},\"max_kkt\":\{max_kkt},\"event_count\":\{events.length()},\"events\":\{ev_sb.to_string()}}"
  } else {
    let sb = StringBuilder()
    sb.write_string(
      "MoonRBD Contact Simulation (\{name}, solver=\{solver_str}, steps=\{steps}, dt=\{dt}s):\n",
    )
    sb.write_string(
      "  max_penetration=\{max_pen} m  max_kkt=\{max_kkt}  mode_events=\{events.length()}\n",
    )
    for e in events {
      sb.write_string(
        "  [step \{e.step} t=\{e.time}s] pair(\{e.geom_a},\{e.geom_b}): \{e.from_mode.label()} -> \{e.to_mode.label()} (\{e.kind.label()})\n",
      )
    }
    sb.to_string()
  }
}

///|
fn cmd_audit(args : Array[String]) -> String raise {
  let corrupt = has_flag(args, "--corrupt")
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
  let mut q = push.neutral()
  q[0] = 1.4
  let mut v = Array::make(push.nv, 0.0)
  let frames : Array[@audit.RolloutFrame] = []
  let mut prev_modes : Array[@contact.PairMode] = []
  for step in 0..<30 {
    let tau = Array::make(push.nv, 0.0)
    tau[0] = 6.0 * (1.4 - q[0]) - 0.8 * v[0]
    tau[1] = -3.0 * q[1] - 0.3 * v[1]
    tau[2] = -0.2 * q[2] - 0.02 * v[2]
    if step >= 8 && step < 22 {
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
    let fq = q.copy()
    let fv = v.copy()
    let mut exp = res.pair_modes
    if corrupt && step >= 10 && step <= 18 {
      fq[5] -= 0.022
      fv[3] += 2.2
      exp = [{ geom_a: 0, geom_b: 4, mode: @contact.ContactMode::Separate, }]
    }
    frames.push({
      time: step.to_double() * dt,
      q: fq,
      v: fv,
      tau,
      expected_modes: exp,
    })
    q = res.q_next
    v = res.v_next
    prev_modes = res.pair_modes
  }
  let report = @audit.audit_rollout(
    push,
    frames,
    dt,
    config=@audit.AuditConfig::default(step_config=step_cfg),
  )
  if has_flag(args, "--json") {
    report.to_json()
  } else {
    let label = if corrupt { "corrupted-rollout" } else { "clean-rollout" }
    "MoonRBD World-Model Audit (\{label}):\n" +
    "  passed=\{report.passed}  physics_score=\{report.physics_score}/100\n" +
    "  max_penetration=\{report.max_penetration} m  max_dynamics_residual=\{report.max_dynamics_residual} N\n" +
    "  max_friction_violation=\{report.max_friction_violation} N  mode_accuracy=\{report.mode_accuracy}  edit_dist=\{report.mode_edit_distance}"
  }
}

///|
fn cmd_plan(args : Array[String]) -> String raise {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let q0 = push.neutral()
  q0[0] = 1.4
  let v0 = Array::make(push.nv, 0.0)
  let goal_dx = 0.08
  let goal_dy = 0.03
  let step_cfg = @contact.StepConfig::default(
    solver=@contact.SolverConfig::default(
      solver=@contact.SolverMethod::Pgs,
      max_iters=150,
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
    num_samples=16,
    num_elites=4,
    iterations=5,
    dt=0.01,
    action_low=[-10.0, -10.0],
    action_high=[10.0, 10.0],
    init_std=6.0,
    min_std=0.2,
    seed=2026L,
    step_config=step_cfg,
  )
  let res = @planner.plan_cem(
    push,
    q0,
    v0,
    cfg,
    fn(q, v, act) {
      let tau = Array::make(push.nv, 0.0)
      tau[0] = 5.0 * (1.4 - q[0]) - 0.6 * v[0]
      tau[1] = -2.5 * q[1] - 0.25 * v[1]
      tau[2] = -0.15 * q[2] - 0.015 * v[2]
      tau[3] = act[0]
      tau[4] = act[1]
      tau
    },
    fn(_step, q, _v, act, sr) {
      let ex = q[3] - goal_dx
      let ey = q[4] - goal_dy
      1.0 * (ex * ex + ey * ey) +
      0.0005 * (act[0] * act[0] + act[1] * act[1]) +
      10.0 * sr.max_penetration
    },
    fn(q, v) {
      let ex = q[3] - goal_dx
      let ey = q[4] - goal_dy
      250.0 * (ex * ex + ey * ey) + 0.1 * (v[3] * v[3] + v[4] * v[4])
    },
  )
  let err = ((res.final_q[3] - goal_dx) * (res.final_q[3] - goal_dx) +
  (res.final_q[4] - goal_dy) * (res.final_q[4] - goal_dy)).sqrt()
  if has_flag(args, "--json") {
    "{\"task\":\"push_cube_target\",\"initial_cost\":\{res.initial_cost},\"best_cost\":\{res.best_cost},\"final_err_m\":\{err},\"final_xy\":[\{res.final_q[3]},\{res.final_q[4]}],\"events\":\{res.events.length()}}"
  } else {
    "MoonRBD CEM Contact Planner (Push-Cube -> dx=0.08m, dy=0.03m):\n" +
    "  initial_cost=\{res.initial_cost} -> best_cost=\{res.best_cost}\n" +
    "  final_xy=(\{res.final_q[3]}, \{res.final_q[4]})  terminal_err=\{err} m  events=\{res.events.length()}"
  }
}

///|
fn cmd_bench(args : Array[String]) -> String raise {
  let iters = parse_int_flag(args, "--iters", 400)
  let panda = @parser.parse_urdf(@fixtures.franka_panda_urdf)
  let d = panda.data()
  let next = det_rng(42)
  let q = panda.integrate(
    panda.neutral(),
    Array::makei(panda.nv, fn(_) { next() * 0.4 }),
  )
  let v = Array::makei(panda.nv, fn(_) { next() * 0.5 })
  let a = Array::makei(panda.nv, fn(_) { next() * 0.7 })
  let tau = @algo.rnea(panda, d, q, v, a, g=panda.gravity)

  let t0 = @env.now()
  let mut sink = 0.0
  for _ in 0..<iters {
    let t = @algo.rnea(panda, d, q, v, a, g=panda.gravity)
    sink += t[0]
  }
  let rnea_ms = (@env.now() - t0).to_double()

  let t1 = @env.now()
  for _ in 0..<iters {
    let qdd = @algo.aba(panda, d, q, v, tau, g=panda.gravity)
    sink += qdd[0]
  }
  let aba_ms = (@env.now() - t1).to_double()

  let t2 = @env.now()
  for _ in 0..<iters {
    let mass = @algo.crba(panda, d, q)
    sink += mass.at(0, 0)
  }
  let crba_ms = (@env.now() - t2).to_double()

  let deriv_iters = (iters / 4).max(1)
  let t3 = @env.now()
  for _ in 0..<deriv_iters {
    let rd = @deriv.compute_rnea_derivatives(panda, d, q, v, a, g=panda.gravity)
    sink += rd.dtau_dq.at(0, 0)
  }
  let deriv_ms = (@env.now() - t3).to_double()

  let rnea_us = rnea_ms * 1000.0 / iters.to_double()
  let aba_us = aba_ms * 1000.0 / iters.to_double()
  let crba_us = crba_ms * 1000.0 / iters.to_double()
  let deriv_us = deriv_ms * 1000.0 / deriv_iters.to_double()
  ignore(sink)
  if has_flag(args, "--json") {
    "{\"model\":\"franka_panda_9dof\",\"iters\":\{iters},\"rnea_us\":\{rnea_us},\"aba_us\":\{aba_us},\"crba_us\":\{crba_us},\"rnea_deriv_us\":\{deriv_us}}"
  } else {
    "MoonRBD Benchmark (Franka Panda 9-DOF, iters=\{iters}):\n" +
    "  RNEA:        \{rnea_us} us/call  (\{rnea_ms} ms total)\n" +
    "  ABA:         \{aba_us} us/call  (\{aba_ms} ms total)\n" +
    "  CRBA:        \{crba_us} us/call  (\{crba_ms} ms total)\n" +
    "  RNEA Deriv:  \{deriv_us} us/call  (\{deriv_ms} ms for \{deriv_iters} calls)"
  }
}

///|
fn help_text() -> String {
  "MoonRBD CLI v0.2.1 — Pure MoonBit Rigid-Body Dynamics & Contact Mechanics Engine\n" +
  "Usage:\n" +
  "  moonrbd inspect|dynamics|sim --file PATH [--json] (standalone URDF/MJCF XML)\n" +
  "  moonrbd inspect  [--model planar_2link|ur5|franka_panda|push_cube|peg_in_hole] [--json]\n" +
  "  moonrbd dynamics [--model ...] [--json]\n" +
  "  moonrbd sim      [--model push_cube|peg_in_hole] [--steps 80] [--solver admm|pgs] [--json]\n" +
  "  moonrbd audit    [--corrupt] [--json]\n" +
  "  moonrbd plan     [--json]\n" +
  "  moonrbd bench    [--iters 400] [--json]"
}

///|
/// Execute a CLI invocation given raw argv tokens and return formatted output.
pub fn run_cli(raw_args : Array[String]) -> String raise {
  let commands = [
    "inspect", "dynamics", "sim", "audit", "plan", "bench", "help", "--help", "-h",
  ]
  let mut cmd = ""
  let mut rest : Array[String] = []
  for i in 0..<raw_args.length() {
    let tok = raw_args[i]
    let mut is_cmd = false
    for c in commands {
      if tok == c {
        is_cmd = true
        break
      }
    }
    if is_cmd {
      cmd = tok
      rest = Array::makei(raw_args.length() - i - 1, fn(k) {
        raw_args[i + 1 + k]
      })
      break
    }
  }
  if has_flag(raw_args, "--file") &&
    cmd != "inspect" &&
    cmd != "dynamics" &&
    cmd != "sim" {
    fail("--file is supported by inspect, dynamics and sim")
  }
  match cmd {
    "inspect" => cmd_inspect(rest)
    "dynamics" => cmd_dynamics(rest)
    "sim" => cmd_sim(rest)
    "audit" => cmd_audit(rest)
    "plan" => cmd_plan(rest)
    "bench" => cmd_bench(rest)
    "help" | "--help" | "-h" => help_text()
    _ =>
      cmd_inspect(["--model", "franka_panda"]) +
      "\n\n" +
      cmd_dynamics(["--model", "franka_panda"]) +
      "\n\n" +
      cmd_sim(["--model", "push_cube", "--steps", "60"]) +
      "\n" +
      cmd_audit([])
  }
}

///|
fn main {
  let args = @env.args()
  let result = run_cli(args) catch {
    e => {
      let message = e.to_string()
      if has_flag(args, "--json") {
        println("{\"error\":\{quoted(message)}}")
      } else {
        println("MoonRBD: \{message}")
      }
      @env.exit(1)
    }
  }
  println(result)
}
