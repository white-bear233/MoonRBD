///|
pub(all) struct Vec3 {
  x : Double
  y : Double
  z : Double
}

///|
pub fn vec(x : Double, y : Double, z : Double) -> Vec3 {
  { x, y, z, }
}

///|
pub fn zero() -> Vec3 {
  vec(0, 0, 0)
}

///|
pub fn Vec3::plus(a : Vec3, b : Vec3) -> Vec3 {
  vec(a.x + b.x, a.y + b.y, a.z + b.z)
}

///|
pub fn Vec3::scale(a : Vec3, k : Double) -> Vec3 {
  vec(a.x * k, a.y * k, a.z * k)
}

///|
pub fn Vec3::minus(a : Vec3, b : Vec3) -> Vec3 {
  a.plus(b.scale(-1))
}

///|
pub fn Vec3::dot(a : Vec3, b : Vec3) -> Double {
  a.x * b.x + a.y * b.y + a.z * b.z
}

///|
pub fn Vec3::cross(a : Vec3, b : Vec3) -> Vec3 {
  vec(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x)
}

///|
pub fn Vec3::norm(a : Vec3) -> Double {
  a.dot(a).sqrt()
}

///|
pub fn Vec3::unit(a : Vec3) -> Vec3 raise {
  let n = a.norm()
  guard n.is_finite() && n > 0 else { fail("invalid axis") }
  a.scale(1 / n)
}

///|
pub(all) struct Mat3 {
  row0 : Vec3
  row1 : Vec3
  row2 : Vec3
}

///|
pub fn Mat3::apply(self : Mat3, v : Vec3) -> Vec3 {
  vec(self.row0.dot(v), self.row1.dot(v), self.row2.dot(v))
}

///|
pub fn diagonal(x : Double, y : Double, z : Double) -> Mat3 {
  { row0: vec(x, 0, 0), row1: vec(0, y, 0), row2: vec(0, 0, z), }
}

///|
pub(all) struct Quat {
  x : Double
  y : Double
  z : Double
  w : Double
}

///|
fn Quat::imag(q : Quat) -> Vec3 {
  vec(q.x, q.y, q.z)
}

///|
fn quaternion(v : Vec3, w : Double) -> Quat {
  { x: v.x, y: v.y, z: v.z, w, }
}

///|
pub fn Quat::normalized(q : Quat) -> Quat raise {
  let n = (q.imag().dot(q.imag()) + q.w * q.w).sqrt()
  guard n > 0 && n.is_finite() else { fail("invalid quaternion") }
  quaternion(q.imag().scale(1 / n), q.w / n)
}

///|
pub fn Quat::compose(q : Quat, r : Quat) -> Quat {
  quaternion(
    q.imag().scale(r.w).plus(r.imag().scale(q.w)).plus(q.imag().cross(r.imag())),
    q.w * r.w - q.imag().dot(r.imag()),
  )
}

///|
pub fn Quat::inverse(q : Quat) -> Quat {
  quaternion(q.imag().scale(-1), q.w)
}

///|
pub fn Quat::rotate(q : Quat, v : Vec3) -> Vec3 {
  let t = q.imag().cross(v).scale(2)
  v.plus(t.scale(q.w)).plus(q.imag().cross(t))
}

///|
pub fn so3_exp(v : Vec3) -> Quat {
  let t = v.norm()
  let s = if t < 1.0e-6 { 0.5 - t * t / 48 } else { @trig.sin(t / 2) / t }
  quaternion(v.scale(s), @trig.cos(t / 2))
}

///|
pub fn Quat::log(q : Quat) -> Vec3 {
  let n = q.imag().norm()
  let sign = if q.w < 0 { -1.0 } else { 1.0 }
  if n < 1.0e-12 {
    q.imag().scale(2 * sign)
  } else {
    q.imag().scale(sign * 2 * @trig.atan2(n, q.w.abs()) / n)
  }
}

///|
pub(all) struct SE3 {
  p : Vec3
  r : Quat
}

///|
pub fn identity() -> SE3 {
  { p: zero(), r: quaternion(zero(), 1), }
}

///|
pub fn SE3::compose(a : SE3, b : SE3) -> SE3 {
  { p: a.p.plus(a.r.rotate(b.p)), r: a.r.compose(b.r), }
}

///|
pub fn SE3::inverse(a : SE3) -> SE3 {
  let r = a.r.inverse()
  { r, p: r.rotate(a.p.scale(-1)), }
}

///|
pub fn se3_exp(v : Motion) -> SE3 {
  let w = v.angular
  let t = w.norm()
  let t2 = t * t
  let (a, b) = if t < 1.0e-3 {
    (0.5 - t2 / 24, 1.0 / 6 - t2 / 120)
  } else {
    ((1 - @trig.cos(t)) / t2, (t - @trig.sin(t)) / (t * t2))
  }
  let k = w.cross(v.linear)
  { r: so3_exp(w), p: v.linear.plus(k.scale(a)).plus(w.cross(k).scale(b)), }
}

///|
pub fn SE3::log(x : SE3) -> Motion {
  let w = x.r.log()
  let t = w.norm()
  let k = if t < 1.0e-3 {
    1.0 / 12 + t * t / 720
  } else {
    (1 - t * 0.5 * @trig.cos(t / 2) / @trig.sin(t / 2)) / (t * t)
  }
  let c = w.cross(x.p)
  { linear: x.p.minus(c.scale(0.5)).plus(w.cross(c).scale(k)), angular: w, }
}
