///|
/// 6x6 spatial cross-product matrix ad(v) such that ad(v) * u = v.cross(u).
fn ad_motion_matrix(v : @math.Motion) -> @math.DenseMat {
  let wx = @math.skew(v.angular)
  let vx = @math.skew(v.linear)
  let w = [
    [wx.row0.x, wx.row0.y, wx.row0.z],
    [wx.row1.x, wx.row1.y, wx.row1.z],
    [wx.row2.x, wx.row2.y, wx.row2.z],
  ]
  let l = [
    [vx.row0.x, vx.row0.y, vx.row0.z],
    [vx.row1.x, vx.row1.y, vx.row1.z],
    [vx.row2.x, vx.row2.y, vx.row2.z],
  ]
  @math.matrix(6, 6, fn(i, j) {
    if i < 3 && j < 3 {
      w[i][j]
    } else if i < 3 && j >= 3 {
      l[i][j - 3]
    } else if i >= 3 && j >= 3 {
      w[i - 3][j - 3]
    } else {
      0.0
    }
  })
}

///|
/// 6x6 skew-symmetric matrix F(h) such that F(h) * v = v.cross_force(h).
fn force_bar_matrix(h : @math.Force) -> @math.DenseMat {
  let fx = @math.skew(h.f).scale(-1)
  let tx = @math.skew(h.tau).scale(-1)
  let fm = [
    [fx.row0.x, fx.row0.y, fx.row0.z],
    [fx.row1.x, fx.row1.y, fx.row1.z],
    [fx.row2.x, fx.row2.y, fx.row2.z],
  ]
  let tm = [
    [tx.row0.x, tx.row0.y, tx.row0.z],
    [tx.row1.x, tx.row1.y, tx.row1.z],
    [tx.row2.x, tx.row2.y, tx.row2.z],
  ]
  @math.matrix(6, 6, fn(i, j) {
    if i < 3 && j >= 3 {
      fm[i][j - 3]
    } else if i >= 3 && j < 3 {
      fm[i - 3][j]
    } else if i >= 3 && j >= 3 {
      tm[i - 3][j - 3]
    } else {
      0.0
    }
  })
}

///|
/// Exact Christoffel-consistent Coriolis matrix C(q, v) (nv x nv) matching
/// Echeandia & Wensing (2021) / Pinocchio `computeCoriolisMatrix`:
///   1. C(q, v) * v == RNEA(q, v, 0, g=0)
///   2. M_dot(q, v) - 2 * C(q, v) is identically skew-symmetric.
pub fn compute_coriolis_matrix(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
) -> @math.DenseMat raise {
  let dj_world = compute_joint_jacobians_time_variation(m, d, q, v)
  let c_mat = @math.DenseMat::zero(m.nv, m.nv)
  for k in 0..<m.joints.length() {
    let body_inertia = m.joints[k].body.inertia
    if body_inertia.is_massless() {
      continue
    }
    let jk = get_joint_jacobian(m, d, k, Local)
    let djk = get_joint_jacobian_time_variation(m, d, dj_world, k, Local)
    let ik = body_inertia.to_matrix()
    let vk = d.velocity[k]
    let adv = ad_motion_matrix(vk)
    let ad_star = adv.transpose().scale(-1)
    let fbar = force_bar_matrix(body_inertia.apply(vk))
    // B_k = 0.5 * (ad*(v) I + I ad(v) + F(I v)) is strictly skew-symmetric with B_k v = v x* (I v).
    let bk = ad_star.mul(ik).add(ik.mul(adv)).add(fbar).scale(0.5)
    let term = jk.transpose().mul(ik.mul(djk).add(bk.mul(jk)))
    add_into(c_mat, term)
  }
  c_mat
}

///|
/// Compute the inverse mass matrix M(q)^(-1) using CRBA and O(n d^2) tree-sparse Cholesky.
pub fn compute_minverse(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
) -> @math.DenseMat raise {
  let mass = crba(m, d, q)
  let parents = Array::makei(m.nv, fn(k) { m.dof_parents[k] })
  @math.tree_cholesky(mass, parents).inverse()
}

///|
fn is_world_fixed(m : @model.Model, idx : Int32) -> Bool {
  let mut cur = idx
  while cur >= 0 {
    if m.joints[cur].width > 0 {
      return false
    }
    cur = m.joints[cur].body.parent
  }
  true
}

///|
/// Total movable mass and world-frame center of mass at configuration `q`
/// (excludes bodies rigidly welded to the static world, matching Pinocchio `centerOfMass`).
pub fn center_of_mass(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
) -> (Double, @math.Vec3) raise {
  forward_kinematics(m, d, q)
  let mut total = 0.0
  let mut weighted = @math.zero()
  for i in 0..<m.joints.length() {
    if is_world_fixed(m, i) {
      continue
    }
    let bi = m.joints[i].body.inertia
    if bi.mass > 0 {
      total += bi.mass
      weighted = weighted.plus(d.world[i].act_point(bi.com).scale(bi.mass))
    }
  }
  if total == 0 {
    (0.0, @math.zero())
  } else {
    (total, weighted.scale(1.0 / total))
  }
}

///|
pub struct CentroidalResult {
  total_mass : Double
  com : @math.Vec3
  composite_inertia_world : @math.Inertia
  ag : @math.DenseMat
  hg : @math.Force
}

///|
/// Centroidal Composite Rigid-Body Algorithm (Orin, Goswami & Lee 2013 / Pinocchio `ccrba`).
/// Computes total mass, world CoM, composite inertia, 6 x nv Centroidal Momentum Matrix A_g,
/// and centroidal momentum h_g = A_g * v expressed at the CoM in world-aligned axes.
pub fn ccrba(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
) -> CentroidalResult raise {
  forward_kinematics(m, d, q, v~)
  let n = m.joints.length()
  let comp = Array::makei(n, fn(i) {
    if is_world_fixed(m, i) {
      @math.massless()
    } else {
      m.joints[i].body.inertia
    }
  })
  let mut total_world = @math.massless()
  for back in 0..<n {
    let i = n - 1 - back
    d.composite_inertia[i] = comp[i]
    let p = m.joints[i].body.parent
    if p >= 0 && !is_world_fixed(m, p) {
      comp[p] = comp[p].plus(d.relative[i].act_inertia(comp[i]))
    } else if !is_world_fixed(m, i) {
      total_world = total_world.plus(d.world[i].act_inertia(comp[i]))
    }
  }
  let com = total_world.com
  let world_to_com : @math.SE3 = { p: com.neg(), r: @math.Quat::identity(), }
  let ag = @math.DenseMat::zero(6, m.nv)
  for i in 0..<n {
    let j = m.joints[i]
    let g_m_i = world_to_com.compose(d.world[i])
    let cols = joint_subspace_motions(j)
    for k in 0..<cols.length() {
      let local_h = comp[i].apply(cols[k])
      let h_g = g_m_i.act_force(local_h)
      let arr = h_g.to_array()
      for r in 0..<6 {
        ag.put(r, j.iv + k, arr[r])
      }
    }
  }
  let hg_arr = ag.apply(v)
  let hg : @math.Force = {
    f: @math.vec(hg_arr[0], hg_arr[1], hg_arr[2]),
    tau: @math.vec(hg_arr[3], hg_arr[4], hg_arr[5]),
  }
  {
    total_mass: total_world.mass,
    com,
    composite_inertia_world: total_world,
    ag,
    hg,
  }
}

///|
/// 3 x nv Center-of-Mass Jacobian J_com(q) such that J_com * v = com_dot.
pub fn jacobian_center_of_mass(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
) -> @math.DenseMat raise {
  let z = Array::make(m.nv, 0.0)
  let res = ccrba(m, d, q, z)
  guard res.total_mass > 0 else { fail("zero total mass for CoM Jacobian") }
  let inv_m = 1.0 / res.total_mass
  @math.matrix(3, m.nv, fn(r, c) { res.ag.at(r, c) * inv_m })
}

///|
/// Total kinetic energy T(q, v) = 0.5 * sum_i v_i^T I_i v_i = 0.5 * v^T M(q) v.
pub fn kinetic_energy(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
) -> Double raise {
  forward_kinematics(m, d, q, v~)
  let mut t = 0.0
  for i in 0..<m.joints.length() {
    let bi = m.joints[i].body.inertia
    if bi.mass > 0 {
      let vi = d.velocity[i]
      t += 0.5 * bi.apply(vi).power(vi)
    }
  }
  t
}

///|
/// Total gravitational potential energy V(q) = - sum_i m_i * (g . p_com_i).
pub fn potential_energy(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  g~ : @math.Vec3 = gravity(),
) -> Double raise {
  let (total, com) = center_of_mass(m, d, q)
  -total * g.dot(com)
}
