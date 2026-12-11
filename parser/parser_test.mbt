///|
test "URDF arm and MJCF box compile" {
  let arm = @parser.parse_urdf(@examples.arm)
  assert_true(arm.nq == 2 && arm.nv == 2 && arm.joints[3].body.parent == 2)
  let cube = @parser.parse_mjcf(@examples.cube)
  assert_true(cube.nq == 7 && cube.nv == 6)
  let i = cube.joints[0].body.inertia
  assert_true(i.mass == 2 && (i.central.row0.x - 0.04 / 3).abs() < 1.0e-14)
}

///|
test "unknown parent and invalid inertia carry XML location" {
  let arm = @examples.arm.replace(
    old="parent link=\"upper\"",
    new="parent link=\"missing\"",
  )
  let err = try {
    ignore(@parser.parse_urdf(arm))
    ""
  } catch {
    e => e.to_string()
  }
  assert_true(
    err.contains("line ") &&
    err.contains("/robot/joint/") &&
    err.contains("@link"),
  )
  let xml = @examples.arm.replace(old="iyy=\"0.1\"", new="iyy=\"-1\"")
  let inertia = try {
    ignore(@parser.parse_urdf(xml))
    ""
  } catch {
    e => e.to_string()
  }
  assert_true(inertia.contains("/robot/link/inertial/inertia"))
}
