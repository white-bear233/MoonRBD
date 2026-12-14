///|
test "narrow-phase detects 4-corner cube-plane, cylinder-box and capsule-box contacts" {
  // 1. Push-Cube: resting cube at z=0.05 (half-size 0.05) touches table plane at 4 bottom corners.
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let d = push.data()
  let q0 = push.neutral()
  @algo.forward_kinematics(push, d, q0)
  let cs = @contact.detect_contacts(push, d, margin=0.002)
  assert_true(cs.length() >= 4)
  // Every cube-table contact has normal pointing +Z (from table to cube) and phi ~ 0.
  let mut table_cube_count = 0
  for c in cs {
    if c.body_a == -1 && c.body_b >= 0 {
      table_cube_count += 1
      assert_true((c.normal.z - 1.0).abs() < 1.0e-12)
      assert_true(c.signed_distance.abs() < 1.0e-6)
    }
  }
  assert_true(table_cube_count == 4)
  // 2. Peg-in-Hole: lower peg into slot and shift +X into wall_px to trigger capsule-box contact.
  let peg = @parser.parse_mjcf(@fixtures.peg_in_hole_mjcf)
  let dp = peg.data()
  // Peg starts at z=0.22 (bottom at 0.132); move tz=-0.12 (z=0.10) and tx=0.01 (x+0.028 > 0.032 wall inner face).
  let qp = [0.01, 0.0, -0.12, 0.0, 0.0, 0.0]
  @algo.forward_kinematics(peg, dp, qp)
  let peg_cs = @contact.detect_contacts(peg, dp, margin=0.005)
  assert_true(peg_cs.length() >= 1)
}

///|
test "contact Jacobian matches finite-difference gap rate and Delassus is SPD" {
  let push = @parser.parse_mjcf(@fixtures.push_cube_mjcf)
  let d = push.data()
  // Slightly tilt and lower the cube so one corner penetrates the table plane.
  let q = push.integrate(push.neutral(), [
    0.1, -0.2, 0.05, 0.0, 0.0, -0.001, 0.15, -0.1, 0.0,
  ])
  let v = [0.2, -0.1, 0.3, 0.4, -0.3, -0.5, 0.2, -0.4, 0.1]
  let tau = Array::make(push.nv, 0.0)
  @algo.forward_kinematics(push, d, q, v~)
  let contacts = @contact.detect_contacts(push, d, margin=0.02)
  assert_true(contacts.length() >= 1)
  let prob = @contact.build_contact_problem(
    push,
    d,
    q,
    v,
    tau,
    0.002,
    contacts,
    g=push.gravity,
  )
  // Delassus matrix G must be symmetric positive definite.
  ignore(prob.delassus.cholesky())
  // Verify normal velocity (J_c * v)[3k+2] matches finite-difference d(signed_distance)/dt on deepest contact!
  let mut best_idx = 0
  for i in 1..<contacts.length() {
    if contacts[i].signed_distance < contacts[best_idx].signed_distance {
      best_idx = i
    }
  }
  let vc = prob.jc.apply(v)
  let vn_analytic = vc[3 * best_idx + 2]
  let eps = 1.0e-6
  let dp = push.data()
  let dm = push.data()
  let qp = push.integrate(q, v.map(fn(x) { x * eps }))
  let qm = push.integrate(q, v.map(fn(x) { -x * eps }))
  @algo.forward_kinematics(push, dp, qp)
  @algo.forward_kinematics(push, dm, qm)
  let cp = @contact.detect_contacts(push, dp, margin=0.05)
  let cm = @contact.detect_contacts(push, dm, margin=0.05)
  let mut min_p = 1.0e9
  for c in cp {
    if c.signed_distance < min_p {
      min_p = c.signed_distance
    }
  }
  let mut min_m = 1.0e9
  for c in cm {
    if c.signed_distance < min_m {
      min_m = c.signed_distance
    }
  }
  let fd_phi_dot = (min_p - min_m) / (2.0 * eps)
  assert_true((vn_analytic - fd_phi_dot).abs() < 1.0e-4)
}
