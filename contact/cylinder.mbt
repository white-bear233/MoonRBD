///|
/// Signed distance from a sphere to the side, flat caps or circular rim of
/// a finite cylinder. For interior points use the nearest exit surface.
fn cylinder_sphere(
  ga : Int32,
  gb : Int32,
  ba : Int32,
  bb : Int32,
  pose : @math.SE3,
  r : Double,
  h : Double,
  center : @math.Vec3,
  radius : Double,
  margin : Double,
  mu : Double,
  out : Array[ContactPoint],
) -> Unit {
  let p = pose.act_inv_point(center)
  let xy = @math.vec(p.x, p.y, 0)
  let side = xy.norm() - r
  let cap = p.z.abs() - h
  let radial = unit_or(xy, @math.vec(1, 0, 0))
  let axial = @math.vec(0, 0, if p.z < 0 { -1 } else { 1 })
  let (normal, distance) = if side > 0 && cap > 0 {
    let diff = radial.scale(side).plus(axial.scale(cap))
    (unit_or(diff, axial), diff.norm())
  } else if side > cap {
    (radial, side)
  } else {
    (axial, cap)
  }
  let phi = distance - radius
  if phi <= margin {
    let n = pose.r.rotate(normal)
    let mid = center.minus(n.scale(radius + phi * 0.5))
    out.push(make_contact(ga, gb, ba, bb, mid, n, phi, mu))
  }
}
