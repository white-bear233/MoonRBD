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

///|
test "all 6 joint types manifold roundtrip integrate/difference/interpolate" {
  let inertia = @math.inertia(
    1.5,
    @math.vec(0.1, 0, 0),
    @math.diagonal(0.2, 0.3, 0.4),
  )
  let m = @model.build([
    {
      name: "root",
      parent: -1,
      joint: FreeFlyer,
      placement: @math.identity(),
      inertia,
    },
    {
      name: "rev",
      parent: 0,
      joint: Revolute(@math.vec(0, 0, 1)),
      placement: { p: @math.vec(0.5, 0, 0), r: @math.Quat::identity(), },
      inertia,
    },
    {
      name: "pris",
      parent: 1,
      joint: Prismatic(@math.vec(1, 0, 0)),
      placement: @math.identity(),
      inertia,
    },
    {
      name: "fix",
      parent: 2,
      joint: Fixed,
      placement: { p: @math.vec(0, 0.2, 0), r: @math.Quat::identity(), },
      inertia: @math.massless(),
    },
    {
      name: "planar",
      parent: 0,
      joint: Planar,
      placement: @math.identity(),
      inertia,
    },
    {
      name: "ball",
      parent: 4,
      joint: Spherical,
      placement: { p: @math.vec(0, 0, 0.3), r: @math.Quat::identity(), },
      inertia,
    },
  ])
  // nq = 7 + 1 + 1 + 0 + 4 + 4 = 17, nv = 6 + 1 + 1 + 0 + 3 + 3 = 14
  assert_true(m.nq == 17 && m.nv == 14)
  let q0 = m.neutral()
  let v1 = [
    0.3, -0.2, 0.5, 0.1, -0.3, 0.4, 0.7, -0.25, 0.4, -0.6, 0.5, 0.2, -0.4, 0.3,
  ]
  let v2 = [
    -0.4, 0.6, -0.1, -0.2, 0.4, -0.3, -0.5, 0.35, -0.2, 0.5, -0.4, -0.3, 0.1, 0.5,
  ]
  let q1 = m.integrate(q0, v1)
  let q2 = m.integrate(q1, v2)
  let diff = m.difference(q1, q2)
  for k in 0..<m.nv {
    assert_true((diff[k] - v2[k]).abs() < 1.0e-12)
  }
  let q_back = m.integrate(q1, diff)
  let err = m.difference(q2, q_back)
  for k in 0..<m.nv {
    assert_true(err[k].abs() < 1.0e-12)
  }
  let mid = m.interpolate(q1, q2, 0.5)
  let d_half = m.difference(q1, mid)
  for k in 0..<m.nv {
    assert_true((d_half[k] - 0.5 * v2[k]).abs() < 1.0e-12)
  }
  // Verify DOF parent tree validity for branch-induced sparsity.
  assert_true(m.dof_parents.length() == m.nv)
  assert_true(m.dof_parents[0] == -1 && m.dof_parents[5] == 4)
  assert_true(m.dof_parents[6] == 5 && m.dof_parents[7] == 6)
  // Planar branch starts at iv=8, parent joint is root (last dof = 5).
  assert_true(m.dof_parents[8] == 5 && m.dof_parents[11] == 10)
}

///|
test "append_model merges kinematic trees, frames and geometries cleanly" {
  let inertia = @math.inertia(1.0, @math.zero(), @math.diagonal(0.1, 0.1, 0.1))
  let arm = @model.build_full(
    [
      {
        name: "base",
        parent: -1,
        joint: Fixed,
        placement: @math.identity(),
        inertia: @math.massless(),
      },
      {
        name: "link1",
        parent: 0,
        joint: Revolute(@math.vec(0, 0, 1)),
        placement: @math.identity(),
        inertia,
      },
    ],
    frames=[
      {
        name: "tcp",
        parent_joint: 1,
        placement: { p: @math.vec(1, 0, 0), r: @math.Quat::identity(), },
        kind: Operational,
      },
    ],
  )
  let cube = @model.build_full(
    [
      {
        name: "cube",
        parent: -1,
        joint: FreeFlyer,
        placement: { p: @math.vec(0.5, 0, 0.1), r: @math.Quat::identity(), },
        inertia,
      },
    ],
    geoms=[
      {
        name: "cube_box",
        parent_joint: 0,
        placement: @math.identity(),
        shape: Box(@math.vec(0.05, 0.05, 0.05)),
        role: Both,
        material: @model.ContactMaterial::default(),
        rgba: (0.8, 0.3, 0.2, 1.0),
      },
    ],
  )
  let scene = arm.append_model(cube, -1, @math.identity(), prefix="obj_")
  assert_true(scene.nq == 8 && scene.nv == 7)
  assert_true(scene.find_joint("obj_cube") is Some(2))
  assert_true(scene.find_frame("tcp") is Some(_))
  assert_true(scene.geoms.length() == 1 && scene.geoms[0].parent_joint == 2)
  assert_true(scene.data().frame_world.length() == scene.frames.length())
}
