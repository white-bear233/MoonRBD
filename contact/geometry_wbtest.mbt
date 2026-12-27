///|
fn test_pose(x : Double, y : Double, z : Double) -> @math.SE3 {
  { ..@math.identity(), p: @math.vec(x, y, z), }
}

///|
fn pair_points(
  a : @model.GeometryShape,
  pa : @math.SE3,
  b : @model.GeometryShape,
  pb : @math.SE3,
  margin~ : Double = 0.0,
) -> Array[ContactPoint] {
  let result = []
  detect_pair(
    2,
    7,
    0,
    1,
    collision_shape(a),
    pa,
    collision_shape(b),
    pb,
    margin,
    0.65,
    result,
  )
  result
}

///|
fn check_point(c : ContactPoint) -> Unit raise {
  assert_true(c.geom_a == 2 && c.geom_b == 7 && c.body_a == 0 && c.body_b == 1)
  assert_true(c.point.norm().is_finite() && c.signed_distance.is_finite())
  assert_true((c.normal.norm() - 1.0).abs() < 1.0e-10)
  assert_true(c.tangent1.dot(c.normal).abs() < 1.0e-10)
  assert_true(c.tangent1.cross(c.tangent2).minus(c.normal).norm() < 1.0e-10)
}

///|
test "finite cylinder side, cap, rim and interior return physical distances" {
  let cyl : @model.GeometryShape = Cylinder(1, 2)
  let zero = @math.identity()
  for
    item in [
      (1.2, 0.0, -0.3),
      (0.0, 2.25, -0.25),
      (1.3, 2.4, 0.0),
      (0.4, 0.0, -1.1),
      (0.0, 1.8, -0.7),
    ] {
    let p = test_pose(item.0, 0, item.1)
    let forward = pair_points(cyl, zero, Sphere(0.5), p, margin=1.0e-10)
    let reverse = pair_points(Sphere(0.5), p, cyl, zero, margin=1.0e-10)
    assert_true(forward.length() == 1 && reverse.length() == 1)
    check_point(forward[0])
    check_point(reverse[0])
    assert_true((forward[0].signed_distance - item.2).abs() < 1.0e-10)
    assert_true(forward[0].normal.plus(reverse[0].normal).norm() < 1.0e-12)
    assert_true(forward[0].point.minus(reverse[0].point).norm() < 1.0e-12)
  }
  assert_true(
    pair_points(cyl, zero, Sphere(0.5), test_pose(0, 0, 2.51)).is_empty(),
  )
}

///|
test "edge crossings, capsule between sample points, and flat cylinder caps" {
  let a : @model.GeometryShape = Box(@math.vec(1, 0.05, 0.04))
  let b : @model.GeometryShape = Box(@math.vec(0.08, 1, 0.04))
  let origin = @math.identity()
  for dz in [0.07, 0.08, 0.0805] {
    let cs = pair_points(a, origin, b, test_pose(0, 0, dz), margin=0.001)
    assert_true(cs.length() == 1)
    check_point(cs[0])
    assert_true((cs[0].signed_distance - (dz - 0.08)).abs() < 1.0e-8)
    assert_true(cs[0].normal.z > 0.999)
  }
  let box : @model.GeometryShape = Box(@math.vec(0.02, 0.02, 0.02))
  let side = test_pose(0.045, 0, 0.5)
  for
    cs in [
      pair_points(box, side, Capsule(0.03, 1), origin),
      pair_points(Capsule(0.03, 1), origin, box, side),
    ] {
    assert_true(cs.length() == 1)
    check_point(cs[0])
    assert_true((cs[0].signed_distance + 0.005).abs() < 1.0e-6)
  }
  // The old end-sphere approximation hit this box above a flat cap.
  assert_true(
    pair_points(Cylinder(0.2, 0.5), origin, box, test_pose(0, 0, 0.55)).is_empty(),
  )
  assert_true(
    pair_points(box, test_pose(0, 0, 0.51), Cylinder(0.2, 0.5), origin).length() ==
    1,
  )
}

///|
test "tilted support points and reversed plane contacts" {
  let n = @math.vec(1, 2, 3).unit()
  let p : @model.GeometryShape = Plane(n)
  let origin = @math.identity()
  let ell : @model.GeometryShape = Ellipsoid(@math.vec(1, 2, 3))
  let c = pair_points(p, origin, ell, origin)[0]
  let radius = (n.x * n.x + 4 * n.y * n.y + 9 * n.z * n.z).sqrt()
  let witness = @math.vec(-n.x, -4 * n.y, -9 * n.z).scale(1.0 / radius)
  assert_true(
    c.point.minus(witness.plus(n.scale(0.5 * radius))).norm() < 1.0e-9,
  )
  let h = (n.x * n.x + n.y * n.y).sqrt() + n.z
  let pose : @math.SE3 = { ..origin, p: n.scale(h - 0.0001), }
  let rim = pair_points(Cylinder(1, 1), pose, p, origin)
  assert_true(
    rim.length() == 1 && (rim[0].signed_distance + 0.0001).abs() < 1.0e-9,
  )
  let shapes : Array[@model.GeometryShape] = [
    Sphere(1),
    Box(@math.vec(1, 1, 1)),
    Capsule(0.4, 1),
    Cylinder(1, 1),
    ell,
    Mesh("unloaded", @math.vec(1, 2, 3)),
  ]
  for s in shapes {
    let a = pair_points(s, origin, p, origin)
    let b = pair_points(p, origin, s, origin)
    assert_true(!a.is_empty() && a.length() == b.length())
    for i in 0..<a.length() {
      check_point(a[i])
      assert_true(a[i].normal.plus(b[i].normal).norm() < 1.0e-10)
    }
  }
  assert_true(pair_points(p, origin, p, origin).is_empty())
}

///|
fn geometry_rng(seed : Int32) -> () -> Double {
  let mut state = seed
  () => {
    state = (state * 48271 + 1) % 32749
    state.to_double() / 32749.0
  }
}

///|
test "seed 1227: cylinder and sphere distances are invariant under rigid transforms" {
  let rand = geometry_rng(1227)
  for i in 0..<240 {
    let r = rand() + 0.02
    let h = rand() + 0.03
    let rb = rand() * 0.3 + 0.01
    let pose : @math.SE3 = {
      p: @math.vec(rand(), rand(), rand()),
      r: @math.so3_exp(@math.vec(rand() * 5, rand() * 4, rand() * 3)),
    }
    let offset = @math.vec(2 * rand() - 1, 2 * rand() - 1, 2 * rand() - 1)
    let radial = (offset.x * offset.x + offset.y * offset.y).sqrt() - r
    let axial = offset.z.abs() - h
    let x = radial.max(0)
    let y = axial.max(0)
    let expected = (x * x + y * y).sqrt() + radial.max(axial).min(0) - rb
    let other : @math.SE3 = { ..pose, p: pose.act_point(offset), }
    let cs = pair_points(Cylinder(r, h), pose, Sphere(rb), other, margin=0.005)
    guard cs.is_empty() == (expected > 0.005) else {
      fail("case \{i}: wrong contact classification")
    }
    if !cs.is_empty() {
      check_point(cs[0])
      assert_true((cs[0].signed_distance - expected).abs() < 1.0e-9)
    }
  }
}

///|
test "seed 2026: all 25 ordered shape pairs intersect inside their inscribed balls and separate outside" {
  let rand = geometry_rng(2026)
  let shapes : Array[@model.GeometryShape] = [
    Sphere(0.25),
    Capsule(0.14, 0.27),
    Cylinder(0.18, 0.25),
    Ellipsoid(@math.vec(0.15, 0.24, 0.31)),
    Box(@math.vec(0.22, 0.17, 0.25)),
  ]
  for i in 0..<shapes.length() {
    for j in 0..<shapes.length() {
      for k in 0..<8 {
        let a = shapes[i]
        let b = shapes[j]
        let p : @math.SE3 = {
          p: @math.zero(),
          r: @math.so3_exp(@math.vec(rand() * 4, rand() * 5, rand() * 3)),
        }
        let dir = @math.vec(rand() - 0.5, rand() - 0.5, rand() - 0.5).unit()
        let q : @math.SE3 = {
          p: dir.scale(0.23),
          r: @math.so3_exp(@math.vec(rand() * 5, rand() * 4, rand() * 2)),
        }
        let points = pair_points(a, p, b, q)
        guard !points.is_empty() else {
          fail("missed pair \{i},\{j} sample \{k}")
        }
        for c in points {
          check_point(c)
          assert_true(c.signed_distance <= 1.0e-9)
        }
        let far = { ..q, p: dir.scale(1.1), }
        assert_true(pair_points(a, p, b, far).is_empty())
      }
    }
  }
}

///|
test "seed 811: independent axial and radial distance checks for parallel cylinders" {
  let rand = geometry_rng(811)
  for i in 0..<80 {
    let x = 0.2 + rand() * 0.42
    let z = rand() * 0.8
    let dr = x - 0.5
    let dz = z - 0.6
    let gap = if dr > 0 && dz > 0 {
      (dr * dr + dz * dz).sqrt()
    } else {
      dr.max(dz)
    }
    let pts = pair_points(
      Cylinder(0.2, 0.4),
      @math.identity(),
      Cylinder(0.3, 0.2),
      test_pose(x, 0, z),
      margin=0.02,
    )
    guard pts.is_empty() == (gap > 0.02) else {
      fail("wrong cylinder classification \{i}")
    }
    if !pts.is_empty() {
      check_point(pts[0])
      guard (pts[0].signed_distance - gap).abs() < 1.0e-6 else {
        fail("case \{i}: \{pts[0].signed_distance} vs \{gap}")
      }
    }
  }
}
