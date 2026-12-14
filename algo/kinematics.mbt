///|
/// Populate world poses and body-local spatial velocities and accelerations.
/// Omitting velocity computes order zero. Omitting acceleration sets qdd to zero.
pub fn forward_kinematics(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v? : Array[Double],
  a? : Array[Double],
) -> Unit raise {
  let n = m.joints.length()
  guard d.world.length() == n &&
    d.relative.length() == n &&
    d.velocity.length() == n &&
    d.acceleration.length() == n else {
    fail("incompatible Data")
  }
  guard q.length() == m.nq &&
    (match v {
      Some(x) => x.length() == m.nv
      None => a is None
    }) &&
    (match a {
      Some(x) => x.length() == m.nv
      None => true
    }) else {
    fail("invalid FK dimensions or order")
  }
  for i in 0..<n {
    let j = m.joints[i]
    let p = j.body.parent
    let x = j.pose(q)
    d.relative[i] = x
    d.world[i] = if p < 0 { x } else { d.world[p].compose(x) }
    let parent_v = if p < 0 {
      @model.zero_motion()
    } else {
      x.inverse().act_motion(d.velocity[p])
    }
    let vj = match v {
      None => @model.zero_motion()
      Some(s) => j.motion(s)
    }
    d.velocity[i] = parent_v.plus(vj)
    let parent_a = if p < 0 {
      @model.zero_motion()
    } else {
      x.inverse().act_motion(d.acceleration[p])
    }
    let aj = match a {
      None => @model.zero_motion()
      Some(s) => j.motion(s)
    }
    d.acceleration[i] = parent_a.plus(d.velocity[i].cross(vj)).plus(aj)
  }
}

///|
pub fn gravity() -> @math.Vec3 {
  @math.vec(0, 0, -9.81)
}

///|
fn flat(a : @math.Vec3, b : @math.Vec3) -> Array[Double] {
  [a.x, a.y, a.z, b.x, b.y, b.z]
}

///|
fn spatial(x : Array[Double]) -> @math.Motion {
  { linear: @model.triplet(x, 0), angular: @model.triplet(x, 3), }
}

///|
fn basis(k : Int32) -> @math.Motion {
  spatial(Array::makei(6, fn(i) { if i == k { 1 } else { 0 } }))
}

///|
/// Columns of the motion transform parent -> child.
fn transform(pose : @math.SE3) -> @math.DenseMat {
  let inv = pose.inverse()
  let cols = Array::makei(6, fn(k) {
    let v = inv.act_motion(basis(k))
    flat(v.linear, v.angular)
  })
  @math.matrix(6, 6, fn(i, j) { cols[j][i] })
}

///|
fn tensor(body : @math.Inertia) -> @math.DenseMat {
  let cols = Array::makei(6, fn(k) {
    let h = body.apply(basis(k))
    flat(h.f, h.tau)
  })
  @math.matrix(6, 6, fn(i, j) { cols[j][i] })
}

///|
fn subspace(j : @model.Joint) -> @math.DenseMat {
  match j.body.joint {
    Fixed => @math.matrix(6, 0, fn(_, _) { 0 })
    Revolute(w) => {
      let v = flat(@math.zero(), w)
      @math.matrix(6, 1, fn(i, _) { v[i] })
    }
    Prismatic(u) => {
      let v = flat(u, @math.zero())
      @math.matrix(6, 1, fn(i, _) { v[i] })
    }
    Planar =>
      @math.matrix(6, 3, fn(i, k) {
        if (i == 0 && k == 0) || (i == 1 && k == 1) || (i == 5 && k == 2) {
          1.0
        } else {
          0.0
        }
      })
    Spherical =>
      @math.matrix(6, 3, fn(i, k) { if i == k + 3 { 1.0 } else { 0.0 } })
    FreeFlyer => @math.matrix(6, 6, fn(i, k) { if i == k { 1 } else { 0 } })
  }
}

///|
fn add_into(dst : @math.DenseMat, src : @math.DenseMat) -> Unit {
  for i in 0..<dst.rows {
    for j in 0..<dst.cols {
      dst.put(i, j, dst.at(i, j) + src.at(i, j))
    }
  }
}
