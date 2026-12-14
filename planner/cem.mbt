///|
pub(all) struct CemConfig {
  horizon : Int32
  substeps : Int32
  action_dim : Int32
  num_samples : Int32
  num_elites : Int32
  iterations : Int32
  dt : Double
  action_low : Array[Double]
  action_high : Array[Double]
  init_std : Double
  min_std : Double
  alpha : Double
  seed : Int64
  step_config : @contact.StepConfig
}

///|
pub fn CemConfig::default(
  horizon~ : Int32 = 12,
  substeps~ : Int32 = 1,
  action_dim~ : Int32 = 3,
  num_samples~ : Int32 = 24,
  num_elites~ : Int32 = 6,
  iterations~ : Int32 = 5,
  dt~ : Double = 0.005,
  action_low~ : Array[Double] = [-10.0, -10.0, -10.0],
  action_high~ : Array[Double] = [10.0, 10.0, 10.0],
  init_std~ : Double = 3.0,
  min_std~ : Double = 0.05,
  alpha~ : Double = 0.7,
  seed~ : Int64 = 42L,
  step_config~ : @contact.StepConfig = @contact.StepConfig::default(),
) -> CemConfig {
  {
    horizon,
    substeps,
    action_dim,
    num_samples,
    num_elites,
    iterations,
    dt,
    action_low,
    action_high,
    init_std,
    min_std,
    alpha,
    seed,
    step_config,
  }
}

///|
pub struct CemResult {
  best_actions : Array[Array[Double]]
  best_cost : Double
  initial_cost : Double
  final_q : Array[Double]
  final_v : Array[Double]
  events : Array[@contact.ContactModeEvent]
  cost_history : Array[Double]
}

///|
priv struct DetRng {
  mut state : Int64
}

///|
fn DetRng::new(seed : Int64) -> DetRng {
  let s = if seed <= 0L { 1234567L } else { seed % 4294967296L }
  { state: s, }
}

///|
fn DetRng::uniform(self : DetRng) -> Double {
  // Overflow-free 32-bit LCG inside signed 64-bit integer arithmetic.
  self.state = (self.state * 1664525L + 1013904223L) % 4294967296L
  (self.state.to_double() + 0.5) / 4294967296.0
}

///|
fn DetRng::normal(self : DetRng) -> Double {
  // Irwin-Hall(12) centered Gaussian approximation: exact mean 0, variance 1, deterministic.
  let mut s = -6.0
  for _ in 0..<12 {
    s += self.uniform()
  }
  s
}

///|
fn clamp_val(x : Double, lo : Double, hi : Double) -> Double {
  if x < lo {
    lo
  } else if x > hi {
    hi
  } else {
    x
  }
}

///|
fn evaluate_sequence(
  m : @model.Model,
  d : @model.Data,
  q0 : Array[Double],
  v0 : Array[Double],
  actions : Array[Array[Double]],
  config : CemConfig,
  action_to_tau : (Array[Double], Array[Double], Array[Double]) -> Array[Double],
  step_cost : (
    Int32,
    Array[Double],
    Array[Double],
    Array[Double],
    @contact.StepResult,
  ) -> Double,
  terminal_cost : (Array[Double], Array[Double]) -> Double,
) -> (Double, Array[Double], Array[Double], Array[@contact.ContactModeEvent]) raise {
  let mut q = q0.copy()
  let mut v = v0.copy()
  let mut prev_modes : Array[@contact.PairMode] = []
  let all_events : Array[@contact.ContactModeEvent] = []
  let mut total = 0.0
  let sub = if config.substeps > 0 { config.substeps } else { 1 }
  let mut sim_step : Int32 = 0
  for h in 0..<actions.length() {
    let act = actions[h]
    for _ in 0..<sub {
      let tau = action_to_tau(q, v, act)
      let res = @contact.step_moreau_jean(
        m,
        d,
        q,
        v,
        tau,
        config.dt,
        step=sim_step,
        time=sim_step.to_double() * config.dt,
        prev_modes~,
        config=config.step_config,
      )
      total += step_cost(sim_step, q, v, act, res)
      for ev in res.events {
        all_events.push(ev)
      }
      q = res.q_next
      v = res.v_next
      prev_modes = res.pair_modes
      sim_step += 1
    }
  }
  total += terminal_cost(q, v)
  (total, q, v, all_events)
}

///|
/// Deterministic Cross-Entropy Method (CEM) receding-horizon trajectory planner
/// over Moreau-Jean multi-contact rigid-body rollouts.
pub fn plan_cem(
  m : @model.Model,
  q0 : Array[Double],
  v0 : Array[Double],
  config : CemConfig,
  action_to_tau : (Array[Double], Array[Double], Array[Double]) -> Array[Double],
  step_cost : (
    Int32,
    Array[Double],
    Array[Double],
    Array[Double],
    @contact.StepResult,
  ) -> Double,
  terminal_cost : (Array[Double], Array[Double]) -> Double,
) -> CemResult raise {
  guard config.horizon > 0 &&
    config.action_dim > 0 &&
    config.num_samples >= config.num_elites &&
    config.num_elites > 0 &&
    config.iterations > 0 else {
    fail("invalid CEM configuration")
  }
  guard config.action_low.length() == config.action_dim &&
    config.action_high.length() == config.action_dim else {
    fail("action bounds dimension mismatch")
  }
  let d = m.data()
  let h = config.horizon
  let adim = config.action_dim
  let zero_actions = Array::makei(h, fn(_) { Array::make(adim, 0.0) })
  let (initial_cost, init_q, init_v, init_ev) = evaluate_sequence(
    m, d, q0, v0, zero_actions, config, action_to_tau, step_cost, terminal_cost,
  )

  let mean = Array::makei(h, fn(_) { Array::make(adim, 0.0) })
  let std = Array::makei(h, fn(_) { Array::make(adim, config.init_std) })
  let rng = DetRng::new(config.seed)

  let mut best_actions = zero_actions
  let mut best_cost = initial_cost
  let mut best_q = init_q
  let mut best_v = init_v
  let mut best_events = init_ev
  let cost_history : Array[Double] = []

  for _iter in 0..<config.iterations {
    let candidates : Array[(Double, Array[Array[Double]])] = []
    for s in 0..<config.num_samples {
      // Sample candidate action sequence (always include current mean as sample 0).
      let seq = Array::makei(h, fn(t) {
        Array::makei(adim, fn(j) {
          let raw = if s == 0 {
            mean[t][j]
          } else {
            mean[t][j] + std[t][j] * rng.normal()
          }
          clamp_val(raw, config.action_low[j], config.action_high[j])
        })
      })
      let (cost, fq, fv, fev) = evaluate_sequence(
        m, d, q0, v0, seq, config, action_to_tau, step_cost, terminal_cost,
      )
      candidates.push((cost, seq))
      if cost < best_cost {
        best_cost = cost
        best_actions = seq
        best_q = fq
        best_v = fv
        best_events = fev
      }
    }
    // Sort ascending by cost (insertion sort keeps exact deterministic tie-breaking).
    for i in 1..<candidates.length() {
      let cur = candidates[i]
      let mut j = i
      while j > 0 && candidates[j - 1].0 > cur.0 {
        candidates[j] = candidates[j - 1]
        j -= 1
      }
      candidates[j] = cur
    }
    // Refit Gaussian distribution to top `num_elites` action sequences.
    let k_el = config.num_elites
    let inv_k = 1.0 / k_el.to_double()
    for t in 0..<h {
      for a in 0..<adim {
        let mut mu_e = 0.0
        for e in 0..<k_el {
          mu_e += candidates[e].1[t][a]
        }
        mu_e *= inv_k
        let mut var_e = 0.0
        for e in 0..<k_el {
          let diff = candidates[e].1[t][a] - mu_e
          var_e += diff * diff
        }
        let sd_e = (var_e * inv_k).sqrt().max(config.min_std)
        mean[t][a] = config.alpha * mu_e + (1.0 - config.alpha) * mean[t][a]
        std[t][a] = (config.alpha * sd_e + (1.0 - config.alpha) * std[t][a]).max(
          config.min_std,
        )
      }
    }
    cost_history.push(best_cost)
  }

  {
    best_actions,
    best_cost,
    initial_cost,
    final_q: best_q,
    final_v: best_v,
    events: best_events,
    cost_history,
  }
}
