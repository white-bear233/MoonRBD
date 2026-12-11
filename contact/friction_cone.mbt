///|
/// Coordinates (t1,t2,n). Project onto ||t|| <= mu*n in the Euclidean metric.
pub fn project_cone(y : @math.Vec3, mu : Double) -> @math.Vec3 raise {
  guard mu >= 0 && mu.is_finite() && y.norm().is_finite() else {
    fail("invalid cone input")
  }
  let r = (y.x * y.x + y.y * y.y).sqrt()
  if mu == 0 {
    return @math.vec(0, 0, y.z.max(0))
  }
  if y.z >= 0 && r <= mu * y.z {
    return y
  }
  if y.z <= -mu * r {
    return @math.zero()
  }
  // Unit generator (tangent length, normal length) for the nearest boundary ray.
  let (t, n) = if mu <= 1 {
    let h = (1.0 + mu * mu).sqrt()
    (mu / h, 1.0 / h)
  } else {
    let inv = 1.0 / mu
    let h = (1.0 + inv * inv).sqrt()
    (1.0 / h, inv / h)
  }
  let length = t * r + n * y.z
  @math.vec(y.x / r * t * length, y.y / r * t * length, n * length)
}

///|
pub struct ContactResult {
  impulse : @math.Vec3
  velocity : @math.Vec3
  mode : ContactMode
  ratio : Double?
  kkt : Double
}

///|
/// One closed unilateral contact, scalar inverse effective mass G = g*I.
/// Return the impulse and post-contact velocity under maximum-dissipation friction.
pub fn solve_contact(
  free : @math.Vec3,
  mu : Double,
  g~ : Double = 1.0,
) -> ContactResult raise {
  guard g > 0 &&
    g.is_finite() &&
    mu >= 0 &&
    mu.is_finite() &&
    free.norm().is_finite() else {
    fail("invalid contact parameters")
  }
  let normal = (-free.z / g).max(0)
  let limit = mu * normal
  let speed = (free.x * free.x + free.y * free.y).sqrt()
  let size = (speed / g).min(limit)
  let impulse = if speed > 0 {
    @math.vec(-free.x / speed * size, -free.y / speed * size, normal)
  } else {
    @math.vec(0, 0, normal)
  }
  let velocity = free.plus(impulse.scale(g))
  let slip = (velocity.x * velocity.x + velocity.y * velocity.y).sqrt()
  // Coulomb's corrected dual velocity yields cone complementarity even during slip.
  let dual = @math.vec(velocity.x, velocity.y, velocity.z + mu * slip)
  let projected = project_cone(impulse.minus(dual.scale(1.0 / g)), mu)
  let kkt = impulse
    .minus(projected)
    .norm()
    .max(impulse.dot(dual).abs())
    .max((-velocity.z).max(0))
  {
    impulse,
    velocity,
    mode: classify(normal, slip),
    ratio: if limit > 0 {
      Some(size / limit)
    } else {
      None
    },
    kkt,
  }
}
