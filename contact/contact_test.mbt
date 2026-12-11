///|
test "Euclidean cone projection with non-unit slope and polar region" {
  let p = @contact.project_cone(@math.vec(3, 4, 0), 0.5)
  assert_true(p.minus(@math.vec(0.6, 0.8, 2)).norm() < 1.0e-12)
  let polar = @contact.project_cone(@math.vec(1, 2, -5), 0.5)
  assert_true(polar.norm() == 0)
  let inside = @math.vec(0.1, -0.2, 1)
  assert_true(@contact.project_cone(inside, 0.5).minus(inside).norm() == 0)
  assert_true(
    @contact.project_cone(@math.vec(3, 4, 2), 0)
    .minus(@math.vec(0, 0, 2))
    .norm() ==
    0,
  )
}

///|
test "Signorini and maximum dissipation for lift, stick and slip" {
  let mu = 0.5
  for free in [@math.vec(3, 4, 2), @math.vec(0.1, 0.2, -2), @math.vec(3, 4, -2)] {
    let r = @contact.solve_contact(free, mu, g=2)
    let t = (r.impulse.x * r.impulse.x + r.impulse.y * r.impulse.y).sqrt()
    assert_true(
      r.velocity.z >= 0 &&
      r.impulse.z >= 0 &&
      r.velocity.z * r.impulse.z == 0 &&
      t <= mu * r.impulse.z + 1.0e-12 &&
      r.kkt < 1.0e-10,
    )
    if free.z > 0 {
      assert_true(r.mode is Separate && r.impulse.norm() == 0)
    } else if free.x < 1 {
      assert_true(r.mode is Stick && r.velocity.norm() < 1.0e-12)
    } else {
      assert_true(
        r.mode is Slip &&
        (t - 0.5).abs() < 1.0e-12 &&
        r.impulse.x * r.velocity.x + r.impulse.y * r.velocity.y < 0,
      )
    }
  }
}

///|
test "frictionless and exact sticking threshold" {
  let frictionless = @contact.solve_contact(@math.vec(3, 4, -2), 0)
  assert_true(
    frictionless.mode is Slip &&
    frictionless.ratio is None &&
    frictionless.kkt < 1.0e-10,
  )
  let limit = @contact.solve_contact(@math.vec(1, 0, -2), 0.5)
  assert_true(limit.mode is Stick && limit.velocity.norm() == 0)
}
