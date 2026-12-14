///|
fn rng_d(seed : Int32) -> () -> Double {
  let mut s = seed
  () => {
    s = (s * 73 + 41) % 997
    (s.to_double() + 0.5) / 498.5 - 1.0
  }
}

///|
fn check_rnea_derivs_against_fd(
  m : @model.Model,
  seed : Int32,
  with_ext : Bool,
) -> Unit raise {
  let next = rng_d(seed)
  let q = m.integrate(m.neutral(), Array::makei(m.nv, fn(_) { next() * 0.5 }))
  let v = Array::makei(m.nv, fn(_) { next() * 0.7 })
  let a = Array::makei(m.nv, fn(_) { next() * 0.9 })
  let f_ext : Array[@math.Force]? = if with_ext {
    Some(
      Array::makei(m.joints.length(), fn(_) {
        {
          f: @math.vec(next() * 2.0, next() * 2.0, next() * 2.0),
          tau: @math.vec(next() * 0.5, next() * 0.5, next() * 0.5),
        }
      }),
    )
  } else {
    None
  }
  let d = m.data()
  let res = match f_ext {
    Some(ext) =>
      @deriv.compute_rnea_derivatives(m, d, q, v, a, g=m.gravity, f_ext=ext)
    None => @deriv.compute_rnea_derivatives(m, d, q, v, a, g=m.gravity)
  }
  let eps = 1.0e-7
  let dq = Array::make(m.nv, 0.0)
  for col in 0..<m.nv {
    // Central finite difference w.r.t. right-trivialized q perturbation.
    dq[col] = eps
    let qp = m.integrate(q, dq)
    dq[col] = -eps
    let qm = m.integrate(q, dq)
    dq[col] = 0.0
    let tp = match f_ext {
      Some(ext) => @algo.rnea(m, d, qp, v, a, g=m.gravity, f_ext=ext)
      None => @algo.rnea(m, d, qp, v, a, g=m.gravity)
    }
    let tm = match f_ext {
      Some(ext) => @algo.rnea(m, d, qm, v, a, g=m.gravity, f_ext=ext)
      None => @algo.rnea(m, d, qm, v, a, g=m.gravity)
    }
    // Central finite difference w.r.t. v.
    let vp = v.copy()
    let vm = v.copy()
    vp[col] += eps
    vm[col] -= eps
    let tvp = match f_ext {
      Some(ext) => @algo.rnea(m, d, q, vp, a, g=m.gravity, f_ext=ext)
      None => @algo.rnea(m, d, q, vp, a, g=m.gravity)
    }
    let tvm = match f_ext {
      Some(ext) => @algo.rnea(m, d, q, vm, a, g=m.gravity, f_ext=ext)
      None => @algo.rnea(m, d, q, vm, a, g=m.gravity)
    }
    for row in 0..<m.nv {
      let fd_q = (tp[row] - tm[row]) / (2.0 * eps)
      let fd_v = (tvp[row] - tvm[row]) / (2.0 * eps)
      let eq = (res.dtau_dq.at(row, col) - fd_q).abs()
      let ev = (res.dtau_dv.at(row, col) - fd_v).abs()
      if eq >= 1.0e-5 {
        fail(
          "dtau_dq mismatch at (" +
          row.to_string() +
          "," +
          col.to_string() +
          "): got=" +
          res.dtau_dq.at(row, col).to_string() +
          " fd=" +
          fd_q.to_string(),
        )
      }
      if ev >= 1.0e-5 {
        fail(
          "dtau_dv mismatch at (" +
          row.to_string() +
          "," +
          col.to_string() +
          "): got=" +
          res.dtau_dv.at(row, col).to_string() +
          " fd=" +
          fd_v.to_string(),
        )
      }
    }
  }
}

///|
test "analytical RNEA derivatives match finite differences across all 6 joint types and f_ext" {
  let in1 = @math.inertia(
    1.8,
    @math.vec(0.1, -0.05, 0.03),
    @math.diagonal(0.14, 0.18, 0.22),
  )
  let in2 = @math.inertia(
    1.1,
    @math.vec(-0.07, 0.04, 0.02),
    @math.diagonal(0.07, 0.09, 0.11),
  )
  let tree = @model.build([
    {
      name: "base",
      parent: -1,
      joint: FreeFlyer,
      placement: @math.identity(),
      inertia: in1,
    },
    {
      name: "rev",
      parent: 0,
      joint: Revolute(@math.vec(0, 1, 1)),
      placement: {
        p: @math.vec(0.3, 0.1, -0.1),
        r: @math.so3_exp(@math.vec(0.2, -0.3, 0.1)),
      },
      inertia: in2,
    },
    {
      name: "pris",
      parent: 1,
      joint: Prismatic(@math.vec(1, 0, 0.5)),
      placement: { p: @math.vec(0.2, -0.1, 0.05), r: @math.Quat::identity(), },
      inertia: in2,
    },
    {
      name: "planar",
      parent: 0,
      joint: Planar,
      placement: { p: @math.vec(-0.25, 0.15, 0.1), r: @math.Quat::identity(), },
      inertia: in1,
    },
    {
      name: "ball",
      parent: 3,
      joint: Spherical,
      placement: {
        p: @math.vec(0.1, 0.2, 0.2),
        r: @math.so3_exp(@math.vec(-0.1, 0.2, 0.3)),
      },
      inertia: in2,
    },
  ])
  check_rnea_derivs_against_fd(tree, 19, false)
  check_rnea_derivs_against_fd(tree, 29, true)
}

///|
test "analytical RNEA derivatives on Franka Panda and Push-Cube fixtures" {
  let panda = @parser.parse_urdf(@fixtures.franka_panda_urdf)
  check_rnea_derivs_against_fd(panda, 41, false)
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  check_rnea_derivs_against_fd(push, 59, true)
}
