///|
test "joint dimensions, indices and body-local integration" {
  let body : @model.Body = {
    name: "base",
    parent: -1,
    joint: FreeFlyer,
    placement: @math.identity(),
    inertia: @math.massless(),
  }
  let m = @model.build([
    body,
    { ..body, name: "hinge", parent: 0, joint: Revolute(@math.vec(2, 0, 0)), },
  ])
  assert_true(
    m.nq == 8 && m.nv == 7 && m.joints[1].iq == 7 && m.joints[1].iv == 6,
  )
  let q = m.integrate(m.neutral(), [0, 0, 0, 0, 0, 1.5707963267948966, 0.25])
  let p = m.integrate(q, [2, 0, 0, 0, 0, 0, 0])
  assert_true(
    p[0].abs() < 1.0e-13 && (p[1] - 2).abs() < 1.0e-13 && p[7] == 0.25,
  )
  assert_true((p[5] * p[5] + p[6] * p[6] - 1).abs() < 1.0e-14)
}
