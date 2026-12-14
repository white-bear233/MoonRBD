///|
fn check_aba_derivs_against_fd(
  m : @model.Model,
  seed : Int32,
  with_ext : Bool,
) -> Unit raise {
  let next = rng_d(seed)
  let q = m.integrate(m.neutral(), Array::makei(m.nv, fn(_) { next() * 0.5 }))
  let v = Array::makei(m.nv, fn(_) { next() * 0.6 })
  let tau = Array::makei(m.nv, fn(_) { next() * 2.5 })
  let f_ext : Array[@math.Force]? = if with_ext {
    Some(
      Array::makei(m.joints.length(), fn(_) {
        {
          f: @math.vec(next() * 1.5, next() * 1.5, next() * 1.5),
          tau: @math.vec(next() * 0.4, next() * 0.4, next() * 0.4),
        }
      }),
    )
  } else {
    None
  }
  let d = m.data()
  let res = match f_ext {
    Some(ext) =>
      @deriv.compute_aba_derivatives(m, d, q, v, tau, g=m.gravity, f_ext=ext)
    None => @deriv.compute_aba_derivatives(m, d, q, v, tau, g=m.gravity)
  }
  let eps = 1.0e-7
  let dq = Array::make(m.nv, 0.0)
  for col in 0..<m.nv {
    dq[col] = eps
    let qp = m.integrate(q, dq)
    dq[col] = -eps
    let qm = m.integrate(q, dq)
    dq[col] = 0.0
    let aqp = match f_ext {
      Some(ext) => @algo.aba(m, d, qp, v, tau, g=m.gravity, f_ext=ext)
      None => @algo.aba(m, d, qp, v, tau, g=m.gravity)
    }
    let aqm = match f_ext {
      Some(ext) => @algo.aba(m, d, qm, v, tau, g=m.gravity, f_ext=ext)
      None => @algo.aba(m, d, qm, v, tau, g=m.gravity)
    }
    let vp = v.copy()
    let vm = v.copy()
    vp[col] += eps
    vm[col] -= eps
    let avp = match f_ext {
      Some(ext) => @algo.aba(m, d, q, vp, tau, g=m.gravity, f_ext=ext)
      None => @algo.aba(m, d, q, vp, tau, g=m.gravity)
    }
    let avm = match f_ext {
      Some(ext) => @algo.aba(m, d, q, vm, tau, g=m.gravity, f_ext=ext)
      None => @algo.aba(m, d, q, vm, tau, g=m.gravity)
    }
    let tp = tau.copy()
    let tm = tau.copy()
    tp[col] += eps
    tm[col] -= eps
    let atp = match f_ext {
      Some(ext) => @algo.aba(m, d, q, v, tp, g=m.gravity, f_ext=ext)
      None => @algo.aba(m, d, q, v, tp, g=m.gravity)
    }
    let atm = match f_ext {
      Some(ext) => @algo.aba(m, d, q, v, tm, g=m.gravity, f_ext=ext)
      None => @algo.aba(m, d, q, v, tm, g=m.gravity)
    }
    for row in 0..<m.nv {
      let fd_q = (aqp[row] - aqm[row]) / (2.0 * eps)
      let fd_v = (avp[row] - avm[row]) / (2.0 * eps)
      let fd_t = (atp[row] - atm[row]) / (2.0 * eps)
      let tol = 1.0e-4 * (1.0 + fd_q.abs().max(fd_v.abs()).max(fd_t.abs()))
      assert_true((res.da_dq.at(row, col) - fd_q).abs() < tol)
      assert_true((res.da_dv.at(row, col) - fd_v).abs() < tol)
      assert_true((res.da_dtau.at(row, col) - fd_t).abs() < tol)
    }
  }
}

///|
test "analytical ABA derivatives match finite differences on UR5, Franka Panda and Push-Cube" {
  let ur5 = @parser.parse_urdf(@fixtures.ur5_urdf)
  check_aba_derivs_against_fd(ur5, 13, false)
  let panda = @parser.parse_urdf(@fixtures.franka_panda_urdf)
  check_aba_derivs_against_fd(panda, 31, false)
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  check_aba_derivs_against_fd(push, 47, true)
}
