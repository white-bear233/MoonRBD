///|
pub fn Model::neutral(m : Model) -> Array[Double] {
  let q = Array::make(m.nq, 0.0)
  for j in m.joints {
    if j.body.joint is FreeFlyer {
      q[j.iq + 6] = 1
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
pub fn Model::normalize(m : Model, q : Array[Double]) -> Array[Double] raise {
  guard q.length() == m.nq else { fail("invalid configuration dimension") }
  let out = q.copy()
  for j in m.joints {
    if j.body.joint is FreeFlyer {
      save(out, j.iq + 3, rotation(q, j.iq + 3).normalized())
    }
  }
  out
}

///|
pub fn Joint::pose(j : Joint, q : Array[Double]) -> @math.SE3 raise {
  let delta : @math.SE3 = match j.body.joint {
    Fixed => @math.identity()
    Revolute(axis) =>
      { p: @math.zero(), r: @math.so3_exp(axis.scale(q[j.iq])), }
    FreeFlyer => { p: triplet(q, j.iq), r: rotation(q, j.iq + 3).normalized(), }
  }
  j.body.placement.compose(delta)
}

///|
pub fn Joint::motion(j : Joint, v : Array[Double]) -> @math.Motion {
  match j.body.joint {
    Fixed => zero_motion()
    Revolute(axis) => { linear: @math.zero(), angular: axis.scale(v[j.iv]), }
    FreeFlyer => { linear: triplet(v, j.iv), angular: triplet(v, j.iv + 3), }
  }
}

///|
/// Right-trivialized increment; free-flyer tangent components are body-local.
pub fn Model::integrate(
  m : Model,
  q : Array[Double],
  step : Array[Double],
) -> Array[Double] raise {
  guard step.length() == m.nv else { fail("invalid tangent dimension") }
  let out = m.normalize(q)
  for j in m.joints {
    match j.body.joint {
      Fixed => ()
      Revolute(_) => out[j.iq] += step[j.iv]
      FreeFlyer => {
        let i = j.iq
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
