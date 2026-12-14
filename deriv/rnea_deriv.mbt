///|
pub struct RneaDerivatives {
  dtau_dq : @math.DenseMat
  dtau_dv : @math.DenseMat
  dtau_da : @math.DenseMat
}

///|
fn joint_subspace_local(j : @model.Joint) -> Array[@math.Motion] {
  match j.body.joint {
    Fixed => []
    Revolute(w) => [{ linear: @math.zero(), angular: w, }]
    Prismatic(u) => [{ linear: u, angular: @math.zero(), }]
    Planar =>
      [
        { linear: @math.vec(1, 0, 0), angular: @math.zero(), },
        { linear: @math.vec(0, 1, 0), angular: @math.zero(), },
        { linear: @math.zero(), angular: @math.vec(0, 0, 1), },
      ]
    Spherical =>
      [
        { linear: @math.zero(), angular: @math.vec(1, 0, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 1, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 0, 1), },
      ]
    FreeFlyer =>
      [
        { linear: @math.vec(1, 0, 0), angular: @math.zero(), },
        { linear: @math.vec(0, 1, 0), angular: @math.zero(), },
        { linear: @math.vec(0, 0, 1), angular: @math.zero(), },
        { linear: @math.zero(), angular: @math.vec(1, 0, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 1, 0), },
        { linear: @math.zero(), angular: @math.vec(0, 0, 1), },
      ]
  }
}

///|
fn is_ancestor(m : @model.Model, anc : Int32, node : Int32) -> Bool {
  let mut cur = node
  while cur >= 0 {
    if cur == anc {
      return true
    }
    cur = m.joints[cur].body.parent
  }
  false
}

///|
/// Analytical partial derivatives of RNEA(q, v, a, g, f_ext) in the right-trivialized
/// configuration tangent space (Carpentier & Mansard, RSS 2018 / Pinocchio convention):
///   - `dtau_dq`: d(tau)/dq (nv x nv)
///   - `dtau_dv`: d(tau)/dv (nv x nv)
///   - `dtau_da`: d(tau)/da == M(q) (nv x nv)
pub fn compute_rnea_derivatives(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  a : Array[Double],
  g~ : @math.Vec3 = @algo.gravity(),
  f_ext? : Array[@math.Force],
) -> RneaDerivatives raise {
  let n = m.joints.length()
  let nv = m.nv
  if f_ext is Some(ext) {
    guard ext.length() == n else { fail("invalid f_ext length") }
  }
  @algo.forward_kinematics(m, d, q, v~, a~)
  let mass = @algo.crba(m, d, q)
  // Re-run FK so d.velocity & d.acceleration reflect (q, v, a) after CRBA.
  @algo.forward_kinematics(m, d, q, v~, a~)
  // Precompute world-frame kinematic quantities & per-DOF subspace columns s_world[col].
  let s_world : Array[@math.Motion] = Array::make(nv, @math.Motion::zero())
  let dof_joint : Array[Int32] = Array::make(nv, -1)
  let v_world : Array[@math.Motion] = Array::make(n, @math.Motion::zero())
  let a_world : Array[@math.Motion] = Array::make(n, @math.Motion::zero())
  let vj_world : Array[@math.Motion] = Array::make(n, @math.Motion::zero())
  let aj_world : Array[@math.Motion] = Array::make(n, @math.Motion::zero())
  let i_world : Array[@math.Inertia] = Array::make(n, @math.massless())
  let f_ext_world : Array[@math.Force] = Array::make(n, @math.Force::zero())
  let f_body_world : Array[@math.Force] = Array::make(n, @math.Force::zero())
  let a_grav : @math.Motion = { linear: g.neg(), angular: @math.zero(), }
  for i in 0..<n {
    let j = m.joints[i]
    let p = j.body.parent
    let x = d.world[i]
    let cols = joint_subspace_local(j)
    for k in 0..<cols.length() {
      let col = j.iv + k
      s_world[col] = x.act_motion(cols[k])
      dof_joint[col] = i
    }
    let vj = x.act_motion(j.motion(v))
    let aj = x.act_motion(j.motion(a))
    vj_world[i] = vj
    aj_world[i] = aj
    let vp = if p < 0 { @math.Motion::zero() } else { v_world[p] }
    let ap = if p < 0 { a_grav } else { a_world[p] }
    v_world[i] = vp.plus(vj)
    a_world[i] = ap.plus(vp.cross(vj)).plus(aj)
    let iw = x.act_inertia(j.body.inertia)
    i_world[i] = iw
    let ext_w = match f_ext {
      Some(ext) => x.act_force(ext[i])
      None => @math.Force::zero()
    }
    f_ext_world[i] = ext_w
    f_body_world[i] = iw
      .apply(a_world[i])
      .plus(v_world[i].cross_force(iw.apply(v_world[i])))
      .minus(ext_w)
  }
  // Forward pass for per-body spatial velocity/acceleration derivatives (n x nv arrays of Motion).
  let vq = Array::makei(n, fn(_) { Array::make(nv, @math.Motion::zero()) })
  let vv = Array::makei(n, fn(_) { Array::make(nv, @math.Motion::zero()) })
  let aq = Array::makei(n, fn(_) { Array::make(nv, @math.Motion::zero()) })
  let av = Array::makei(n, fn(_) { Array::make(nv, @math.Motion::zero()) })
  for k in 0..<n {
    let p = m.joints[k].body.parent
    let vp = if p < 0 { @math.Motion::zero() } else { v_world[p] }
    let vjk = vj_world[k]
    let ajk = aj_world[k]
    // Iterate over all ancestor joints j <= k.
    let mut anc = k
    while anc >= 0 {
      let j = m.joints[anc]
      let anc_p = j.body.parent
      let v_anc_p = if anc_p < 0 {
        @math.Motion::zero()
      } else {
        v_world[anc_p]
      }
      let rel_v = v_world[k].minus(v_anc_p)
      for r in 0..<j.width {
        let col = j.iv + r
        let sc = s_world[col]
        vv[k][col] = sc
        vq[k][col] = sc.cross(rel_v)
        if anc == k {
          av[k][col] = vp.cross(sc)
          aq[k][col] = vp.cross(sc.cross(vjk)).plus(sc.cross(ajk))
        } else {
          // Strict ancestor (p >= 0).
          av[k][col] = av[p][col].plus(sc.cross(vjk))
          aq[k][col] = aq[p][col]
            .plus(vq[p][col].cross(vjk))
            .plus(vp.cross(sc.cross(vjk)))
            .plus(sc.cross(ajk))
        }
      }
      anc = anc_p
    }
  }
  // Body wrench derivatives in world frame, then backward accumulation along tree.
  let fq = Array::makei(n, fn(_) { Array::make(nv, @math.Force::zero()) })
  let fv = Array::makei(n, fn(_) { Array::make(nv, @math.Force::zero()) })
  let f_sub = f_body_world.copy()
  for k in 0..<n {
    let iw = i_world[k]
    let vk = v_world[k]
    let ak = a_world[k]
    let ik_ak = iw.apply(ak)
    let ik_vk = iw.apply(vk)
    let ext_w = f_ext_world[k]
    let mut anc = k
    while anc >= 0 {
      let j = m.joints[anc]
      for r in 0..<j.width {
        let col = j.iv + r
        let sc = s_world[col]
        // df_k / dv[:, col]
        let dv_col = vv[k][col]
        let da_col = av[k][col]
        fv[k][col] = iw
          .apply(da_col)
          .plus(vk.cross_force(iw.apply(dv_col)))
          .plus(dv_col.cross_force(ik_vk))
        // df_k / dq[:, col]
        let dq_v = vq[k][col]
        let dq_a = aq[k][col]
        let d_ia = sc
          .cross_force(ik_ak)
          .plus(iw.apply(dq_a.minus(sc.cross(ak))))
        let d_iv = sc
          .cross_force(ik_vk)
          .plus(iw.apply(dq_v.minus(sc.cross(vk))))
        let d_cor = dq_v.cross_force(ik_vk).plus(vk.cross_force(d_iv))
        let d_ext = sc.cross_force(ext_w)
        fq[k][col] = d_ia.plus(d_cor).minus(d_ext)
      }
      anc = j.body.parent
    }
  }
  // Backward pass: accumulate subtree wrenches and derivatives, project onto joint subspace.
  let dtau_dq = @math.DenseMat::zero(nv, nv)
  let dtau_dv = @math.DenseMat::zero(nv, nv)
  for back in 0..<n {
    let k = n - 1 - back
    let j = m.joints[k]
    let fk = f_sub[k]
    for r in 0..<j.width {
      let row = j.iv + r
      let sr = s_world[row]
      for col in 0..<nv {
        dtau_dv.put(row, col, fv[k][col].power(sr))
        let mut val = fq[k][col].power(sr)
        let cj = dof_joint[col]
        if cj >= 0 && is_ancestor(m, cj, k) {
          val += fk.power(s_world[col].cross(sr))
        }
        dtau_dq.put(row, col, val)
      }
    }
    let p = j.body.parent
    if p >= 0 {
      f_sub[p] = f_sub[p].plus(fk)
      for col in 0..<nv {
        fq[p][col] = fq[p][col].plus(fq[k][col])
        fv[p][col] = fv[p][col].plus(fv[k][col])
      }
    }
  }
  { dtau_dq, dtau_dv, dtau_da: mass, }
}
