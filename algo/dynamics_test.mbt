///|
fn near(a : Double, b : Double) -> Unit raise {
  assert_true((a - b).abs() < 1.0e-11)
}

///|
fn verify(
  m : @model.Model,
  q : Array[Double],
  v : Array[Double],
  a : Array[Double],
) -> Unit raise {
  let d = m.data()
  let t = @algo.rnea(m, d, q, v, a)
  let solved = @algo.aba(m, d, q, v, t)
  let bias = @algo.rnea(m, d, q, v, Array::make(m.nv, 0.0))
  let mass = @algo.crba(m, d, q)
  ignore(mass.cholesky())
  let ma = mass.apply(a)
  for i in 0..<m.nv {
    near(solved[i], a[i])
    near(t[i] - bias[i], ma[i])
    for j in 0..<m.nv {
      near(mass.at(i, j), mass.at(j, i))
    }
  }
}

///|
test "two-link closed-form pose, twists, mass and torque" {
  let m = @parser.parse_urdf(@examples.arm)
  let d = m.data()
  let q = [0.4, -0.8]
  let v = [1.2, -0.3]
  let a = [-0.9, 1.1]
  @algo.forward_kinematics(m, d, q, v~, a~)
  let tip = d.world[3].p
  near(tip.x, @trig.cos(q[0]) + 0.8 * @trig.cos(q[0] + q[1]))
  near(tip.y, @trig.sin(q[0]) + 0.8 * @trig.sin(q[0] + q[1]))
  near(d.velocity[3].angular.z, v[0] + v[1])
  near(d.acceleration[3].angular.z, a[0] + a[1])
  let mass = @algo.crba(m, d, q)
  let coupling = 0.8 * @trig.cos(q[1])
  let m11 = 2.87 + 2 * coupling
  let m12 = 0.52 + coupling
  near(mass.at(0, 0), m11)
  near(mass.at(0, 1), m12)
  near(mass.at(1, 1), 0.52)
  let tau = @algo.rnea(m, d, q, v, a, g=@math.vec(0, -9.81, 0))
  let h = 0.8 * @trig.sin(q[1])
  let distal = 0.8 * 9.81 * @trig.cos(q[0] + q[1])
  near(
    tau[0],
    m11 * a[0] +
    m12 * a[1] -
    h * (2 * v[0] * v[1] + v[1] * v[1]) +
    2.5 * 9.81 * @trig.cos(q[0]) +
    distal,
  )
  near(tau[1], m12 * a[0] + 0.52 * a[1] + h * v[0] * v[0] + distal)
  verify(m, q, v, a)
}

///|
test "rotated free body falls along world gravity" {
  let m = @parser.parse_mjcf(@examples.cube)
  let d = m.data()
  let q = m.integrate(m.neutral(), [0.2, -0.3, 0.5, 0.6, -0.2, 0.9])
  let zero = Array::make(6, 0.0)
  let a = @algo.aba(m, d, q, zero, zero)
  let world = d.world[0].r.rotate(@model.triplet(a, 0))
  near(world.minus(@algo.gravity()).norm(), 0)
  near(@model.triplet(a, 3).norm(), 0)
  verify(m, q, [1, 2, 3, 4, 5, 6], [-1, 2, -3, 4, -5, 6])
}

///|
test "coupled floating tree with two off-axis hinge branches" {
  let cube = @parser.parse_mjcf(@examples.cube)
  let b = cube.joints[0].body
  let pose : @math.SE3 = {
    p: @math.vec(0.7, 0.3, -0.2),
    r: @math.so3_exp(@math.vec(0.2, -0.3, 0.4)),
  }
  let link : @model.Body = {
    ..b,
    name: "left",
    parent: 0,
    joint: Revolute(@math.vec(1, 2, 3)),
    placement: pose,
  }
  let m = @model.build([
    b,
    link,
    { ..link, name: "right", joint: Revolute(@math.vec(-4, 1, 2)), },
  ])
  let v = [-0.6, 0.7, 0.1, 0.9, 0.4, -0.8, 0.2, 0.3]
  verify(m, m.integrate(m.neutral(), v), v, [
    2, -1, 3, 0.3, -0.4, 0.7, -1.2, 2.5,
  ])
}

///|
test "all 6 joint types satisfy RNEA/CRBA/ABA and TreeCholesky invariants" {
  let in1 = @math.inertia(
    2.0,
    @math.vec(0.1, -0.05, 0.02),
    @math.diagonal(0.15, 0.2, 0.25),
  )
  let in2 = @math.inertia(
    1.2,
    @math.vec(-0.08, 0.06, 0.03),
    @math.diagonal(0.08, 0.1, 0.12),
  )
  let m = @model.build([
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
        p: @math.vec(0.4, 0.1, 0),
        r: @math.so3_exp(@math.vec(0.2, -0.1, 0.3)),
      },
      inertia: in2,
    },
    {
      name: "pris",
      parent: 1,
      joint: Prismatic(@math.vec(1, 0, 0.5)),
      placement: { p: @math.vec(0.2, -0.1, 0.1), r: @math.Quat::identity(), },
      inertia: in2,
    },
    {
      name: "tip",
      parent: 2,
      joint: Fixed,
      placement: { p: @math.vec(0.3, 0, 0), r: @math.Quat::identity(), },
      inertia: @math.massless(),
    },
    {
      name: "planar",
      parent: 0,
      joint: Planar,
      placement: { p: @math.vec(-0.3, 0.2, 0.1), r: @math.Quat::identity(), },
      inertia: in1,
    },
    {
      name: "ball",
      parent: 4,
      joint: Spherical,
      placement: {
        p: @math.vec(0.1, 0.2, 0.25),
        r: @math.so3_exp(@math.vec(-0.2, 0.3, 0.1)),
      },
      inertia: in2,
    },
  ])
  let v = [
    0.4, -0.3, 0.2, 0.5, -0.2, 0.3, -0.7, 0.6, 0.3, -0.4, 0.5, -0.2, 0.4, -0.6,
  ]
  let a = [
    -1.1, 0.8, -0.5, 0.4, -0.9, 0.7, 1.3, -0.8, -0.6, 1.2, -0.4, 0.9, -0.7, 0.5,
  ]
  let q = m.integrate(m.neutral(), v)
  verify(m, q, v, a)
  // Also verify TreeCholesky matches ABA directly on the CRBA mass matrix.
  let d = m.data()
  let tau = @algo.rnea(m, d, q, v, a)
  let bias = @algo.rnea(m, d, q, v, Array::make(m.nv, 0.0))
  let mass = @algo.crba(m, d, q)
  let rhs = Array::makei(m.nv, fn(k) { tau[k] - bias[k] })
  let parents : Array[Int32] = Array::makei(m.nv, fn(k) { m.dof_parents[k] })
  let solved = @math.tree_cholesky(mass, parents).solve(rhs)
  for k in 0..<m.nv {
    near(solved[k], a[k])
  }
}
