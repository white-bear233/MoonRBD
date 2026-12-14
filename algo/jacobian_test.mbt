///|
fn assert_arr_near(
  label : String,
  a : Array[Double],
  b : Array[Double],
  tol : Double,
) -> Unit raise {
  assert_true(a.length() == b.length())
  for i in 0..<a.length() {
    let diff = (a[i] - b[i]).abs()
    if diff >= tol {
      fail(
        label +
        " idx=" +
        i.to_string() +
        " a=" +
        a[i].to_string() +
        " b=" +
        b[i].to_string() +
        " diff=" +
        diff.to_string(),
      )
    }
  }
}

///|
fn assert_mat_near(
  a : @math.DenseMat,
  b : @math.DenseMat,
  tol : Double,
) -> Unit raise {
  assert_true(a.rows == b.rows && a.cols == b.cols)
  for r in 0..<a.rows {
    for c in 0..<a.cols {
      assert_true((a.at(r, c) - b.at(r, c)).abs() < tol)
    }
  }
}

///|
test "frame placements and LOCAL/WORLD/LWA Jacobians match velocities and finite differences" {
  let in1 = @math.inertia(
    1.8,
    @math.vec(0.1, -0.04, 0.02),
    @math.diagonal(0.12, 0.16, 0.2),
  )
  let m = @model.build_full(
    [
      {
        name: "base",
        parent: -1,
        joint: FreeFlyer,
        placement: @math.identity(),
        inertia: in1,
      },
      {
        name: "arm1",
        parent: 0,
        joint: Revolute(@math.vec(0, 1, 1)),
        placement: {
          p: @math.vec(0.3, 0.1, 0.2),
          r: @math.so3_exp(@math.vec(0.2, -0.3, 0.1)),
        },
        inertia: in1,
      },
      {
        name: "slider",
        parent: 1,
        joint: Prismatic(@math.vec(1, 0, 0)),
        placement: { p: @math.vec(0.2, -0.1, 0), r: @math.Quat::identity(), },
        inertia: in1,
      },
      {
        name: "wrist",
        parent: 2,
        joint: Spherical,
        placement: {
          p: @math.vec(0.15, 0.05, -0.1),
          r: @math.Quat::identity(),
        },
        inertia: in1,
      },
    ],
    frames=[
      {
        name: "tcp",
        parent_joint: 3,
        placement: {
          p: @math.vec(0.12, -0.06, 0.08),
          r: @math.so3_exp(@math.vec(0.3, 0.2, -0.4)),
        },
        kind: Operational,
      },
    ],
  )
  let q = m.integrate(m.neutral(), [
    0.2, -0.3, 0.4, 0.3, -0.2, 0.5, 0.6, -0.15, 0.25, -0.35, 0.4,
  ])
  let v = [0.5, -0.4, 0.3, -0.2, 0.6, -0.1, 0.8, -0.5, 0.3, -0.7, 0.4]
  let a = [-0.4, 0.7, -0.3, 0.5, -0.6, 0.2, -0.9, 0.4, -0.2, 0.8, -0.5]
  let d = m.data()
  ignore(@algo.compute_joint_jacobians(m, d, q))
  @algo.forward_kinematics(m, d, q, v~, a~)
  @algo.update_frame_placements(m, d)
  let tcp_id = m.find_frame("tcp").unwrap()
  let tcp_pose = d.frame_world[tcp_id]
  let f_tcp = m.frames[tcp_id]
  let j_local = @algo.get_frame_jacobian(m, d, tcp_id, Local)
  let j_world = @algo.get_frame_jacobian(m, d, tcp_id, World)
  let j_lwa = @algo.get_frame_jacobian(m, d, tcp_id, LocalWorldAligned)
  // Exact velocity identities across all 3 reference frames.
  let v_local_fk = f_tcp.placement.act_inv_motion(d.velocity[3])
  let v_world_fk = d.world[3].act_motion(d.velocity[3])
  let lwa_pose : @math.SE3 = { p: tcp_pose.p, r: @math.Quat::identity(), }
  let v_lwa_fk = lwa_pose.act_inv_motion(v_world_fk)
  assert_arr_near("j_local*v", j_local.apply(v), v_local_fk.to_array(), 1.0e-12)
  assert_arr_near("j_world*v", j_world.apply(v), v_world_fk.to_array(), 1.0e-12)
  assert_arr_near("j_lwa*v", j_lwa.apply(v), v_lwa_fk.to_array(), 1.0e-12)
  // Finite-difference check on frame pose derivative vs J_local * v and J_lwa linear rows.
  let eps = 1.0e-7
  let qp = m.integrate(q, v.map(fn(x) { x * eps }))
  let qm = m.integrate(q, v.map(fn(x) { -x * eps }))
  let dp = m.data()
  let dm = m.data()
  @algo.forward_kinematics(m, dp, qp)
  @algo.update_frame_placements(m, dp)
  @algo.forward_kinematics(m, dm, qm)
  @algo.update_frame_placements(m, dm)
  let fd_local = dm.frame_world[tcp_id]
    .inverse()
    .compose(dp.frame_world[tcp_id])
    .log()
    .scale(0.5 / eps)
  assert_arr_near("fd_local", j_local.apply(v), fd_local.to_array(), 1.0e-6)
  let fd_p_dot = dp.frame_world[tcp_id].p
    .minus(dm.frame_world[tcp_id].p)
    .scale(0.5 / eps)
  let v_lwa_j = j_lwa.apply(v)
  assert_true(
    @math.vec(v_lwa_j[0], v_lwa_j[1], v_lwa_j[2]).minus(fd_p_dot).norm() <
    1.0e-6,
  )
  // Analytical dJ/dt verification against central finite differences for all 3 frames!
  let dj_world_all = @algo.compute_joint_jacobians_time_variation(m, d, q, v)
  let dj_local = @algo.get_frame_jacobian_time_variation(
    m,
    d,
    dj_world_all,
    tcp_id,
    Local,
  )
  let dj_world = @algo.get_frame_jacobian_time_variation(
    m,
    d,
    dj_world_all,
    tcp_id,
    World,
  )
  let dj_lwa = @algo.get_frame_jacobian_time_variation(
    m,
    d,
    dj_world_all,
    tcp_id,
    LocalWorldAligned,
  )
  ignore(@algo.compute_joint_jacobians(m, dp, qp))
  ignore(@algo.compute_joint_jacobians(m, dm, qm))
  for
    rf_pair in [
      (@algo.ReferenceFrame::Local, dj_local),
      (@algo.ReferenceFrame::World, dj_world),
      (@algo.ReferenceFrame::LocalWorldAligned, dj_lwa),
    ] {
    let jp = @algo.get_frame_jacobian(m, dp, tcp_id, rf_pair.0)
    let jm = @algo.get_frame_jacobian(m, dm, tcp_id, rf_pair.0)
    let dj_fd = jp.sub(jm).scale(0.5 / eps)
    assert_mat_near(rf_pair.1, dj_fd, 1.0e-6)
  }
  // Exact spatial acceleration identity: dJ_local * v + J_local * a == frame local acceleration!
  @algo.forward_kinematics(m, d, q, v~, a~)
  let a_local_fk = f_tcp.placement.act_inv_motion(d.acceleration[3]).to_array()
  let j_a = j_local.apply(a)
  let dj_v = dj_local.apply(v)
  let acc_from_j = Array::makei(6, fn(k) { dj_v[k] + j_a[k] })
  assert_arr_near("acc_from_j", acc_from_j, a_local_fk, 1.0e-12)
}
