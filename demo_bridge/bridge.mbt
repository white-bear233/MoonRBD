///|
fn j_num_arr(a : Array[Double]) -> String {
  let sb = StringBuilder()
  sb.write_char('[')
  for i in 0..<a.length() {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string(a[i].to_string())
  }
  sb.write_char(']')
  sb.to_string()
}

///|
fn j_vec3(v : @math.Vec3) -> String {
  "[\{v.x},\{v.y},\{v.z}]"
}

///|
fn j_quat(q : @math.Quat) -> String {
  "[\{q.x},\{q.y},\{q.z},\{q.w}]"
}

///|
fn serialize_geoms(
  m : @model.Model,
  d : @model.Data,
  all_roles~ : Bool = false,
) -> String {
  let sb = StringBuilder()
  sb.write_char('[')
  let mut count : Int32 = 0
  for g in m.geoms {
    if !all_roles && g.role is Visual {
      continue
    }
    if count > 0 {
      sb.write_char(',')
    }
    count += 1
    let pose = if g.parent_joint < 0 {
      g.placement
    } else {
      d.world[g.parent_joint].compose(g.placement)
    }
    let (shape_kind, dims) = match g.shape {
      Box(h) => ("box", "[\{h.x},\{h.y},\{h.z}]")
      Sphere(r) => ("sphere", "[\{r}]")
      Cylinder(r, hl) => ("cylinder", "[\{r},\{hl}]")
      Capsule(r, hl) => ("capsule", "[\{r},\{hl}]")
      Plane(n) => ("plane", "[\{n.x},\{n.y},\{n.z}]")
      Ellipsoid(e) => ("ellipsoid", "[\{e.x},\{e.y},\{e.z}]")
      Mesh(_, s) => ("box", "[\{s.x * 0.05},\{s.y * 0.05},\{s.z * 0.05}]")
    }
    let (cr, cg, cb, ca) = g.rgba
    let name = Json::string(g.name).stringify()
    let role = match g.role {
      Visual => "visual"
      Collision => "collision"
      Both => "both"
    }
    sb.write_string(
      "{\"name\":\{name},\"role\":\"\{role}\",\"parent\":\{g.parent_joint},\"shape\":\"\{shape_kind}\",\"dims\":\{dims},\"pos\":\{j_vec3(pose.p)},\"quat\":\{j_quat(pose.r)},\"rgba\":[\{cr},\{cg},\{cb},\{ca}]}",
    )
  }
  sb.write_char(']')
  sb.to_string()
}

///|
/// Summarize the whole scene, including contacts outside the first geom pair.
/// A slipping contact takes precedence over a sticking one, as in pair modes.
fn contact_summary(modes : Array[@contact.ContactMode]) -> (String, Int32) {
  let mut active = 0
  let mut slipping = false
  for mode in modes {
    if mode is Separate {
      continue
    }
    active += 1
    if mode is Slip {
      slipping = true
    }
  }
  let label = if slipping {
    "Slip"
  } else if active > 0 {
    "Stick"
  } else {
    "Separate"
  }
  (label, active)
}

///|
fn serialize_contacts(
  contacts : Array[@contact.ContactPoint],
  sol : @contact.MultiContactSolution,
  dt : Double,
) -> String {
  let sb = StringBuilder()
  sb.write_char('[')
  for i in 0..<contacts.length() {
    if i > 0 {
      sb.write_char(',')
    }
    let c = contacts[i]
    let imp = sol.impulses[i]
    // World-frame contact force = (t1 * imp.x + t2 * imp.y + n * imp.z) / dt.
    let fw = c.tangent1
      .scale(imp.x)
      .plus(c.tangent2.scale(imp.y))
      .plus(c.normal.scale(imp.z))
      .scale(1.0 / dt)
    let mode = sol.modes[i].label()
    sb.write_string(
      "{\"pos\":\{j_vec3(c.point)},\"normal\":\{j_vec3(c.normal)},\"t1\":\{j_vec3(c.tangent1)},\"t2\":\{j_vec3(c.tangent2)},\"force\":\{j_vec3(fw)},\"fn\":\{imp.z / dt},\"ft\":\{(imp.x * imp.x + imp.y * imp.y).sqrt() / dt},\"mu\":\{c.mu},\"phi\":\{c.signed_distance},\"mode\":\"\{mode}\"}",
    )
  }
  sb.write_char(']')
  sb.to_string()
}

///|
fn override_model_friction(m : @model.Model, mu : Double) -> @model.Model raise {
  let bodies = Array::makei(m.joints.length(), fn(i) { m.joints[i].body })
  let geoms = Array::makei(m.geoms.length(), fn(i) {
    let g = m.geoms[i]
    let mat : @model.ContactMaterial = {
      ..g.material,
      friction: @math.vec(mu, g.material.friction.y, g.material.friction.z),
    }
    { ..g, material: mat, }
  })
  @model.build_full(
    bodies,
    frames=Array::makei(m.frames.length(), fn(i) { m.frames[i] }),
    limits=Array::makei(m.limits.length(), fn(i) { m.limits[i] }),
    dynamics=Array::makei(m.dynamics.length(), fn(i) { m.dynamics[i] }),
    geoms~,
    actuators=Array::makei(m.actuators.length(), fn(i) { m.actuators[i] }),
    gravity=m.gravity,
  )
}

///|
fn parse_double_array_json(raw : String) -> Array[Double] {
  let parsed = @json.parse(raw) catch { _ => return [] }
  match parsed {
    Array(items) => {
      let out : Array[Double] = []
      for item in items {
        match item {
          Number(x, ..) => out.push(x)
          _ => ()
        }
      }
      out
    }
    _ => []
  }
}

///|
/// Scene 1: Franka Panda 7-DOF + 2-DOF gripper interactive kinematics, RNEA gravity
/// torque, CoM, and TCP positional manipulability probe.
#export_name("franka_probe")
pub fn franka_probe(q_json : String) -> String {
  try {
    let m = @parser.parse_urdf(@fixtures.franka_panda_urdf)
    let d = m.data()
    let parsed = parse_double_array_json(q_json)
    let q = m.neutral()
    for i in 0..<parsed.length().min(m.nq) {
      q[i] = parsed[i]
    }
    let v = Array::make(m.nv, 0.0)
    let a = Array::make(m.nv, 0.0)
    let tau_g = @algo.rnea(m, d, q, v, a, g=m.gravity)
    let (total_mass, com) = @algo.center_of_mass(m, d, q)
    ignore(@algo.compute_joint_jacobians(m, d, q))
    let tcp_id = m.find_frame("panda_tcp").unwrap_or(m.frames.length() - 1)
    let tcp_pose = d.frame_world[tcp_id]
    let j_lwa = @algo.get_frame_jacobian(m, d, tcp_id, LocalWorldAligned)
    // 3x3 positional manipulability matrix M_pos = J_v * J_v^T (7 arm DOFs).
    let rows : Array[Array[Double]] = Array::makei(3, fn(r) {
      Array::makei(3, fn(c) {
        let mut s = 0.0
        for k in 0..<7 {
          s += j_lwa.at(r, k) * j_lwa.at(c, k)
        }
        s
      })
    })
    let jjt : @math.Mat3 = {
      row0: @math.vec(rows[0][0], rows[0][1], rows[0][2]),
      row1: @math.vec(rows[1][0], rows[1][1], rows[1][2]),
      row2: @math.vec(rows[2][0], rows[2][1], rows[2][2]),
    }
    let eigs = jjt.symmetric_eigenvalues()
    let s0 = eigs.x.max(0.0).sqrt()
    let s1 = eigs.y.max(0.0).sqrt()
    let s2 = eigs.z.max(0.0).sqrt()
    let manip = s0 * s1 * s2
    let geoms = serialize_geoms(m, d)
    let joint_pos = StringBuilder()
    joint_pos.write_char('[')
    for i in 0..<m.joints.length() {
      if i > 0 {
        joint_pos.write_char(',')
      }
      joint_pos.write_string(j_vec3(d.world[i].p))
    }
    joint_pos.write_char(']')
    "{\"ok\":true,\"q\":\{j_num_arr(q)},\"tau_gravity\":\{j_num_arr(tau_g)},\"total_mass\":\{total_mass},\"com\":\{j_vec3(com)},\"tcp_pos\":\{j_vec3(tcp_pose.p)},\"tcp_quat\":\{j_quat(tcp_pose.r)},\"singular_values\":[\{s2},\{s1},\{s0}],\"manipulability\":\{manip},\"joint_positions\":\{joint_pos.to_string()},\"geoms\":\{geoms}}"
  } catch {
    e => "{\"ok\":false,\"error\":\"\{e}\"}"
  }
}

///|
/// Scene 2: Push-Cube 3D Coulomb friction-cone lab (Moreau-Jean + ADMM solver).
#export_name("push_cube_simulate")
pub fn push_cube_simulate(
  mu : Double,
  push_force : Double,
  steps : Int32,
) -> String {
  try {
    let base_m = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
    let clamped_mu = mu.max(0.05).min(1.5)
    let m = override_model_friction(base_m, clamped_mu)
    let d = m.data()
    let n_steps = steps.max(20).min(180)
    let dt = 0.005
    let mut q = m.neutral()
    q[0] = 1.35
    q[5] = 0.015
    let mut v = Array::make(m.nv, 0.0)
    let cfg = @contact.StepConfig::default(
      solver=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Admm,
        max_iters=350,
        tol=1.0e-6,
      ),
      margin=0.002,
      baumgarte=0.22,
      compliance=1.0e-5,
      gravity=m.gravity,
    )
    let mut prev_modes : Array[@contact.PairMode] = []
    let frames_sb = StringBuilder()
    let events_sb = StringBuilder()
    frames_sb.write_char('[')
    events_sb.write_char('[')
    let mut ev_count : Int32 = 0
    for step in 0..<n_steps {
      let tau = Array::make(m.nv, 0.0)
      tau[0] = 6.0 * (1.35 - q[0]) - 0.8 * v[0]
      tau[1] = -3.0 * q[1] - 0.3 * v[1]
      tau[2] = -0.2 * q[2] - 0.02 * v[2]
      let phase = if step < 25 {
        "Drop & Settle"
      } else if step < 45 {
        tau[3] = push_force * 0.25
        "Gentle Push (Sub-Cone)"
      } else if step < 80 {
        tau[3] = push_force
        "Hard Push (Friction Limit)"
      } else if step < 115 {
        "Glide & Decelerate"
      } else {
        tau[5] = 9.5
        "Lift-Off (BreakContact)"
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
      if step > 0 {
        frames_sb.write_char(',')
      }
      @algo.forward_kinematics(m, d, q)
      let g_json = serialize_geoms(m, d)
      let c_json = serialize_contacts(res.contacts, res.solution, dt)
      let (mode_lbl, active) = contact_summary(res.solution.modes)
      frames_sb.write_string(
        "{\"step\":\{step},\"time\":\{step.to_double() * dt},\"phase\":\"\{phase}\",\"mode\":\"\{mode_lbl}\",\"active_contacts\":\{active},\"cube_x\":\{0.42 + q[3]},\"cube_z\":\{0.05 + q[5]},\"kkt\":\{res.solution.kkt_residual},\"penetration\":\{res.max_penetration},\"geoms\":\{g_json},\"contacts\":\{c_json}}",
      )
      for ev in res.events {
        if ev_count > 0 {
          events_sb.write_char(',')
        }
        ev_count += 1
        events_sb.write_string(
          "{\"step\":\{ev.step},\"time\":\{ev.time},\"kind\":\"\{ev.kind.label()}\",\"from\":\"\{ev.from_mode.label()}\",\"to\":\"\{ev.to_mode.label()}\"}",
        )
      }
      q = res.q_next
      v = res.v_next
      prev_modes = res.pair_modes
    }
    frames_sb.write_char(']')
    events_sb.write_char(']')
    "{\"ok\":true,\"mu\":\{clamped_mu},\"push_force\":\{push_force},\"dt\":\{dt},\"frames\":\{frames_sb.to_string()},\"events\":\{events_sb.to_string()}}"
  } catch {
    e => "{\"ok\":false,\"error\":\"\{e}\"}"
  }
}

///|
/// Scene 3: Peg-in-Hole 4-wall slot multi-contact sidewall diagnosis & jamming lab.
#export_name("peg_in_hole_simulate")
pub fn peg_in_hole_simulate(
  lateral_offset : Double,
  lateral_force : Double,
  mu : Double,
  steps : Int32,
) -> String {
  try {
    let base_m = @parser.parse_mjcf(@fixtures.peg_in_hole_mjcf)
    let clamped_mu = mu.max(0.05).min(1.5)
    let m = override_model_friction(base_m, clamped_mu)
    let d = m.data()
    let n_steps = steps.max(20).min(120)
    let dt = 0.0015
    let mut q = [
      lateral_offset.max(-0.004).min(0.004),
      0.0,
      -0.08,
      0.0,
      0.0,
      0.0,
    ]
    let mut v = Array::make(m.nv, 0.0)
    let cfg = @contact.StepConfig::default(
      solver=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Admm,
        max_iters=350,
        tol=1.0e-6,
      ),
      margin=0.003,
      baumgarte=0.2,
      compliance=1.0e-5,
      gravity=m.gravity,
    )
    let mut prev_modes : Array[@contact.PairMode] = []
    let frames_sb = StringBuilder()
    let events_sb = StringBuilder()
    frames_sb.write_char('[')
    events_sb.write_char('[')
    let mut ev_count : Int32 = 0
    for step in 0..<n_steps {
      let tau = [
        lateral_force,
        0.0,
        -4.5,
        -35.0 * q[3] - 0.35 * v[3],
        -35.0 * q[4] - 0.35 * v[4],
        -8.0 * q[5] - 0.08 * v[5],
      ]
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
      if step > 0 {
        frames_sb.write_char(',')
      }
      @algo.forward_kinematics(m, d, q)
      let g_json = serialize_geoms(m, d)
      let c_json = serialize_contacts(res.contacts, res.solution, dt)
      let (mode_lbl, active) = contact_summary(res.solution.modes)
      frames_sb.write_string(
        "{\"step\":\{step},\"time\":\{step.to_double() * dt},\"mode\":\"\{mode_lbl}\",\"active_contacts\":\{active},\"peg_z\":\{0.22 + q[2]},\"peg_x\":\{q[0]},\"penetration\":\{res.max_penetration},\"kkt\":\{res.solution.kkt_residual},\"geoms\":\{g_json},\"contacts\":\{c_json}}",
      )
      for ev in res.events {
        if ev_count > 0 {
          events_sb.write_char(',')
        }
        ev_count += 1
        events_sb.write_string(
          "{\"step\":\{ev.step},\"time\":\{ev.time},\"kind\":\"\{ev.kind.label()}\",\"from\":\"\{ev.from_mode.label()}\",\"to\":\"\{ev.to_mode.label()}\"}",
        )
      }
      q = res.q_next
      v = res.v_next
      prev_modes = res.pair_modes
    }
    frames_sb.write_char(']')
    events_sb.write_char(']')
    "{\"ok\":true,\"mu\":\{clamped_mu},\"lateral_force\":\{lateral_force},\"dt\":\{dt},\"frames\":\{frames_sb.to_string()},\"events\":\{events_sb.to_string()}}"
  } catch {
    e => "{\"ok\":false,\"error\":\"\{e}\"}"
  }
}

///|
fn parse_custom_frames(
  raw_json : String,
  nq : Int32,
  nv : Int32,
) -> (Double, Array[@audit.RolloutFrame]) raise {
  let root = @json.parse(raw_json)
  guard root is Object(obj) else { fail("expected JSON object") }
  if obj.get("model") is Some(model) {
    guard model is String("push_cube") else {
      fail("this scene requires the push_cube model")
    }
  }
  let dt = match obj.get("dt") {
    Some(Number(x, ..)) => x
    None => 0.005
    _ => fail("expected numeric 'dt' in seconds")
  }
  guard obj.get("frames") is Some(Array(arr)) else {
    fail("expected 'frames' array")
  }
  let out : Array[@audit.RolloutFrame] = []
  for i in 0..<arr.length() {
    guard arr[i] is Object(fobj) else { fail("expected frame object") }
    fn read_vec(key : String, expected : Int32) -> Array[Double] raise {
      guard fobj.get(key) is Some(Array(xs)) && xs.length() == expected else {
        fail("field '\{key}' must be an array of length \{expected}")
      }
      let v : Array[Double] = []
      for x in xs {
        match x {
          Number(d, ..) => v.push(d)
          _ => fail("non-numeric entry in '\{key}'")
        }
      }
      v
    }
    let t = match fobj.get("time") {
      Some(Number(x, ..)) => x
      None if i == 0 => 0.0
      None => out[0].time + i.to_double() * dt
      _ => fail("frame \{i}: expected numeric 'time' in seconds")
    }
    out.push({
      time: t,
      q: read_vec("q", nq),
      v: read_vec("v", nv),
      tau: read_vec("tau", nv),
      expected_modes: [],
    })
  }
  (dt, out)
}

///|
/// Generate a sample uploadable JSON rollout (with subtle hallucination) for Scene 4.
#export_name("sample_rollout_json")
pub fn sample_rollout_json() -> String {
  try {
    let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
    let d = push.data()
    let dt = 0.005
    let step_cfg = @contact.StepConfig::default(
      solver=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Admm,
        max_iters=300,
        tol=1.0e-6,
      ),
      margin=0.002,
      baumgarte=0.2,
      compliance=1.0e-5,
      gravity=push.gravity,
    )
    let mut q = push.neutral()
    q[0] = 1.4
    let mut v = Array::make(push.nv, 0.0)
    let sb = StringBuilder()
    sb.write_string("{\"model\":\"push_cube\",\"dt\":\{dt},\"frames\":[")
    for step in 0..<40 {
      let tau = Array::make(push.nv, 0.0)
      tau[0] = 6.0 * (1.4 - q[0]) - 0.8 * v[0]
      tau[1] = -3.0 * q[1] - 0.3 * v[1]
      tau[2] = -0.2 * q[2] - 0.02 * v[2]
      if step >= 10 && step < 26 {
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
        config=step_cfg,
      )
      let fq = q.copy()
      let fv = v.copy()
      if step >= 14 && step <= 24 {
        fq[5] -= 0.018
        fv[3] += 1.6
      }
      if step > 0 {
        sb.write_char(',')
      }
      sb.write_string(
        "{\"time\":\{step.to_double() * dt},\"q\":\{j_num_arr(fq)},\"v\":\{j_num_arr(fv)},\"tau\":\{j_num_arr(tau)}}",
      )
      q = res.q_next
      v = res.v_next
    }
    sb.write_string("]}")
    sb.to_string()
  } catch {
    e => "{\"ok\":false,\"error\":\"\{e}\"}"
  }
}

///|
/// Scene 4: World-Model Rollout Physics & Contact-Mode Consistency Auditor.
/// Supports built-in clean-vs-corrupted Push-Cube replay OR custom user-uploaded JSON!
#export_name("world_model_audit")
pub fn world_model_audit(
  corrupt_pen : Double,
  corrupt_slip : Double,
  custom_json : String,
) -> String {
  try {
    let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
    let d = push.data()
    let step_cfg = @contact.StepConfig::default(
      solver=@contact.SolverConfig::default(
        solver=@contact.SolverMethod::Admm,
        max_iters=350,
        tol=1.0e-6,
      ),
      margin=0.002,
      baumgarte=0.2,
      compliance=1.0e-5,
      gravity=push.gravity,
    )
    let mut dt = 0.005
    let ref_frames : Array[@audit.RolloutFrame] = []
    let pred_frames : Array[@audit.RolloutFrame] = []
    if custom_json.trim() != "" {
      let (parsed_dt, custom_list) = parse_custom_frames(
        custom_json,
        push.nq,
        push.nv,
      )
      dt = parsed_dt
      for f in custom_list {
        pred_frames.push(f)
        ref_frames.push(f)
      }
    } else {
      let mut q = push.neutral()
      q[0] = 1.4
      let mut v = Array::make(push.nv, 0.0)
      let mut prev_modes : Array[@contact.PairMode] = []
      for step in 0..<45 {
        let tau = Array::make(push.nv, 0.0)
        tau[0] = 6.0 * (1.4 - q[0]) - 0.8 * v[0]
        tau[1] = -3.0 * q[1] - 0.3 * v[1]
        tau[2] = -0.2 * q[2] - 0.02 * v[2]
        if step >= 10 && step < 28 {
          tau[3] = 7.5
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
        ref_frames.push({
          time: step.to_double() * dt,
          q: q.copy(),
          v: v.copy(),
          tau,
          expected_modes: res.pair_modes,
        })
        let pq = q.copy()
        let pv = v.copy()
        let mut p_exp = res.pair_modes
        if step >= 15 && step <= 26 {
          pq[5] -= corrupt_pen
          pv[3] += corrupt_slip
          if corrupt_pen > 0.005 || corrupt_slip > 0.4 {
            p_exp = [
              { geom_a: 0, geom_b: 4, mode: @contact.ContactMode::Separate, },
            ]
          }
        }
        pred_frames.push({
          time: step.to_double() * dt,
          q: pq,
          v: pv,
          tau,
          expected_modes: p_exp,
        })
        q = res.q_next
        v = res.v_next
        prev_modes = res.pair_modes
      }
    }
    let report = @audit.audit_rollout(
      push,
      pred_frames,
      dt,
      config=@audit.AuditConfig::default(step_config=step_cfg),
    )
    let vis_sb = StringBuilder()
    vis_sb.write_char('[')
    for i in 0..<pred_frames.length() {
      if i > 0 {
        vis_sb.write_char(',')
      }
      @algo.forward_kinematics(push, d, ref_frames[i].q)
      let ref_geoms = serialize_geoms(push, d)
      @algo.forward_kinematics(push, d, pred_frames[i].q)
      let pred_geoms = serialize_geoms(push, d)
      vis_sb.write_string(
        "{\"ref_geoms\":\{ref_geoms},\"pred_geoms\":\{pred_geoms}}",
      )
    }
    vis_sb.write_char(']')
    "{\"ok\":true,\"report\":\{report.to_json()},\"visuals\":\{vis_sb.to_string()}}"
  } catch {
    e => "{\"ok\":false,\"error\":\{Json::string(e.to_string()).stringify()}}"
  }
}
