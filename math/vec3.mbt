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
pub fn Vec3::neg(a : Vec3) -> Vec3 {
  vec(-a.x, -a.y, -a.z)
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
pub fn Mat3::identity() -> Mat3 {
  diagonal(1, 1, 1)
}

///|
pub fn Mat3::zero() -> Mat3 {
  diagonal(0, 0, 0)
}

///|
pub fn Mat3::from_rows(row0 : Vec3, row1 : Vec3, row2 : Vec3) -> Mat3 {
  { row0, row1, row2, }
}

///|
pub fn Mat3::from_cols(c0 : Vec3, c1 : Vec3, c2 : Vec3) -> Mat3 {
  {
    row0: vec(c0.x, c1.x, c2.x),
    row1: vec(c0.y, c1.y, c2.y),
    row2: vec(c0.z, c1.z, c2.z),
  }
}

///|
pub fn Mat3::apply(self : Mat3, v : Vec3) -> Vec3 {
  vec(self.row0.dot(v), self.row1.dot(v), self.row2.dot(v))
}

///|
pub fn Mat3::transpose(self : Mat3) -> Mat3 {
  {
    row0: vec(self.row0.x, self.row1.x, self.row2.x),
    row1: vec(self.row0.y, self.row1.y, self.row2.y),
    row2: vec(self.row0.z, self.row1.z, self.row2.z),
  }
}

///|
pub fn Mat3::add(a : Mat3, b : Mat3) -> Mat3 {
  {
    row0: a.row0.plus(b.row0),
    row1: a.row1.plus(b.row1),
    row2: a.row2.plus(b.row2),
  }
}

///|
pub fn Mat3::sub(a : Mat3, b : Mat3) -> Mat3 {
  {
    row0: a.row0.minus(b.row0),
    row1: a.row1.minus(b.row1),
    row2: a.row2.minus(b.row2),
  }
}

///|
pub fn Mat3::scale(self : Mat3, k : Double) -> Mat3 {
  {
    row0: self.row0.scale(k),
    row1: self.row1.scale(k),
    row2: self.row2.scale(k),
  }
}

///|
pub fn Mat3::mul(a : Mat3, b : Mat3) -> Mat3 {
  let bt = b.transpose()
  {
    row0: vec(a.row0.dot(bt.row0), a.row0.dot(bt.row1), a.row0.dot(bt.row2)),
    row1: vec(a.row1.dot(bt.row0), a.row1.dot(bt.row1), a.row1.dot(bt.row2)),
    row2: vec(a.row2.dot(bt.row0), a.row2.dot(bt.row1), a.row2.dot(bt.row2)),
  }
}

///|
pub fn Mat3::trace(self : Mat3) -> Double {
  self.row0.x + self.row1.y + self.row2.z
}

///|
pub fn Mat3::det(self : Mat3) -> Double {
  self.row0.dot(self.row1.cross(self.row2))
}

///|
pub fn diagonal(x : Double, y : Double, z : Double) -> Mat3 {
  { row0: vec(x, 0, 0), row1: vec(0, y, 0), row2: vec(0, 0, z), }
}

///|
pub fn skew(v : Vec3) -> Mat3 {
  { row0: vec(0, -v.z, v.y), row1: vec(v.z, 0, -v.x), row2: vec(-v.y, v.x, 0), }
}

///|
pub fn outer(a : Vec3, b : Vec3) -> Mat3 {
  { row0: b.scale(a.x), row1: b.scale(a.y), row2: b.scale(a.z), }
}

///|
/// Cyclic Jacobi eigensolver for a finite symmetric 3x3 matrix.
/// Returns sorted eigenvalues (l0 <= l1 <= l2).
pub fn Mat3::symmetric_eigenvalues(self : Mat3) -> Vec3 raise {
  let a01 = self.row0.y
  let a02 = self.row0.z
  let a12 = self.row1.z
  guard self.row0.norm().is_finite() &&
    self.row1.norm().is_finite() &&
    self.row2.norm().is_finite() else {
    fail("non-finite 3x3 matrix")
  }
  guard (a01 - self.row1.x).abs() <= 1.0e-12 * (1 + a01.abs()) &&
    (a02 - self.row2.x).abs() <= 1.0e-12 * (1 + a02.abs()) &&
    (a12 - self.row2.y).abs() <= 1.0e-12 * (1 + a12.abs()) else {
    fail("expected symmetric 3x3 matrix")
  }
  let a = [
    self.row0.x,
    0.5 * (a01 + self.row1.x),
    0.5 * (a02 + self.row2.x),
    0.5 * (a01 + self.row1.x),
    self.row1.y,
    0.5 * (a12 + self.row2.y),
    0.5 * (a02 + self.row2.x),
    0.5 * (a12 + self.row2.y),
    self.row2.z,
  ]
  for _ in 0..<24 {
    let mut max_off = 0.0
    let mut p = 0
    let mut q = 1
    for pair in [(0, 1), (0, 2), (1, 2)] {
      let v = a[pair.0 * 3 + pair.1].abs()
      if v > max_off {
        max_off = v
        p = pair.0
        q = pair.1
      }
    }
    if max_off <= 1.0e-15 {
      break
    }
    let app = a[p * 3 + p]
    let aqq = a[q * 3 + q]
    let apq = a[p * 3 + q]
    let tau = (aqq - app) / (2 * apq)
    let t = if tau >= 0 {
      1.0 / (tau + (1.0 + tau * tau).sqrt())
    } else {
      -1.0 / (-tau + (1.0 + tau * tau).sqrt())
    }
    let c = 1.0 / (1.0 + t * t).sqrt()
    let s = t * c
    let r = 3 - p - q
    let arp = a[r * 3 + p]
    let arq = a[r * 3 + q]
    a[p * 3 + p] = app - t * apq
    a[q * 3 + q] = aqq + t * apq
    a[p * 3 + q] = 0
    a[q * 3 + p] = 0
    let nrp = c * arp - s * arq
    let nrq = s * arp + c * arq
    a[r * 3 + p] = nrp
    a[p * 3 + r] = nrp
    a[r * 3 + q] = nrq
    a[q * 3 + r] = nrq
  }
  let mut e0 = a[0]
  let mut e1 = a[4]
  let mut e2 = a[8]
  if e0 > e1 {
    let tmp = e0
    e0 = e1
    e1 = tmp
  }
  if e1 > e2 {
    let tmp = e1
    e1 = e2
    e2 = tmp
  }
  if e0 > e1 {
    let tmp = e0
    e0 = e1
    e1 = tmp
  }
  vec(e0, e1, e2)
}

///|
pub(all) struct Quat {
  x : Double
  y : Double
  z : Double
  w : Double
}

///|
pub fn Quat::identity() -> Quat {
  { x: 0, y: 0, z: 0, w: 1, }
}

///|
pub fn Quat::from_xyzw(x : Double, y : Double, z : Double, w : Double) -> Quat {
  { x, y, z, w, }
}

///|
pub fn Quat::from_wxyz(w : Double, x : Double, y : Double, z : Double) -> Quat {
  { x, y, z, w, }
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
pub fn Mat3::from_quat(q : Quat) -> Mat3 {
  Mat3::from_cols(
    q.rotate(vec(1, 0, 0)),
    q.rotate(vec(0, 1, 0)),
    q.rotate(vec(0, 0, 1)),
  )
}

///|
/// Convert a proper rotation matrix into a unit quaternion using Shepperd's method.
pub fn Mat3::to_quat(self : Mat3) -> Quat raise {
  let m00 = self.row0.x
  let m01 = self.row0.y
  let m02 = self.row0.z
  let m10 = self.row1.x
  let m11 = self.row1.y
  let m12 = self.row1.z
  let m20 = self.row2.x
  let m21 = self.row2.y
  let m22 = self.row2.z
  let tr = m00 + m11 + m22
  let q : Quat = if tr > 0 {
    let s = (tr + 1.0).sqrt() * 2
    { w: 0.25 * s, x: (m21 - m12) / s, y: (m02 - m20) / s, z: (m10 - m01) / s, }
  } else if m00 >= m11 && m00 >= m22 {
    let s = (1.0 + m00 - m11 - m22).sqrt() * 2
    { w: (m21 - m12) / s, x: 0.25 * s, y: (m01 + m10) / s, z: (m02 + m20) / s, }
  } else if m11 >= m22 {
    let s = (1.0 + m11 - m00 - m22).sqrt() * 2
    { w: (m02 - m20) / s, x: (m01 + m10) / s, y: 0.25 * s, z: (m12 + m21) / s, }
  } else {
    let s = (1.0 + m22 - m00 - m11).sqrt() * 2
    { w: (m10 - m01) / s, x: (m02 + m20) / s, y: (m12 + m21) / s, z: 0.25 * s, }
  }
  q.normalized()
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
pub fn Quat::from_axis_angle(axis : Vec3, angle : Double) -> Quat raise {
  guard angle.is_finite() else { fail("non-finite angle") }
  so3_exp(axis.unit().scale(angle))
}

///|
/// Convert Euler angles (in radians) according to MuJoCo/standard eulerseq:
/// lowercase (e.g. "xyz") = intrinsic rotations R_0 * R_1 * R_2;
/// uppercase (e.g. "XYZ") = extrinsic rotations R_2 * R_1 * R_0.
pub fn Quat::from_euler(seq : String, angles : Vec3) -> Quat raise {
  let chars = seq.to_array()
  guard chars.length() == 3 else { fail("invalid eulerseq length") }
  let vals = [angles.x, angles.y, angles.z]
  let mut intrinsic = true
  let mut seen_case = false
  let rots : Array[Quat] = []
  for i in 0..<3 {
    let c = chars[i]
    let (is_lower, axis) = match c {
      'x' => (true, vec(1, 0, 0))
      'y' => (true, vec(0, 1, 0))
      'z' => (true, vec(0, 0, 1))
      'X' => (false, vec(1, 0, 0))
      'Y' => (false, vec(0, 1, 0))
      'Z' => (false, vec(0, 0, 1))
      _ => fail("invalid eulerseq axis")
    }
    if !seen_case {
      intrinsic = is_lower
      seen_case = true
    } else if intrinsic != is_lower {
      fail("mixed intrinsic/extrinsic eulerseq")
    }
    rots.push(so3_exp(axis.scale(vals[i])))
  }
  let q = if intrinsic {
    rots[0].compose(rots[1]).compose(rots[2])
  } else {
    rots[2].compose(rots[1]).compose(rots[0])
  }
  q.normalized()
}

///|
/// Construct a quaternion from X and Y axes (Gram-Schmidt orthonormalized, Z = X x Y).
pub fn Quat::from_xyaxes(x_axis : Vec3, y_axis : Vec3) -> Quat raise {
  let x = x_axis.unit()
  let y_proj = y_axis.minus(x.scale(x.dot(y_axis)))
  let y = y_proj.unit()
  let z = x.cross(y).unit()
  Mat3::from_cols(x, y, z).to_quat()
}

///|
/// Construct the minimal rotation mapping (0, 0, 1) to unit(z_axis) (MuJoCo zaxis convention).
pub fn Quat::from_zaxis(z_axis : Vec3) -> Quat raise {
  let z = z_axis.unit()
  let up = vec(0, 0, 1)
  let c = up.dot(z)
  if c >= 1.0 - 1.0e-12 {
    return Quat::identity()
  }
  if c <= -1.0 + 1.0e-12 {
    return { x: 1, y: 0, z: 0, w: 0, }
  }
  let axis = up.cross(z)
  let angle = @trig.atan2(axis.norm(), c)
  so3_exp(axis.unit().scale(angle))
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
pub fn SE3::act_point(a : SE3, pt : Vec3) -> Vec3 {
  a.p.plus(a.r.rotate(pt))
}

///|
pub fn SE3::act_inv_point(a : SE3, pt : Vec3) -> Vec3 {
  a.r.inverse().rotate(pt.minus(a.p))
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
