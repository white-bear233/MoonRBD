///|
fn rng_next(seed : Int32) -> () -> Double {
  let mut s = seed
  () => {
    s = (s * 73 + 41) % 997
    (s.to_double() + 0.5) / 498.5 - 1.0
  }
}

///|
fn assert_full_dynamics_invariants(
  m : @model.Model,
  seed : Int32,
) -> Unit raise {
  let next = rng_next(seed)
  let q_step = Array::makei(m.nv, fn(_) { next() * 0.6 })
  let q = m.integrate(m.neutral(), q_step)
  let q2 = m.integrate(q, Array::makei(m.nv, fn(_) { next() * 0.4 }))
  let diff = m.difference(q, q2)
  let q_rt = m.integrate(q, diff)
  let err_q = m.difference(q2, q_rt)
  for k in 0..<m.nv {
    assert_true(err_q[k].abs() < 1.0e-11)
  }
  let v = Array::makei(m.nv, fn(_) { next() })
  let a = Array::makei(m.nv, fn(_) { next() })
  let d = m.data()
  let tau = @algo.rnea(m, d, q, v, a, g=m.gravity)
  let solved = @algo.aba(m, d, q, v, tau, g=m.gravity)
  let bias = @algo.rnea(m, d, q, v, Array::make(m.nv, 0.0), g=m.gravity)
  let mass = @algo.crba(m, d, q)
  ignore(mass.cholesky())
  let ma = mass.apply(a)
  let rhs = Array::makei(m.nv, fn(k) { tau[k] - bias[k] })
  let parents = Array::makei(m.nv, fn(k) { m.dof_parents[k] })
  let sparse_a = @math.tree_cholesky(mass, parents).solve(rhs)
  for i in 0..<m.nv {
    assert_true((solved[i] - a[i]).abs() < 1.0e-10)
    assert_true((tau[i] - bias[i] - ma[i]).abs() < 1.0e-10)
    assert_true((sparse_a[i] - a[i]).abs() < 1.0e-10)
    for j in 0..<m.nv {
      assert_true((mass.at(i, j) - mass.at(j, i)).abs() < 1.0e-11)
    }
  }
}

///|
fn total_mass(m : @model.Model) -> Double {
  let mut total = 0.0
  for j in m.joints {
    total += j.body.inertia.mass
  }
  total
}

///|
test "fixture 1 & 2: planar 2-link and UR5 compile and satisfy dynamics invariants" {
  let p2 = @parser.parse_urdf(@fixtures.planar_2link_urdf)
  assert_true(p2.nq == 2 && p2.nv == 2 && p2.geoms.length() == 2)
  assert_true((total_mass(p2) - 3.0).abs() < 1.0e-12)
  assert_full_dynamics_invariants(p2, 11)
  let ur5 = @parser.parse_urdf(@fixtures.ur5_urdf)
  assert_true(ur5.nq == 6 && ur5.nv == 6)
  assert_true(ur5.find_frame("ee_link") is Some(_))
  assert_true(ur5.find_frame("wrist_3_joint") is Some(_))
  assert_true(ur5.geoms.length() >= 7)
  // Expected total mass = 4 + 3.7 + 8.393 + 2.275 + 1.219 + 1.219 + 0.1879 = 20.9939
  assert_true((total_mass(ur5) - 20.9939).abs() < 1.0e-9)
  assert_full_dynamics_invariants(ur5, 23)
}

///|
test "fixture 3: Franka Panda 7-DOF + 2-DOF gripper compiles and passes invariants" {
  let panda = @parser.parse_urdf(@fixtures.franka_panda_urdf)
  assert_true(panda.nq == 9 && panda.nv == 9)
  assert_true(panda.find_frame("panda_tcp") is Some(_))
  assert_true(panda.find_joint("panda_leftfinger") is Some(_))
  assert_true(panda.find_joint("panda_rightfinger") is Some(_))
  assert_true(panda.geoms.length() == 11)
  assert_full_dynamics_invariants(panda, 37)
}

///|
test "fixture 4 & 5: Push-Cube and Peg-in-Hole MJCF benchmarks compile and pass invariants" {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  // 3 hinge joints (3/3) + 1 freejoint (7/6) => nq=10, nv=9
  assert_true(push.nq == 10 && push.nv == 9)
  assert_true(push.actuators.length() == 3)
  assert_true(push.find_frame("pusher_site") is Some(_))
  assert_true(push.find_frame("goal_site") is Some(_))
  assert_true(push.find_frame("cube_center") is Some(_))
  // Table plane + 3 arm geoms + 1 cube geom = 5 geoms.
  assert_true(push.geoms.length() == 5)
  assert_true((total_mass(push) - 2.55).abs() < 1.0e-12)
  assert_full_dynamics_invariants(push, 53)
  let peg = @parser.parse_mjcf(@fixtures.peg_in_hole_mjcf)
  // 3 slide + 3 hinge on peg_carrier => nq=6, nv=6
  assert_true(peg.nq == 6 && peg.nv == 6)
  assert_true(peg.actuators.length() == 6)
  assert_true(peg.find_frame("peg_tip") is Some(_))
  assert_true(peg.find_frame("hole_bottom") is Some(_))
  // Workbench plane + 4 slot walls + 1 peg shaft = 6 geoms.
  assert_true(peg.geoms.length() == 6)
  assert_full_dynamics_invariants(peg, 71)
}

///|
test "append_model combines Franka Panda URDF and MJCF cube into 15-DOF scene" {
  let panda = @parser.parse_urdf(@fixtures.franka_panda_urdf)
  let cube_xml =
    #|<mujoco model="target_cube"><worldbody>
    #|  <body name="cube" pos="0.5 0 0.05"><freejoint/><geom type="box" size="0.04 0.04 0.04" mass="0.4"/></body>
    #|</worldbody></mujoco>
  let cube = @parser.parse_mjcf(cube_xml)
  let scene = panda.append_model(cube, -1, @math.identity(), prefix="target_")
  assert_true(scene.nq == 16 && scene.nv == 15)
  assert_true(scene.find_joint("target_cube") is Some(_))
  assert_full_dynamics_invariants(scene, 89)
}
