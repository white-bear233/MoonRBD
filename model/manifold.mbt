///|
pub fn Model::neutral(m : Model) -> Array[Double] {
  let q = Array::make(m.nq, 0.0)
  for j in m.joints {
    match j.body.joint {
      Planar => q[j.iq + 2] = 1.0
      Spherical => q[j.iq + 3] = 1.0
      FreeFlyer => q[j.iq + 6] = 1.0
      _ => ()
    }
  }
  q
}

///|
pub fn triplet(a : Array[Double], i : Int32) -> @math.Vec3 {
  @math.vec(a[i], a[i + 1], a[i + 2])
}

///|
fn rotation(q : Array[Double], i : Int32) -> @math.Quat {
  { x: q[i], y: q[i + 1], z: q[i + 2], w: q[i + 3], }
}

///|
fn save(q : Array[Double], i : Int32, r : @math.Quat) -> Unit {
  q[i] = r.x
  q[i + 1] = r.y
  q[i + 2] = r.z
  q[i + 3] = r.w
}

///|
fn normalize_cs(c : Double, s : Double) -> (Double, Double) raise {
  let n = (c * c + s * s).sqrt()
  guard n > 0 && n.is_finite() else { fail("invalid planar orientation") }
  (c / n, s / n)
}

///|
pub fn Model::normalize(m : Model, q : Array[Double]) -> Array[Double] raise {
  guard q.length() == m.nq else { fail("invalid configuration dimension") }
  let out = q.copy()
  for j in m.joints {
    match j.body.joint {
      Planar => {
        let (c, s) = normalize_cs(q[j.iq + 2], q[j.iq + 3])
        out[j.iq + 2] = c
        out[j.iq + 3] = s
      }
      Spherical => save(out, j.iq, rotation(q, j.iq).normalized())
      FreeFlyer => save(out, j.iq + 3, rotation(q, j.iq + 3).normalized())
      _ => ()
    }
  }
  out
}

///|
fn joint_delta_pose(j : Joint, q : Array[Double]) -> @math.SE3 raise {
  match j.body.joint {
    Fixed => @math.identity()
    Revolute(axis) =>
      { p: @math.zero(), r: @math.so3_exp(axis.scale(q[j.iq])), }
    Prismatic(axis) => { p: axis.scale(q[j.iq]), r: @math.Quat::identity(), }
    Planar => {
      let (c, s) = normalize_cs(q[j.iq + 2], q[j.iq + 3])
      let theta = @trig.atan2(s, c)
      {
        p: @math.vec(q[j.iq], q[j.iq + 1], 0),
        r: @math.so3_exp(@math.vec(0, 0, theta)),
      }
    }
    Spherical => { p: @math.zero(), r: rotation(q, j.iq).normalized(), }
    FreeFlyer => { p: triplet(q, j.iq), r: rotation(q, j.iq + 3).normalized(), }
  }
}

///|
pub fn Joint::pose(j : Joint, q : Array[Double]) -> @math.SE3 raise {
  j.body.placement.compose(joint_delta_pose(j, q))
}

///|
pub fn Joint::motion(j : Joint, v : Array[Double]) -> @math.Motion {
  match j.body.joint {
    Fixed => zero_motion()
    Revolute(axis) => { linear: @math.zero(), angular: axis.scale(v[j.iv]), }
    Prismatic(axis) => { linear: axis.scale(v[j.iv]), angular: @math.zero(), }
    Planar =>
      {
        linear: @math.vec(v[j.iv], v[j.iv + 1], 0),
        angular: @math.vec(0, 0, v[j.iv + 2]),
      }
    Spherical => { linear: @math.zero(), angular: triplet(v, j.iv), }
    FreeFlyer => { linear: triplet(v, j.iv), angular: triplet(v, j.iv + 3), }
  }
}

///|
/// Right-trivialized manifold integration; tangent components are body-local.
pub fn Model::integrate(
  m : Model,
  q : Array[Double],
  step : Array[Double],
) -> Array[Double] raise {
  guard step.length() == m.nv else { fail("invalid tangent dimension") }
  let out = m.normalize(q)
  for j in m.joints {
    let i = j.iq
    match j.body.joint {
      Fixed => ()
      Revolute(_) | Prismatic(_) => out[i] += step[j.iv]
      Planar => {
        let cur = joint_delta_pose(j, out)
        let next = cur.compose(@math.se3_exp(j.motion(step)))
        let theta = next.r.log().z
        out[i] = next.p.x
        out[i + 1] = next.p.y
        out[i + 2] = @trig.cos(theta)
        out[i + 3] = @trig.sin(theta)
      }
      Spherical => {
        let next_r = rotation(out, i)
          .compose(@math.so3_exp(triplet(step, j.iv)))
          .normalized()
        save(out, i, next_r)
      }
      FreeFlyer => {
        let x : @math.SE3 = { p: triplet(out, i), r: rotation(out, i + 3), }
        let next = x.compose(@math.se3_exp(j.motion(step)))
        out[i] = next.p.x
        out[i + 1] = next.p.y
        out[i + 2] = next.p.z
        save(out, i + 3, next.r.normalized())
      }
    }
  }
  out
}

///|
/// Right-trivialized tangent difference v such that integrate(q1, v) == q2.
pub fn Model::difference(
  m : Model,
  q1 : Array[Double],
  q2 : Array[Double],
) -> Array[Double] raise {
  let n1 = m.normalize(q1)
  let n2 = m.normalize(q2)
  let v = Array::make(m.nv, 0.0)
  for j in m.joints {
    let i = j.iq
    let iv = j.iv
    match j.body.joint {
      Fixed => ()
      Revolute(_) | Prismatic(_) => v[iv] = n2[i] - n1[i]
      Planar => {
        let x1 = joint_delta_pose(j, n1)
        let x2 = joint_delta_pose(j, n2)
        let d = x1.inverse().compose(x2).log()
        v[iv] = d.linear.x
        v[iv + 1] = d.linear.y
        v[iv + 2] = d.angular.z
      }
      Spherical => {
        let r1 = rotation(n1, i)
        let r2 = rotation(n2, i)
        let w = r1.inverse().compose(r2).log()
        v[iv] = w.x
        v[iv + 1] = w.y
        v[iv + 2] = w.z
      }
      FreeFlyer => {
        let x1 = joint_delta_pose(j, n1)
        let x2 = joint_delta_pose(j, n2)
        let d = x1.inverse().compose(x2).log()
        v[iv] = d.linear.x
        v[iv + 1] = d.linear.y
        v[iv + 2] = d.linear.z
        v[iv + 3] = d.angular.x
        v[iv + 4] = d.angular.y
        v[iv + 5] = d.angular.z
      }
    }
  }
  v
}

///|
/// Geodesic manifold interpolation between q1 (alpha=0) and q2 (alpha=1).
pub fn Model::interpolate(
  m : Model,
  q1 : Array[Double],
  q2 : Array[Double],
  alpha : Double,
) -> Array[Double] raise {
  guard alpha.is_finite() else { fail("non-finite interpolation parameter") }
  let d = m.difference(q1, q2)
  let step = Array::makei(m.nv, fn(k) { d[k] * alpha })
  m.integrate(q1, step)
}
