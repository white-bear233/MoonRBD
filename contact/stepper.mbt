///|
pub(all) enum ContactModeEventKind {
  MakeContact
  BreakContact
  StickToSlip
  SlipToStick
}

///|
pub fn ContactModeEventKind::label(self : ContactModeEventKind) -> String {
  match self {
    MakeContact => "MakeContact"
    BreakContact => "BreakContact"
    StickToSlip => "StickToSlip"
    SlipToStick => "SlipToStick"
  }
}

///|
pub(all) struct PairMode {
  geom_a : Int32
  geom_b : Int32
  mode : ContactMode
}

///|
pub(all) struct ContactModeEvent {
  step : Int32
  time : Double
  geom_a : Int32
  geom_b : Int32
  kind : ContactModeEventKind
  from_mode : ContactMode
  to_mode : ContactMode
}

///|
pub(all) struct StepConfig {
  solver : SolverConfig
  margin : Double
  baumgarte : Double
  compliance : Double
  gravity : @math.Vec3
  clamp_limits : Bool
}

///|
pub fn StepConfig::default(
  solver~ : SolverConfig = SolverConfig::default(solver=Admm),
  margin~ : Double = 0.002,
  baumgarte~ : Double = 0.2,
  compliance~ : Double = 1.0e-6,
  gravity~ : @math.Vec3 = @algo.gravity(),
  clamp_limits~ : Bool = true,
) -> StepConfig {
  { solver, margin, baumgarte, compliance, gravity, clamp_limits, }
}

///|
pub struct StepResult {
  q_next : Array[Double]
  v_next : Array[Double]
  contacts : Array[ContactPoint]
  solution : MultiContactSolution
  pair_modes : Array[PairMode]
  events : Array[ContactModeEvent]
  max_penetration : Double
}

///|
fn mode_rank(m : ContactMode) -> Int32 {
  match m {
    Separate => 0
    Stick => 1
    Slip => 2
  }
}

///|
fn find_pair_mode(
  pairs : Array[PairMode],
  ga : Int32,
  gb : Int32,
) -> ContactMode {
  for p in pairs {
    if p.geom_a == ga && p.geom_b == gb {
      return p.mode
    }
  }
  ContactMode::Separate
}

///|
/// Aggregate per-contact-point modes into canonical (geom_a, geom_b) pair modes.
/// Priority within an active contact patch: Slip > Stick > Separate.
pub fn summarize_pair_modes(
  contacts : Array[ContactPoint],
  modes : Array[ContactMode],
) -> Array[PairMode] {
  let out : Array[PairMode] = []
  let n = contacts.length().min(modes.length())
  for i in 0..<n {
    let c = contacts[i]
    let m = modes[i]
    let (ga, gb) = if c.geom_a <= c.geom_b {
      (c.geom_a, c.geom_b)
    } else {
      (c.geom_b, c.geom_a)
    }
    let mut found = false
    for j in 0..<out.length() {
      if out[j].geom_a == ga && out[j].geom_b == gb {
        if mode_rank(m) > mode_rank(out[j].mode) {
          out[j] = { geom_a: ga, geom_b: gb, mode: m, }
        }
        found = true
        break
      }
    }
    if !found {
      out.push({ geom_a: ga, geom_b: gb, mode: m, })
    }
  }
  out
}

///|
/// Compute contact-mode transition events between two consecutive frames.
pub fn diff_pair_modes(
  step : Int32,
  time : Double,
  prev : Array[PairMode],
  curr : Array[PairMode],
) -> Array[ContactModeEvent] {
  let seen : Array[(Int32, Int32)] = []
  fn add_pair(ga : Int32, gb : Int32) -> Unit {
    for p in seen {
      if p.0 == ga && p.1 == gb {
        return
      }
    }
    seen.push((ga, gb))
  }
  for p in prev {
    add_pair(p.geom_a, p.geom_b)
  }
  for p in curr {
    add_pair(p.geom_a, p.geom_b)
  }
  let events : Array[ContactModeEvent] = []
  for pair in seen {
    let (ga, gb) = pair
    let old_m = find_pair_mode(prev, ga, gb)
    let new_m = find_pair_mode(curr, ga, gb)
    if mode_rank(old_m) != mode_rank(new_m) {
      let kind : ContactModeEventKind = match (old_m, new_m) {
        (Separate, Stick) | (Separate, Slip) => MakeContact
        (Stick, Separate) | (Slip, Separate) => BreakContact
        (Stick, Slip) => StickToSlip
        (Slip, Stick) => SlipToStick
        _ => MakeContact
      }
      events.push({
        step,
        time,
        geom_a: ga,
        geom_b: gb,
        kind,
        from_mode: old_m,
        to_mode: new_m,
      })
    }
  }
  events
}

///|
/// Advance the articulated rigid-body system by one Moreau-Jean time-stepping step:
/// 1. Forward kinematics & narrow-phase contact detection
/// 2. Delassus operator G = J_c M^(-1) J_c^T + R and free velocity v_free
/// 3. Multi-contact 3D Signorini-Coulomb impulse solve (ADMM or PGS)
/// 4. Post-contact velocity update v^+ = v_free + M^(-1) J_c^T lambda
/// 5. Joint Lie-manifold configuration integration q^+ = integrate(q, v^+ * dt)
/// 6. Contact-mode aggregation and transition event emission
pub fn step_moreau_jean(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  tau : Array[Double],
  dt : Double,
  step~ : Int32 = 0,
  time~ : Double = 0.0,
  prev_modes~ : Array[PairMode] = [],
  config~ : StepConfig = StepConfig::default(),
) -> StepResult raise {
  guard dt > 0 && dt.is_finite() else { fail("invalid timestep") }
  @algo.forward_kinematics(m, d, q, v~)
  let contacts = detect_contacts(m, d, margin=config.margin)
  let prob = build_contact_problem(
    m,
    d,
    q,
    v,
    tau,
    dt,
    contacts,
    baumgarte=config.baumgarte,
    compliance=config.compliance,
    g=config.gravity,
  )
  let solution = solve_contacts(prob, config=config.solver)
  let v_next = if contacts.length() == 0 {
    prob.v_free_gen.copy()
  } else {
    let jtl = prob.jc.transpose().apply(solution.impulse_vec)
    let dv = prob.minv.apply(jtl)
    Array::makei(m.nv, fn(k) { prob.v_free_gen[k] + dv[k] })
  }
  let dq = Array::makei(m.nv, fn(k) { v_next[k] * dt })
  let q_next = m.integrate(q, dq)
  if config.clamp_limits {
    for i in 0..<m.joints.length() {
      let j = m.joints[i]
      if j.width == 1 {
        let lim = m.limits[i]
        let qi = q_next[j.iq]
        match lim.lower {
          Some(lo) if qi < lo => {
            q_next[j.iq] = lo
            if v_next[j.iv] < 0.0 {
              v_next[j.iv] = 0.0
            }
          }
          _ => ()
        }
        match lim.upper {
          Some(hi) if q_next[j.iq] > hi => {
            q_next[j.iq] = hi
            if v_next[j.iv] > 0.0 {
              v_next[j.iv] = 0.0
            }
          }
          _ => ()
        }
      }
    }
  }
  let mut max_penetration = 0.0
  for c in contacts {
    if c.signed_distance < 0.0 {
      max_penetration = max_penetration.max(-c.signed_distance)
    }
  }
  let pair_modes = summarize_pair_modes(contacts, solution.modes)
  let events = diff_pair_modes(step, time, prev_modes, pair_modes)
  { q_next, v_next, contacts, solution, pair_modes, events, max_penetration, }
}
