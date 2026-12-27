///|
pub(all) struct RolloutFrame {
  time : Double
  q : Array[Double]
  v : Array[Double]
  tau : Array[Double]
  expected_modes : Array[@contact.PairMode]
}

///|
pub(all) struct AuditConfig {
  step_config : @contact.StepConfig
  penetration_tol : Double
  dynamics_residual_tol : Double
  cone_violation_tol : Double
  kinematic_tol : Double
}

///|
pub fn AuditConfig::default(
  step_config~ : @contact.StepConfig = @contact.StepConfig::default(),
  penetration_tol~ : Double = 0.005,
  dynamics_residual_tol~ : Double = 0.5,
  cone_violation_tol~ : Double = 0.05,
  kinematic_tol~ : Double = 0.01,
) -> AuditConfig {
  {
    step_config,
    penetration_tol,
    dynamics_residual_tol,
    cone_violation_tol,
    kinematic_tol,
  }
}

///|
pub struct FrameAudit {
  step : Int32
  time : Double
  contact_count : Int32
  penetration_depth : Double
  kinematic_error : Double
  dynamics_residual : Double
  friction_violation : Double
  tensile_violation : Double
  phantom_force : Double
  physics_passed : Bool
  mode_matches : Bool
  phys_modes : Array[@contact.PairMode]
  events : Array[@contact.ContactModeEvent]
}

///|
pub struct AuditReport {
  frame_count : Int32
  dt : Double
  frames : Array[FrameAudit]
  max_penetration : Double
  cumulative_penetration : Double
  max_kinematic_error : Double
  max_dynamics_residual : Double
  mean_dynamics_residual : Double
  max_friction_violation : Double
  max_tensile_violation : Double
  max_phantom_force : Double
  mode_checked_frames : Int32
  mode_accuracy : Double
  mode_edit_distance : Int32
  event_count : Int32
  physics_score : Double
  passed : Bool
}

///|
fn vec_l2(a : Array[Double]) -> Double {
  let mut s = 0.0
  for x in a {
    s += x * x
  }
  s.sqrt()
}

///|
fn pair_mode_lookup(
  pairs : Array[@contact.PairMode],
  ga : Int32,
  gb : Int32,
) -> @contact.ContactMode {
  for p in pairs {
    if p.geom_a == ga && p.geom_b == gb {
      return p.mode
    }
  }
  @contact.ContactMode::Separate
}

///|
fn pair_modes_equal(
  a : Array[@contact.PairMode],
  b : Array[@contact.PairMode],
) -> Bool {
  for p in a {
    if pair_mode_lookup(b, p.geom_a, p.geom_b).label() != p.mode.label() {
      return false
    }
  }
  for p in b {
    if pair_mode_lookup(a, p.geom_a, p.geom_b).label() != p.mode.label() {
      return false
    }
  }
  true
}

///|
/// Exact Levenshtein edit distance between two sequences of contact-mode event labels.
pub fn levenshtein_distance(a : Array[String], b : Array[String]) -> Int32 {
  let m = a.length()
  let n = b.length()
  if m == 0 {
    return n
  }
  if n == 0 {
    return m
  }
  let mut prev = Array::makei(n + 1, fn(j) { j })
  let mut curr = Array::make(n + 1, 0)
  for i in 1..<=m {
    curr[0] = i
    for j in 1..<=n {
      let cost = if a[i - 1] == b[j - 1] { 0 } else { 1 }
      let del = prev[j] + 1
      let ins = curr[j - 1] + 1
      let sub = prev[j - 1] + cost
      let mut best = if del < ins { del } else { ins }
      if sub < best {
        best = sub
      }
      curr[j] = best
    }
    let tmp = prev
    prev = curr
    curr = tmp
  }
  prev[n]
}

///|
fn mode_event_tokens(
  events : Array[@contact.ContactModeEvent],
) -> Array[String] {
  events.map(fn(e) {
    e.geom_a.to_string() + "-" + e.geom_b.to_string() + ":" + e.kind.label()
  })
}

///|
/// Audit a trajectory of world-model or policy rollout frames against rigid-body
/// Newton-Euler dynamics, non-penetration geometry, 3D Coulomb friction cones,
/// and contact-mode transition consistency. At least two finite states are
/// required. Timestamps may start at any time but must be spaced by dt.
pub fn audit_rollout(
  m : @model.Model,
  frames : Array[RolloutFrame],
  dt : Double,
  config~ : AuditConfig = AuditConfig::default(),
) -> AuditReport raise {
  guard dt > 0 && dt.is_finite() else { fail("invalid audit timestep") }
  let n = frames.length()
  guard n >= 2 else { fail("audit requires at least two frames") }
  // Check the whole input first: the residual at step i reads state i + 1.
  for i in 0..<n {
    let f = frames[i]
    guard f.q.length() == m.nq && f.v.length() == m.nv && f.tau.length() == m.nv else {
      fail("frame \{i}: state dimensions mismatch model")
    }
    guard f.time.is_finite() &&
      f.q.all(Double::is_finite) &&
      f.v.all(Double::is_finite) &&
      f.tau.all(Double::is_finite) else {
      fail("frame \{i}: time and state values must be finite")
    }
    if i > 0 {
      let prev = frames[i - 1].time
      let elapsed = f.time - prev
      // Allow floating-point rounding when subtracting absolute timestamps.
      let tol = (dt * 1.0e-6).max(f.time.abs().max(prev.abs()) * 4.0e-16)
      guard elapsed > 0.0 && (elapsed - dt).abs() <= tol else {
        fail("frame \{i}: timestamps must increase by dt")
      }
    }
  }
  let d = m.data()
  let audits : Array[FrameAudit] = []
  let mut prev_phys_modes : Array[@contact.PairMode] = []
  let mut prev_exp_modes : Array[@contact.PairMode] = []
  let phys_events_all : Array[@contact.ContactModeEvent] = []
  let exp_events_all : Array[@contact.ContactModeEvent] = []

  let mut max_pen = 0.0
  let mut cum_pen = 0.0
  let mut max_kin = 0.0
  let mut max_dyn = 0.0
  let mut sum_dyn = 0.0
  let mut max_fric = 0.0
  let mut max_tens = 0.0
  let mut max_phantom = 0.0
  let mut mode_checked : Int32 = 0
  let mut mode_matched : Int32 = 0

  for i in 0..<n {
    let f = frames[i]
    @algo.forward_kinematics(m, d, f.q, v=f.v)
    let contacts = @contact.detect_contacts(
      m,
      d,
      margin=config.step_config.margin,
    )
    let mut pen = 0.0
    for c in contacts {
      if c.signed_distance < 0.0 {
        pen = pen.max(-c.signed_distance)
      }
    }
    let prob = @contact.build_contact_problem(
      m,
      d,
      f.q,
      f.v,
      f.tau,
      dt,
      contacts,
      baumgarte=config.step_config.baumgarte,
      compliance=config.step_config.compliance,
      g=config.step_config.gravity,
    )
    let sol = @contact.solve_contacts(prob, config=config.step_config.solver)
    let phys_modes = @contact.summarize_pair_modes(contacts, sol.modes)
    let events = @contact.diff_pair_modes(
      i,
      f.time,
      prev_phys_modes,
      phys_modes,
    )
    for ev in events {
      phys_events_all.push(ev)
    }

    let mut kin_err = 0.0
    let mut dyn_res = 0.0
    let mut fric_viol = 0.0
    let mut tens_viol = 0.0
    let mut phantom = 0.0

    if i + 1 < n {
      let fnx = frames[i + 1]
      // 1. Kinematic integration consistency: q_{t+1} vs integrate(q_t, v_{t+1} * dt).
      let q_int = m.integrate(f.q, fnx.v.map(fn(x) { x * dt }))
      kin_err = vec_l2(m.difference(q_int, fnx.q))

      // 2. Physically valid post-contact velocity v_phys.
      let v_phys = if contacts.length() == 0 {
        prob.v_free_gen.copy()
      } else {
        let jtl = prob.jc.transpose().apply(sol.impulse_vec)
        let dv = prob.minv.apply(jtl)
        Array::makei(m.nv, fn(k) { prob.v_free_gen[k] + dv[k] })
      }
      let mass = @algo.crba(m, d, f.q)
      let dv_err = Array::makei(m.nv, fn(k) { fnx.v[k] - v_phys[k] })
      let impulse_err = mass.apply(dv_err)
      dyn_res = vec_l2(impulse_err) / dt
      sum_dyn += dyn_res

      // 3. Inverse contact impulse cone feasibility check:
      //    implied impulse = lam_phys + G^(-1) J_c (v_{t+1} - v_phys)
      //    equals lam_phys identically on physically consistent rollouts
      //    (even for statically indeterminate patches) and isolates hallucinated impulses.
      if contacts.length() == 0 {
        phantom = dyn_res
      } else {
        let rhs_c = prob.jc.apply(dv_err)
        let chol = prob.delassus.cholesky()
        let dlam = chol.solve_factor(rhs_c)
        for ci in 0..<contacts.length() {
          let base = 3 * ci
          let lt0 = sol.impulse_vec[base] + dlam[base]
          let lt1 = sol.impulse_vec[base + 1] + dlam[base + 1]
          let ln = sol.impulse_vec[base + 2] + dlam[base + 2]
          let mu = contacts[ci].mu
          if ln < 0.0 {
            tens_viol = tens_viol.max(-ln / dt)
          }
          let t_norm = (lt0 * lt0 + lt1 * lt1).sqrt()
          let limit = mu * ln.max(0.0)
          if t_norm > limit {
            fric_viol = fric_viol.max((t_norm - limit) / dt)
          }
        }
      }
    }

    let mode_matches = if f.expected_modes.length() > 0 {
      mode_checked += 1
      let ok = pair_modes_equal(phys_modes, f.expected_modes)
      if ok {
        mode_matched += 1
      }
      let exp_ev = @contact.diff_pair_modes(
        i,
        f.time,
        prev_exp_modes,
        f.expected_modes,
      )
      for ev in exp_ev {
        exp_events_all.push(ev)
      }
      prev_exp_modes = f.expected_modes
      ok
    } else {
      true
    }

    max_pen = max_pen.max(pen)
    cum_pen += pen * dt
    max_kin = max_kin.max(kin_err)
    max_dyn = max_dyn.max(dyn_res)
    max_fric = max_fric.max(fric_viol)
    max_tens = max_tens.max(tens_viol)
    max_phantom = max_phantom.max(phantom)
    prev_phys_modes = phys_modes

    guard pen.is_finite() &&
      kin_err.is_finite() &&
      dyn_res.is_finite() &&
      fric_viol.is_finite() &&
      tens_viol.is_finite() &&
      cum_pen.is_finite() &&
      sum_dyn.is_finite() else {
      fail("frame \{i}: non-finite physics residual")
    }
    let physics_passed = pen <= config.penetration_tol &&
      kin_err <= config.kinematic_tol &&
      dyn_res <= config.dynamics_residual_tol &&
      fric_viol <= config.cone_violation_tol &&
      tens_viol <= config.cone_violation_tol
    audits.push({
      step: i,
      time: f.time,
      contact_count: contacts.length(),
      penetration_depth: pen,
      kinematic_error: kin_err,
      dynamics_residual: dyn_res,
      friction_violation: fric_viol,
      tensile_violation: tens_viol,
      phantom_force: phantom,
      physics_passed,
      mode_matches,
      phys_modes,
      events,
    })
  }

  let mean_dyn = sum_dyn / (n - 1).to_double()
  let mode_accuracy = if mode_checked > 0 {
    mode_matched.to_double() / mode_checked.to_double()
  } else {
    1.0
  }
  let mode_edit_distance = if mode_checked > 0 {
    levenshtein_distance(
      mode_event_tokens(phys_events_all),
      mode_event_tokens(exp_events_all),
    )
  } else {
    0
  }

  // Smooth interpretable 0-100 physics fidelity score.
  let p_pen = (max_pen / config.penetration_tol.max(1.0e-6) * 25.0).min(35.0)
  let p_dyn = (mean_dyn / config.dynamics_residual_tol.max(1.0e-6) * 20.0).min(
    35.0,
  )
  let p_cone = (max_fric.max(max_tens) /
  config.cone_violation_tol.max(1.0e-6) *
  15.0).min(20.0)
  let p_kin = (max_kin / config.kinematic_tol.max(1.0e-6) * 10.0).min(15.0)
  let p_mode = (1.0 - mode_accuracy) * 25.0
  let raw_score = 100.0 - p_pen - p_dyn - p_cone - p_kin - p_mode
  let physics_score = if raw_score < 0.0 { 0.0 } else { raw_score }

  let passed = audits.all(fn(fr) { fr.physics_passed }) &&
    (mode_checked == 0 || mode_accuracy >= 0.9)

  {
    frame_count: n,
    dt,
    frames: audits,
    max_penetration: max_pen,
    cumulative_penetration: cum_pen,
    max_kinematic_error: max_kin,
    max_dynamics_residual: max_dyn,
    mean_dynamics_residual: mean_dyn,
    max_friction_violation: max_fric,
    max_tensile_violation: max_tens,
    max_phantom_force: max_phantom,
    mode_checked_frames: mode_checked,
    mode_accuracy,
    mode_edit_distance,
    event_count: phys_events_all.length(),
    physics_score,
    passed,
  }
}

///|
/// Serialize an AuditReport to JSON for CLI tooling and browser visualization.
pub fn AuditReport::to_json(self : AuditReport) -> String {
  let sb = StringBuilder()
  sb.write_string("{")
  sb.write_string("\"frame_count\":" + self.frame_count.to_string() + ",")
  sb.write_string("\"dt\":" + self.dt.to_string() + ",")
  sb.write_string(
    "\"max_penetration\":" + self.max_penetration.to_string() + ",",
  )
  sb.write_string(
    "\"cumulative_penetration\":" +
    self.cumulative_penetration.to_string() +
    ",",
  )
  sb.write_string(
    "\"max_kinematic_error\":" + self.max_kinematic_error.to_string() + ",",
  )
  sb.write_string(
    "\"max_dynamics_residual\":" + self.max_dynamics_residual.to_string() + ",",
  )
  sb.write_string(
    "\"mean_dynamics_residual\":" +
    self.mean_dynamics_residual.to_string() +
    ",",
  )
  sb.write_string(
    "\"max_friction_violation\":" +
    self.max_friction_violation.to_string() +
    ",",
  )
  sb.write_string(
    "\"max_tensile_violation\":" + self.max_tensile_violation.to_string() + ",",
  )
  sb.write_string(
    "\"max_phantom_force\":" + self.max_phantom_force.to_string() + ",",
  )
  sb.write_string("\"mode_checked_frames\":\{self.mode_checked_frames},")
  sb.write_string("\"mode_accuracy\":" + self.mode_accuracy.to_string() + ",")
  sb.write_string(
    "\"mode_edit_distance\":" + self.mode_edit_distance.to_string() + ",",
  )
  sb.write_string("\"event_count\":" + self.event_count.to_string() + ",")
  sb.write_string("\"physics_score\":" + self.physics_score.to_string() + ",")
  sb.write_string(
    "\"passed\":" + (if self.passed { "true" } else { "false" }) + ",",
  )
  sb.write_string("\"frames\":[")
  for i in 0..<self.frames.length() {
    if i > 0 {
      sb.write_char(',')
    }
    let fr = self.frames[i]
    sb.write_string("{")
    sb.write_string("\"step\":" + fr.step.to_string() + ",")
    sb.write_string("\"time\":" + fr.time.to_string() + ",")
    sb.write_string("\"contacts\":" + fr.contact_count.to_string() + ",")
    sb.write_string("\"penetration\":" + fr.penetration_depth.to_string() + ",")
    sb.write_string(
      "\"kinematic_error\":" + fr.kinematic_error.to_string() + ",",
    )
    sb.write_string(
      "\"dynamics_residual\":" + fr.dynamics_residual.to_string() + ",",
    )
    sb.write_string(
      "\"friction_violation\":" + fr.friction_violation.to_string() + ",",
    )
    sb.write_string(
      "\"tensile_violation\":" + fr.tensile_violation.to_string() + ",",
    )
    sb.write_string("\"phantom_force\":" + fr.phantom_force.to_string() + ",")
    sb.write_string("\"physics_passed\":\{fr.physics_passed},")
    sb.write_string("\"mode_matches\":\{fr.mode_matches}")
    sb.write_string("}")
  }
  sb.write_string("]}")
  sb.to_string()
}

///|
/// Export per-frame audit metrics as CSV.
pub fn AuditReport::to_csv(self : AuditReport) -> String {
  let sb = StringBuilder()
  sb.write_string(
    "step,time,contacts,penetration,kinematic_error,dynamics_residual,friction_violation,tensile_violation,phantom_force,mode_matches\n",
  )
  for fr in self.frames {
    sb.write_string(fr.step.to_string() + ",")
    sb.write_string(fr.time.to_string() + ",")
    sb.write_string(fr.contact_count.to_string() + ",")
    sb.write_string(fr.penetration_depth.to_string() + ",")
    sb.write_string(fr.kinematic_error.to_string() + ",")
    sb.write_string(fr.dynamics_residual.to_string() + ",")
    sb.write_string(fr.friction_violation.to_string() + ",")
    sb.write_string(fr.tensile_violation.to_string() + ",")
    sb.write_string(fr.phantom_force.to_string() + ",")
    sb.write_string(if fr.mode_matches { "true\n" } else { "false\n" })
  }
  sb.to_string()
}
