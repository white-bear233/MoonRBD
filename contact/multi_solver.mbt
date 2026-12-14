///|
pub(all) enum SolverMethod {
  Pgs
  Admm
}

///|
pub(all) struct SolverConfig {
  solver : SolverMethod
  max_iters : Int32
  tol : Double
  rho : Double
  omega : Double
  warm_start : Array[Double]
}

///|
pub fn SolverConfig::default(
  solver~ : SolverMethod = Admm,
  max_iters~ : Int32 = 800,
  tol~ : Double = 1.0e-8,
  rho~ : Double = 0.0,
  omega~ : Double = 1.0,
  warm_start~ : Array[Double] = [],
) -> SolverConfig {
  { solver, max_iters, tol, rho, omega, warm_start, }
}

///|
pub struct MultiContactSolution {
  impulses : Array[@math.Vec3]
  impulse_vec : Array[Double]
  velocities : Array[@math.Vec3]
  modes : Array[ContactMode]
  iterations : Int32
  primal_residual : Double
  dual_residual : Double
  kkt_residual : Double
  converged : Bool
}

///|
fn empty_solution() -> MultiContactSolution {
  {
    impulses: [],
    impulse_vec: [],
    velocities: [],
    modes: [],
    iterations: 0,
    primal_residual: 0.0,
    dual_residual: 0.0,
    kkt_residual: 0.0,
    converged: true,
  }
}

///|
/// Compute post-contact velocities, contact modes, and exact Signorini-Coulomb
/// De Saxce KKT complementarity residual for a candidate impulse vector `lam`.
pub fn evaluate_kkt(
  prob : ContactProblem,
  lam : Array[Double],
  mode_tol~ : Double = 1.0e-6,
) -> (Array[@math.Vec3], Array[ContactMode], Double) raise {
  let k = prob.contacts.length()
  let dim = 3 * k
  guard lam.length() == dim else { fail("impulse vector length mismatch") }
  if k == 0 {
    return ([], [], 0.0)
  }
  let gl = prob.delassus.apply(lam)
  let vels = Array::make(k, @math.zero())
  let modes = Array::make(k, ContactMode::Separate)
  let mut kkt = 0.0
  for i in 0..<k {
    let base = 3 * i
    let mu = prob.contacts[i].mu
    let li = @math.vec(lam[base], lam[base + 1], lam[base + 2])
    let ui = @math.vec(
      gl[base] + prob.v_free[base],
      gl[base + 1] + prob.v_free[base + 1],
      gl[base + 2] + prob.v_free[base + 2],
    )
    vels[i] = ui
    let slip = (ui.x * ui.x + ui.y * ui.y).sqrt()
    modes[i] = classify(li.z, slip, tolerance=mode_tol)
    // De Saxce corrected dual velocity s_i = (u_t1, u_t2, u_n + mu * ||u_t||).
    let dual = @math.vec(ui.x, ui.y, ui.z + mu * slip)
    let g_scale = (
        prob.delassus.at(base, base) +
        prob.delassus.at(base + 1, base + 1) +
        prob.delassus.at(base + 2, base + 2)
      ) /
      3.0
    let alpha = if g_scale > 1.0e-9 { 1.0 / g_scale } else { 1.0 }
    let proj = project_cone(li.minus(dual.scale(alpha)), mu)
    let nat = li.minus(proj).norm()
    let comp = li.dot(dual).abs()
    let pen = (-ui.z).max(0.0)
    kkt = kkt.max(nat).max(comp).max(pen)
  }
  (vels, modes, kkt)
}

///|
/// Exact 2x2 tangential trust-region solve:
///   minimize 0.5 * x^T A x + r^T x  subject to ||x||_2 <= radius
/// where A = [[a, b], [b, d]] is 2x2 SPD and radius >= 0.
fn solve_disk_qp2(
  a : Double,
  b : Double,
  d : Double,
  r0 : Double,
  r1 : Double,
  radius : Double,
) -> (Double, Double) {
  if radius <= 1.0e-15 {
    return (0.0, 0.0)
  }
  let det0 = a * d - b * b
  if det0 <= 1.0e-18 {
    // Degenerate fallback: project negative gradient onto disk.
    let rn = (r0 * r0 + r1 * r1).sqrt()
    if rn <= 1.0e-15 {
      return (0.0, 0.0)
    }
    return (-r0 / rn * radius, -r1 / rn * radius)
  }
  // Unconstrained sticking solution x = -A^(-1) r.
  let x0 = -(d * r0 - b * r1) / det0
  let x1 = -(-b * r0 + a * r1) / det0
  let n0 = (x0 * x0 + x1 * x1).sqrt()
  if n0 <= radius {
    return (x0, x1)
  }
  // Sliding: solve 1/||(A + gamma I)^(-1) r|| - 1/radius = 0 via monotone Newton.
  let mut gamma = 0.0
  let mut sx0 = x0
  let mut sx1 = x1
  for _ in 0..<24 {
    let ag = a + gamma
    let dg = d + gamma
    let det = ag * dg - b * b
    sx0 = -(dg * r0 - b * r1) / det
    sx1 = -(-b * r0 + ag * r1) / det
    let n = (sx0 * sx0 + sx1 * sx1).sqrt()
    if (n - radius).abs() <= 1.0e-13 * (1.0 + radius) {
      break
    }
    // y = (A + gamma I)^(-1) x
    let y0 = (dg * sx0 - b * sx1) / det
    let y1 = (-b * sx0 + ag * sx1) / det
    let xty = sx0 * y0 + sx1 * y1
    if xty <= 1.0e-30 {
      break
    }
    let step = n * n * (n - radius) / (radius * xty)
    let next_gamma = (gamma + step).max(0.0)
    if (next_gamma - gamma).abs() <= 1.0e-14 * (1.0 + gamma) {
      gamma = next_gamma
      break
    }
    gamma = next_gamma
  }
  // Enforce exact boundary norm to eliminate tiny floating-point overshoot.
  let nf = (sx0 * sx0 + sx1 * sx1).sqrt()
  if nf > radius {
    let s = radius / nf
    (sx0 * s, sx1 * s)
  } else {
    (sx0, sx1)
  }
}

///|
/// Multi-contact 3D Signorini-Coulomb solver using block 3x3 Projected Gauss-Seidel
/// with exact 2x2 tangential friction disk trust-region projection.
pub fn solve_pgs(
  prob : ContactProblem,
  config~ : SolverConfig = SolverConfig::default(solver=Pgs),
) -> MultiContactSolution raise {
  let k = prob.contacts.length()
  if k == 0 {
    return empty_solution()
  }
  let dim = 3 * k
  let g = prob.delassus
  let c = prob.v_free
  let omega = if config.omega > 0.0 && config.omega < 2.0 {
    config.omega
  } else {
    1.0
  }
  let lam = Array::make(dim, 0.0)
  if config.warm_start.length() == dim {
    for i in 0..<k {
      let base = 3 * i
      let p = project_cone(
        @math.vec(
          config.warm_start[base],
          config.warm_start[base + 1],
          config.warm_start[base + 2],
        ),
        prob.contacts[i].mu,
      )
      lam[base] = p.x
      lam[base + 1] = p.y
      lam[base + 2] = p.z
    }
  }
  let mut iters : Int32 = 0
  let mut max_delta = 0.0
  let mut converged = false
  let mut last_kkt = 1.0e9
  let mut last_vels : Array[@math.Vec3] = []
  let mut last_modes : Array[ContactMode] = []
  for iter in 1..<=config.max_iters {
    iters = iter
    max_delta = 0.0
    for i in 0..<k {
      let base = 3 * i
      let mu = prob.contacts[i].mu
      // Compute residual b_i = c_i + sum_{j != i} G_{ij} lam_j.
      let mut b0 = c[base]
      let mut b1 = c[base + 1]
      let mut b2 = c[base + 2]
      for col in 0..<dim {
        if col < base || col >= base + 3 {
          let lj = lam[col]
          if lj != 0.0 {
            b0 += g.at(base, col) * lj
            b1 += g.at(base + 1, col) * lj
            b2 += g.at(base + 2, col) * lj
          }
        }
      }
      let g00 = g.at(base, base)
      let g01 = g.at(base, base + 1)
      let g02 = g.at(base, base + 2)
      let g11 = g.at(base + 1, base + 1)
      let g12 = g.at(base + 1, base + 2)
      let g22 = g.at(base + 2, base + 2)

      let old0 = lam[base]
      let old1 = lam[base + 1]
      let old2 = lam[base + 2]

      // 1. Update normal impulse.
      let rn = b2 + g02 * old0 + g12 * old1
      let raw_n = if g22 > 1.0e-15 { (-rn / g22).max(0.0) } else { 0.0 }
      let new_n = ((1.0 - omega) * old2 + omega * raw_n).max(0.0)

      // 2. Update 2D tangential impulse within ||lam_t|| <= mu * new_n.
      let (new0, new1) = if new_n <= 0.0 || mu <= 0.0 {
        (0.0, 0.0)
      } else {
        let rt0 = b0 + g02 * new_n
        let rt1 = b1 + g12 * new_n
        let (tx0, tx1) = solve_disk_qp2(g00, g01, g11, rt0, rt1, mu * new_n)
        let rx0 = (1.0 - omega) * old0 + omega * tx0
        let rx1 = (1.0 - omega) * old1 + omega * tx1
        let rnrm = (rx0 * rx0 + rx1 * rx1).sqrt()
        let lim = mu * new_n
        if rnrm > lim && rnrm > 0.0 {
          (rx0 * (lim / rnrm), rx1 * (lim / rnrm))
        } else {
          (rx0, rx1)
        }
      }

      lam[base] = new0
      lam[base + 1] = new1
      lam[base + 2] = new_n
      let d0 = (new0 - old0).abs()
      let d1 = (new1 - old1).abs()
      let d2 = (new_n - old2).abs()
      max_delta = max_delta.max(d0).max(d1).max(d2)
    }
    if max_delta <= config.tol || iter % 10 == 0 || iter == config.max_iters {
      let (vels, modes, kkt) = evaluate_kkt(prob, lam)
      last_vels = vels
      last_modes = modes
      last_kkt = kkt
      if kkt <= config.tol {
        converged = true
        break
      }
    }
  }
  let impulses = Array::makei(k, fn(i) {
    @math.vec(lam[3 * i], lam[3 * i + 1], lam[3 * i + 2])
  })
  {
    impulses,
    impulse_vec: lam,
    velocities: last_vels,
    modes: last_modes,
    iterations: iters,
    primal_residual: max_delta,
    dual_residual: max_delta,
    kkt_residual: last_kkt,
    converged,
  }
}

///|
fn factor_shifted(g : @math.DenseMat, rho : Double) -> @math.DenseMat raise {
  let n = g.rows
  let shifted = g.copy()
  for i in 0..<n {
    shifted.put(i, i, shifted.at(i, i) + rho)
  }
  shifted.cholesky()
}

///|
/// Multi-contact 3D Signorini-Coulomb solver using pre-factorized Cholesky ADMM
/// with exact Euclidean ice-cream cone projection and De Saxce dual shift.
pub fn solve_admm(
  prob : ContactProblem,
  config~ : SolverConfig = SolverConfig::default(solver=Admm),
) -> MultiContactSolution raise {
  let k = prob.contacts.length()
  if k == 0 {
    return empty_solution()
  }
  let dim = 3 * k
  let g = prob.delassus
  let c = prob.v_free
  // Choose scale-aware initial rho from Delassus trace when not explicitly given.
  let mut rho = if config.rho > 0.0 && config.rho.is_finite() {
    config.rho
  } else {
    let mut tr = 0.0
    for i in 0..<dim {
      tr += g.at(i, i)
    }
    let avg = tr / dim.to_double()
    (avg * 0.25).max(1.0e-3)
  }
  let mut chol = factor_shifted(g, rho)
  let z = Array::make(dim, 0.0)
  let y = Array::make(dim, 0.0)
  let d_shift = Array::make(dim, 0.0)
  if config.warm_start.length() == dim {
    for i in 0..<k {
      let base = 3 * i
      let p = project_cone(
        @math.vec(
          config.warm_start[base],
          config.warm_start[base + 1],
          config.warm_start[base + 2],
        ),
        prob.contacts[i].mu,
      )
      z[base] = p.x
      z[base + 1] = p.y
      z[base + 2] = p.z
    }
    // Initialize dual variable y consistent with warm-started z.
    let gz = g.apply(z)
    for i in 0..<k {
      let base = 3 * i
      let u0 = gz[base] + c[base]
      let u1 = gz[base + 1] + c[base + 1]
      let u2 = gz[base + 2] + c[base + 2]
      let slip = (u0 * u0 + u1 * u1).sqrt()
      let mu = prob.contacts[i].mu
      d_shift[base + 2] = mu * slip
      y[base] = u0
      y[base + 1] = u1
      y[base + 2] = (u2 + mu * slip).max(0.0)
    }
  }

  let alpha = if config.omega >= 1.0 && config.omega <= 1.8 {
    config.omega
  } else {
    1.5
  }
  let rhs = Array::make(dim, 0.0)
  let mut iters : Int32 = 0
  let mut primal_res = 0.0
  let mut dual_res = 0.0
  let mut last_kkt = 1.0e9
  let mut converged = false
  let mut refactors : Int32 = 0
  let mut last_vels : Array[@math.Vec3] = []
  let mut last_modes : Array[ContactMode] = []

  for iter in 1..<=config.max_iters {
    iters = iter
    // 1. Primal linear solve: (G + rho I) lam = rho z + y - c - d_shift.
    for i in 0..<dim {
      rhs[i] = rho * z[i] + y[i] - c[i] - d_shift[i]
    }
    let lam = chol.solve_factor(rhs)

    // 2. Over-relaxed cone projection z^{k+1} = proj_K(hat_lam - y / rho)
    //    and dual update y^{k+1} = y^k + rho (z^{k+1} - hat_lam).
    primal_res = 0.0
    dual_res = 0.0
    for i in 0..<k {
      let base = 3 * i
      let mu = prob.contacts[i].mu
      let h0 = alpha * lam[base] + (1.0 - alpha) * z[base]
      let h1 = alpha * lam[base + 1] + (1.0 - alpha) * z[base + 1]
      let h2 = alpha * lam[base + 2] + (1.0 - alpha) * z[base + 2]
      let cand = @math.vec(
        h0 - y[base] / rho,
        h1 - y[base + 1] / rho,
        h2 - y[base + 2] / rho,
      )
      let zp = project_cone(cand, mu)
      let dz0 = (zp.x - z[base]).abs()
      let dz1 = (zp.y - z[base + 1]).abs()
      let dz2 = (zp.z - z[base + 2]).abs()
      dual_res = dual_res.max(rho * dz0.max(dz1).max(dz2))
      let p0 = (lam[base] - zp.x).abs()
      let p1 = (lam[base + 1] - zp.y).abs()
      let p2 = (lam[base + 2] - zp.z).abs()
      primal_res = primal_res.max(p0.max(p1).max(p2))

      z[base] = zp.x
      z[base + 1] = zp.y
      z[base + 2] = zp.z
      y[base] = y[base] + rho * (zp.x - h0)
      y[base + 1] = y[base + 1] + rho * (zp.y - h1)
      y[base + 2] = y[base + 2] + rho * (zp.z - h2)
      // 3. De Saxce shift update from tangential dual velocity y_t.
      let slip_y = (y[base] * y[base] + y[base + 1] * y[base + 1]).sqrt()
      d_shift[base + 2] = mu * slip_y
    }

    // Check convergence periodically or when primal & dual residuals are small.
    if (primal_res <= config.tol && dual_res <= config.tol) ||
      iter % 20 == 0 ||
      iter == config.max_iters {
      let (vels, modes, kkt) = evaluate_kkt(prob, z)
      last_vels = vels
      last_modes = modes
      last_kkt = kkt
      if kkt <= config.tol {
        converged = true
        break
      }
      // Boyd adaptive rho balancing when user left rho automatic.
      if config.rho <= 0.0 && refactors < 6 && iter % 20 == 0 {
        if primal_res > 10.0 * dual_res && rho < 1.0e6 {
          rho = rho * 2.0
          chol = factor_shifted(g, rho)
          refactors += 1
        } else if dual_res > 10.0 * primal_res && rho > 1.0e-6 {
          rho = rho * 0.5
          chol = factor_shifted(g, rho)
          refactors += 1
        }
      }
    }
  }
  let impulses = Array::makei(k, fn(i) {
    @math.vec(z[3 * i], z[3 * i + 1], z[3 * i + 2])
  })
  {
    impulses,
    impulse_vec: z,
    velocities: last_vels,
    modes: last_modes,
    iterations: iters,
    primal_residual: primal_res,
    dual_residual: dual_res,
    kkt_residual: last_kkt,
    converged,
  }
}

///|
/// Unified entry point for multi-contact 3D friction-cone solving.
pub fn solve_contacts(
  prob : ContactProblem,
  config~ : SolverConfig = SolverConfig::default(),
) -> MultiContactSolution raise {
  match config.solver {
    Pgs => solve_pgs(prob, config~)
    Admm => solve_admm(prob, config~)
  }
}
