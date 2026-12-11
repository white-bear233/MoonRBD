///|
test "SE3 logarithm, exponential and wrench power invariance" {
  let v : @math.Motion = {
    linear: @math.vec(2, -1, 3),
    angular: @math.vec(0.3, -0.5, 0.7),
  }
  let f : @math.Force = { f: @math.vec(1, 4, -3), tau: @math.vec(1, 2, 3), }
  let x = @math.se3_exp(v)
  assert_true(x.log().linear.minus(v.linear).norm() < 1.0e-12)
  assert_true(x.log().angular.minus(v.angular).norm() < 1.0e-12)
  assert_true(
    (x.act_force(f).power(x.act_motion(v)) - f.power(v)).abs() < 1.0e-12,
  )
}

///|
test "parallel axis, positive inertia and Cholesky solve" {
  let body = @math.inertia(2, @math.vec(1, 0, 0), @math.diagonal(1, 2, 3))
  let h = body.apply({ linear: @math.zero(), angular: @math.vec(0, 0, 1), })
  assert_true(h.tau.z == 5 && h.f.y == 2)
  assert_true(
    (Some(@math.inertia(1, @math.zero(), @math.diagonal(1, -1, 1))) catch {
      _ => None
    })
    is None,
  )
  let m = @math.matrix(2, 2, fn(i, j) { if i == j { 3 } else { 1 } })
  let x = m.cholesky().solve_factor([4, 8])
  let b = m.apply(x)
  assert_true((b[0] - 4).abs() < 1.0e-12 && (b[1] - 8).abs() < 1.0e-12)
}
