///|
test "SE3 logarithm, exponential, inverse actions and wrench power invariance" {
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
  let v_rt = x.act_inv_motion(x.act_motion(v))
  assert_true(v_rt.linear.minus(v.linear).norm() < 1.0e-12)
  assert_true(v_rt.angular.minus(v.angular).norm() < 1.0e-12)
  let f_rt = x.act_inv_force(x.act_force(f))
  assert_true(f_rt.f.minus(f.f).norm() < 1.0e-12)
  assert_true(f_rt.tau.minus(f.tau).norm() < 1.0e-12)
  // Verify 6x6 adjoint and dual adjoint matrices match act_motion / act_force.
  let vm = x.adjoint_matrix().apply(v.to_array())
  let va = x.act_motion(v).to_array()
  let fm = x.dual_adjoint_matrix().apply(f.to_array())
  let fa = x.act_force(f).to_array()
  for k in 0..<6 {
    assert_true((vm[k] - va[k]).abs() < 1.0e-12)
    assert_true((fm[k] - fa[k]).abs() < 1.0e-12)
  }
}

///|
test "Euler, xyaxes, zaxis and rotation matrix quaternion conversions" {
  let q = @math.Quat::from_euler("xyz", @math.vec(0.3, -0.4, 0.7))
  let rot = @math.Mat3::from_quat(q)
  let q_back = rot.to_quat()
  let p = @math.vec(1.2, -0.5, 2.3)
  assert_true(q.rotate(p).minus(rot.apply(p)).norm() < 1.0e-12)
  assert_true(q.rotate(p).minus(q_back.rotate(p)).norm() < 1.0e-12)
  // Intrinsic zyx(a,b,c) == extrinsic XYZ(c,b,a).
  let q_in = @math.Quat::from_euler("zyx", @math.vec(0.5, -0.2, 0.9))
  let q_ex = @math.Quat::from_euler("XYZ", @math.vec(0.9, -0.2, 0.5))
  assert_true(q_in.rotate(p).minus(q_ex.rotate(p)).norm() < 1.0e-12)
  let q_xy = @math.Quat::from_xyaxes(@math.vec(0, 2, 0), @math.vec(-3, 0, 0))
  assert_true(
    q_xy.rotate(@math.vec(1, 0, 0)).minus(@math.vec(0, 1, 0)).norm() < 1.0e-12,
  )
  assert_true(
    q_xy.rotate(@math.vec(0, 0, 1)).minus(@math.vec(0, 0, 1)).norm() < 1.0e-12,
  )
  let target_z = @math.vec(1, 2, -3).unit()
  let q_z = @math.Quat::from_zaxis(target_z)
  assert_true(q_z.rotate(@math.vec(0, 0, 1)).minus(target_z).norm() < 1.0e-12)
}

///|
test "parallel axis, inertia triangle inequality, merging and act_inertia" {
  let body = @math.inertia(2, @math.vec(1, 0, 0), @math.diagonal(1, 2, 3))
  let h = body.apply({ linear: @math.zero(), angular: @math.vec(0, 0, 1), })
  assert_true(h.tau.z == 5 && h.f.y == 2)
  // Negative eigenvalue rejected.
  assert_true(
    (Some(@math.inertia(1, @math.zero(), @math.diagonal(1, -1, 1))) catch {
      _ => None
    })
    is None,
  )
  // Unphysical triangle inequality violation (1 + 1 < 10) rejected.
  assert_true(
    (Some(@math.inertia(1, @math.zero(), @math.diagonal(1, 1, 10))) catch {
      _ => None
    })
    is None,
  )
  // Verify Inertia::to_matrix, SE3::act_inertia, and Inertia::plus.
  let b2 = @math.inertia(
    1.5,
    @math.vec(-0.3, 0.4, 0.2),
    @math.diagonal(0.4, 0.5, 0.6),
  )
  let merged = body.plus(b2)
  let v : @math.Motion = {
    linear: @math.vec(0.7, -1.1, 0.4),
    angular: @math.vec(-0.2, 0.5, 0.9),
  }
  let f_sum = body.apply(v).plus(b2.apply(v))
  let f_merged = merged.apply(v)
  assert_true(f_sum.f.minus(f_merged.f).norm() < 1.0e-12)
  assert_true(f_sum.tau.minus(f_merged.tau).norm() < 1.0e-12)
  let mat_h = merged.to_matrix().apply(v.to_array())
  let merged_arr = f_merged.to_array()
  for k in 0..<6 {
    assert_true((mat_h[k] - merged_arr[k]).abs() < 1.0e-12)
  }
  let x = @math.se3_exp(v)
  let acted = x.act_inertia(body)
  let lhs = acted.apply(v)
  let rhs = x.act_force(body.apply(x.act_inv_motion(v)))
  assert_true(lhs.f.minus(rhs.f).norm() < 1.0e-12)
  assert_true(lhs.tau.minus(rhs.tau).norm() < 1.0e-12)
}

///|
test "dense Cholesky and Featherstone O(n d^2) tree-sparse Cholesky" {
  let m = @math.matrix(2, 2, fn(i, j) { if i == j { 3 } else { 1 } })
  let x = m.cholesky().solve_factor([4, 8])
  let b = m.apply(x)
  assert_true((b[0] - 4).abs() < 1.0e-12 && (b[1] - 8).abs() < 1.0e-12)
  // Branched tree: 0 -> 1 -> 2 and 0 -> 3 -> 4 (no coupling between {1,2} and {3,4}).
  let parents : Array[Int32] = [-1, 0, 1, 0, 3]
  let l_true = @math.DenseMat::identity(5)
  l_true.put(1, 0, 0.4)
  l_true.put(2, 1, -0.3)
  l_true.put(2, 0, 0.2)
  l_true.put(3, 0, -0.5)
  l_true.put(4, 3, 0.6)
  l_true.put(4, 0, 0.1)
  let d_true = @math.matrix(5, 5, fn(i, j) {
    if i == j {
      (i + 2).to_double()
    } else {
      0.0
    }
  })
  let spd = l_true.transpose().mul(d_true).mul(l_true)
  let tc = @math.tree_cholesky(spd, parents)
  let rhs = [1.5, -2.0, 0.7, 3.1, -0.4]
  let sol_tree = tc.solve(rhs)
  let sol_dense = spd.cholesky().solve_factor(rhs)
  for i in 0..<5 {
    assert_true((sol_tree[i] - sol_dense[i]).abs() < 1.0e-12)
  }
  let inv = tc.inverse()
  let prod = spd.mul(inv)
  for i in 0..<5 {
    for j in 0..<5 {
      let target = if i == j { 1.0 } else { 0.0 }
      assert_true((prod.at(i, j) - target).abs() < 1.0e-12)
    }
  }
}
