///|
pub(all) struct ContactPoint {
  geom_a : Int32
  geom_b : Int32
  body_a : Int32
  body_b : Int32
  point : @math.Vec3
  normal : @math.Vec3
  tangent1 : @math.Vec3
  tangent2 : @math.Vec3
  signed_distance : Double
  mu : Double
  compliance : Double
}

///|
/// Build an orthonormal tangent basis (t1, t2) orthogonal to unit normal `n`.
pub fn tangent_basis(n : @math.Vec3) -> (@math.Vec3, @math.Vec3) {
  let ref_v = if n.x.abs() < 0.9 {
    @math.vec(1, 0, 0)
  } else {
    @math.vec(0, 1, 0)
  }
  let t1_raw = ref_v.minus(n.scale(ref_v.dot(n)))
  let t1_len = t1_raw.norm()
  let t1 = if t1_len > 0 {
    t1_raw.scale(1.0 / t1_len)
  } else {
    @math.vec(1, 0, 0)
  }
  let t2 = n.cross(t1)
  (t1, t2)
}

///|
fn make_contact(
  ga : Int32,
  gb : Int32,
  ba : Int32,
  bb : Int32,
  point : @math.Vec3,
  normal_a_to_b : @math.Vec3,
  signed_distance : Double,
  mu : Double,
) -> ContactPoint {
  let n_len = normal_a_to_b.norm()
  let n = if n_len > 0 {
    normal_a_to_b.scale(1.0 / n_len)
  } else {
    @math.vec(0, 0, 1)
  }
  let (t1, t2) = tangent_basis(n)
  {
    geom_a: ga,
    geom_b: gb,
    body_a: ba,
    body_b: bb,
    point,
    normal: n,
    tangent1: t1,
    tangent2: t2,
    signed_distance,
    mu,
    compliance: 1.0e-6,
  }
}

///|
fn clamp_d(x : Double, lo : Double, hi : Double) -> Double {
  if x < lo {
    lo
  } else if x > hi {
    hi
  } else {
    x
  }
}

///|
fn geom_world_pose(g : @model.GeometryObject, d : @model.Data) -> @math.SE3 {
  if g.parent_joint < 0 {
    g.placement
  } else {
    d.world[g.parent_joint].compose(g.placement)
  }
}

///|
fn can_collide(
  m : @model.Model,
  a : @model.GeometryObject,
  b : @model.GeometryObject,
) -> Bool {
  if a.role is Visual || b.role is Visual {
    return false
  }
  if a.parent_joint == b.parent_joint {
    return false
  }
  // Skip parent-child articulated pairs (unless one is world static -1).
  if a.parent_joint >= 0 && b.parent_joint >= 0 {
    if m.joints[a.parent_joint].body.parent == b.parent_joint ||
      m.joints[b.parent_joint].body.parent == a.parent_joint {
      return false
    }
  }
  let mask_ab = (a.material.contype & b.material.conaffinity) != 0
  let mask_ba = (b.material.contype & a.material.conaffinity) != 0
  mask_ab || mask_ba
}

///|
fn combine_friction(
  a : @model.ContactMaterial,
  b : @model.ContactMaterial,
) -> Double {
  a.friction.x.max(b.friction.x)
}

///|
fn closest_point_on_box_local(
  p_local : @math.Vec3,
  half : @math.Vec3,
) -> @math.Vec3 {
  @math.vec(
    clamp_d(p_local.x, -half.x, half.x),
    clamp_d(p_local.y, -half.y, half.y),
    clamp_d(p_local.z, -half.z, half.z),
  )
}

///|
/// Closest point + outward normal on OBB (body A) to world point `p` with radius `rad` (body B).
fn box_vs_sphere_point(
  ga : Int32,
  gb : Int32,
  ba : Int32,
  bb : Int32,
  box_pose : @math.SE3,
  half : @math.Vec3,
  sphere_center : @math.Vec3,
  radius : Double,
  margin : Double,
  mu : Double,
  out : Array[ContactPoint],
) -> Unit {
  let pl = box_pose.act_inv_point(sphere_center)
  let cl = closest_point_on_box_local(pl, half)
  let diff = pl.minus(cl)
  let dist = diff.norm()
  if dist > 1.0e-12 {
    let phi = dist - radius
    if phi <= margin {
      let n_local = diff.scale(1.0 / dist)
      let n_world = box_pose.r.rotate(n_local)
      let pt_box = box_pose.act_point(cl)
      let pt_sph = sphere_center.minus(n_world.scale(radius))
      out.push(
        make_contact(
          ga,
          gb,
          ba,
          bb,
          pt_box.plus(pt_sph).scale(0.5),
          n_world,
          phi,
          mu,
        ),
      )
    }
  } else {
    // Sphere center lies inside the box: push out along minimum penetration face.
    let dx = half.x - pl.x.abs()
    let dy = half.y - pl.y.abs()
    let dz = half.z - pl.z.abs()
    let (n_local, depth) = if dx <= dy && dx <= dz {
      let s = if pl.x >= 0 { 1.0 } else { -1.0 }
      (@math.vec(s, 0, 0), dx)
    } else if dy <= dz {
      let s = if pl.y >= 0 { 1.0 } else { -1.0 }
      (@math.vec(0, s, 0), dy)
    } else {
      let s = if pl.z >= 0 { 1.0 } else { -1.0 }
      (@math.vec(0, 0, s), dz)
    }
    let n_world = box_pose.r.rotate(n_local)
    let phi = -(depth + radius)
    if phi <= margin {
      out.push(
        make_contact(
          ga,
          gb,
          ba,
          bb,
          sphere_center.minus(n_world.scale(radius + 0.5 * phi)),
          n_world,
          phi,
          mu,
        ),
      )
    }
  }
}

///|
fn plane_vs_shape(
  ga : Int32,
  gb : Int32,
  ba : Int32,
  bb : Int32,
  plane_pose : @math.SE3,
  plane_normal_local : @math.Vec3,
  shape_b : @model.GeometryShape,
  pose_b : @math.SE3,
  margin : Double,
  mu : Double,
  out : Array[ContactPoint],
) -> Unit {
  let n = plane_pose.r.rotate(plane_normal_local)
  let n_len = n.norm()
  if n_len <= 0 {
    return
  }
  let nw = n.scale(1.0 / n_len)
  fn emit_pt(p_world : @math.Vec3, radius : Double) -> Unit {
    let phi = p_world.minus(plane_pose.p).dot(nw) - radius
    if phi <= margin {
      let pt = p_world.minus(nw.scale(radius + 0.5 * phi))
      out.push(make_contact(ga, gb, ba, bb, pt, nw, phi, mu))
    }
  }
  match shape_b {
    Sphere(r) => emit_pt(pose_b.p, r)
    Box(h) =>
      for sx in [-1.0, 1.0] {
        for sy in [-1.0, 1.0] {
          for sz in [-1.0, 1.0] {
            let corner = pose_b.act_point(
              @math.vec(sx * h.x, sy * h.y, sz * h.z),
            )
            emit_pt(corner, 0.0)
          }
        }
      }
    Capsule(r, hl) => {
      emit_pt(pose_b.act_point(@math.vec(0, 0, hl)), r)
      emit_pt(pose_b.act_point(@math.vec(0, 0, -hl)), r)
    }
    Cylinder(r, hl) => {
      let local_normal = pose_b.r.inverse().rotate(nw)
      if local_normal.x.abs() > 1.0e-10 && local_normal.y.abs() > 1.0e-10 {
        emit_pt(shape_support(shape_b, pose_b, nw.neg()), 0.0)
      }
      for sz in [-hl, hl] {
        for
          dir in [
            @math.vec(r, 0, sz),
            @math.vec(-r, 0, sz),
            @math.vec(0, r, sz),
            @math.vec(0, -r, sz),
          ] {
          emit_pt(pose_b.act_point(dir), 0.0)
        }
      }
    }
    Ellipsoid(_) => emit_pt(shape_support(shape_b, pose_b, nw.neg()), 0.0)
    Plane(_) | Mesh(_, _) => ()
  }
}

///|
fn closest_points_segments(
  p1 : @math.Vec3,
  q1 : @math.Vec3,
  p2 : @math.Vec3,
  q2 : @math.Vec3,
) -> (@math.Vec3, @math.Vec3) {
  let d1 = q1.minus(p1)
  let d2 = q2.minus(p2)
  let r = p1.minus(p2)
  let a = d1.dot(d1)
  let e = d2.dot(d2)
  let f = d2.dot(r)
  let mut s = 0.0
  let mut t = 0.0
  if a <= 1.0e-12 && e <= 1.0e-12 {
    return (p1, p2)
  }
  if a <= 1.0e-12 {
    t = clamp_d(f / e, 0.0, 1.0)
  } else {
    let c = d1.dot(r)
    if e <= 1.0e-12 {
      s = clamp_d(-c / a, 0.0, 1.0)
    } else {
      let b = d1.dot(d2)
      let denom = a * e - b * b
      if denom != 0.0 {
        s = clamp_d((b * f - c * e) / denom, 0.0, 1.0)
      }
      t = (b * s + f) / e
      if t < 0.0 {
        t = 0.0
        s = clamp_d(-c / a, 0.0, 1.0)
      } else if t > 1.0 {
        t = 1.0
        s = clamp_d((b - c) / a, 0.0, 1.0)
      }
    }
  }
  (p1.plus(d1.scale(s)), p2.plus(d2.scale(t)))
}

///|
fn flip_contact(c : ContactPoint) -> ContactPoint {
  let n = c.normal.neg()
  let (t1, t2) = tangent_basis(n)
  {
    ..c,
    geom_a: c.geom_b,
    geom_b: c.geom_a,
    body_a: c.body_b,
    body_b: c.body_a,
    normal: n,
    tangent1: t1,
    tangent2: t2,
  }
}

///|
fn detect_pair(
  ga : Int32,
  gb : Int32,
  ba : Int32,
  bb : Int32,
  sa : @model.GeometryShape,
  pa : @math.SE3,
  sb : @model.GeometryShape,
  pb : @math.SE3,
  margin : Double,
  mu : Double,
  out : Array[ContactPoint],
) -> Unit {
  let before = out.length()
  match (sa, sb) {
    (Plane(na), _) =>
      plane_vs_shape(ga, gb, ba, bb, pa, na, sb, pb, margin, mu, out)
    (_, Plane(nb)) => {
      let tmp : Array[ContactPoint] = []
      plane_vs_shape(gb, ga, bb, ba, pb, nb, sa, pa, margin, mu, tmp)
      for c in tmp {
        out.push(flip_contact(c))
      }
    }
    (Sphere(ra), Sphere(rb)) => {
      let diff = pb.p.minus(pa.p)
      let dist = diff.norm()
      let phi = dist - (ra + rb)
      if phi <= margin {
        let n = if dist > 1.0e-12 {
          diff.scale(1.0 / dist)
        } else {
          @math.vec(0, 0, 1)
        }
        let pt = pa.p.plus(n.scale(ra + 0.5 * phi))
        out.push(make_contact(ga, gb, ba, bb, pt, n, phi, mu))
      }
    }
    (Box(ha), Sphere(rb)) =>
      box_vs_sphere_point(ga, gb, ba, bb, pa, ha, pb.p, rb, margin, mu, out)
    (Sphere(ra), Box(hb)) => {
      let tmp : Array[ContactPoint] = []
      box_vs_sphere_point(gb, ga, bb, ba, pb, hb, pa.p, ra, margin, mu, tmp)
      for c in tmp {
        out.push(flip_contact(c))
      }
    }
    (Box(ha), Capsule(rb, hlb)) =>
      // Sample capsule segment endpoints & midpoint for stable multi-point contact (e.g. peg-in-hole).
      for s in [-hlb, 0.0, hlb] {
        let center = pb.act_point(@math.vec(0, 0, s))
        box_vs_sphere_point(ga, gb, ba, bb, pa, ha, center, rb, margin, mu, out)
      }
    (Capsule(ra, hla), Box(hb)) => {
      let tmp : Array[ContactPoint] = []
      for s in [-hla, 0.0, hla] {
        let center = pa.act_point(@math.vec(0, 0, s))
        box_vs_sphere_point(gb, ga, bb, ba, pb, hb, center, ra, margin, mu, tmp)
      }
      for c in tmp {
        out.push(flip_contact(c))
      }
    }
    (Cylinder(r, h), Sphere(rad)) =>
      cylinder_sphere(ga, gb, ba, bb, pa, r, h, pb.p, rad, margin, mu, out)
    (Sphere(rad), Cylinder(r, h)) => {
      let tmp : Array[ContactPoint] = []
      cylinder_sphere(gb, ga, bb, ba, pb, r, h, pa.p, rad, margin, mu, tmp)
      for c in tmp {
        out.push(flip_contact(c))
      }
    }
    (Capsule(ra, hla), Sphere(rb)) => {
      let p1 = pa.act_point(@math.vec(0, 0, -hla))
      let q1 = pa.act_point(@math.vec(0, 0, hla))
      let (ca, _) = closest_points_segments(p1, q1, pb.p, pb.p)
      let diff = pb.p.minus(ca)
      let dist = diff.norm()
      let phi = dist - (ra + rb)
      if phi <= margin {
        let n = if dist > 1.0e-12 {
          diff.scale(1.0 / dist)
        } else {
          @math.vec(0, 0, 1)
        }
        out.push(
          make_contact(
            ga,
            gb,
            ba,
            bb,
            ca.plus(n.scale(ra + 0.5 * phi)),
            n,
            phi,
            mu,
          ),
        )
      }
    }
    (Sphere(ra), Capsule(rb, hlb)) => {
      let p2 = pb.act_point(@math.vec(0, 0, -hlb))
      let q2 = pb.act_point(@math.vec(0, 0, hlb))
      let (_, cb) = closest_points_segments(pa.p, pa.p, p2, q2)
      let diff = cb.minus(pa.p)
      let dist = diff.norm()
      let phi = dist - (ra + rb)
      if phi <= margin {
        let n = if dist > 1.0e-12 {
          diff.scale(1.0 / dist)
        } else {
          @math.vec(0, 0, 1)
        }
        out.push(
          make_contact(
            ga,
            gb,
            ba,
            bb,
            pa.p.plus(n.scale(ra + 0.5 * phi)),
            n,
            phi,
            mu,
          ),
        )
      }
    }
    (Capsule(ra, hla), Capsule(rb, hlb)) => {
      let (ca, cb) = closest_points_segments(
        pa.act_point(@math.vec(0, 0, -hla)),
        pa.act_point(@math.vec(0, 0, hla)),
        pb.act_point(@math.vec(0, 0, -hlb)),
        pb.act_point(@math.vec(0, 0, hlb)),
      )
      let diff = cb.minus(ca)
      let dist = diff.norm()
      let phi = dist - (ra + rb)
      if phi <= margin {
        let n = if dist > 1.0e-12 {
          diff.scale(1.0 / dist)
        } else {
          @math.vec(0, 0, 1)
        }
        out.push(
          make_contact(
            ga,
            gb,
            ba,
            bb,
            ca.plus(n.scale(ra + 0.5 * phi)),
            n,
            phi,
            mu,
          ),
        )
      }
    }
    (Box(ha), Box(hb)) =>
      // Corner-in-box contacts in both directions for stable box-box stacking/pushing.
      for sx in [-1.0, 1.0] {
        for sy in [-1.0, 1.0] {
          for sz in [-1.0, 1.0] {
            let cb_w = pb.act_point(@math.vec(sx * hb.x, sy * hb.y, sz * hb.z))
            box_vs_sphere_point(
              ga, gb, ba, bb, pa, ha, cb_w, 0.0, margin, mu, out,
            )
            let ca_w = pa.act_point(@math.vec(sx * ha.x, sy * ha.y, sz * ha.z))
            let tmp : Array[ContactPoint] = []
            box_vs_sphere_point(
              gb, ga, bb, ba, pb, hb, ca_w, 0.0, margin, mu, tmp,
            )
            for c in tmp {
              out.push(flip_contact(c))
            }
          }
        }
      }
    _ => convex_pair(ga, gb, ba, bb, sa, pa, sb, pb, margin, mu, out)
  }
  if out.length() == before {
    // Vertex and capsule samples can miss edge-edge or mid-segment contacts.
    match (sa, sb) {
      (Box(_), Box(_)) | (Box(_), Capsule(_, _)) | (Capsule(_, _), Box(_)) =>
        convex_pair(ga, gb, ba, bb, sa, pa, sb, pb, margin, mu, out)
      _ => ()
    }
  }
}

///|
/// XML mesh scales alone do not specify vertex bounds. Match the viewer's
/// 10 cm proxy cube, scaled per axis. External assets are never opened.
fn collision_shape(s : @model.GeometryShape) -> @model.GeometryShape {
  match s {
    Mesh(_, scale) => Box(scale.scale(0.05))
    _ => s
  }
}

///|
/// Narrow-phase collision detection across all active collision geometries in `m`.
/// Assumes `forward_kinematics(m, d, q)` has populated `d.world`.
pub fn detect_contacts(
  m : @model.Model,
  d : @model.Data,
  margin~ : Double = 0.002,
) -> Array[ContactPoint] {
  let out : Array[ContactPoint] = []
  let ng = m.geoms.length()
  let poses = Array::makei(ng, fn(i) { geom_world_pose(m.geoms[i], d) })
  for i in 0..<ng {
    let ga = m.geoms[i]
    for j in (i + 1)..<ng {
      let gb = m.geoms[j]
      if !can_collide(m, ga, gb) {
        continue
      }
      let mu = combine_friction(ga.material, gb.material)
      detect_pair(
        i,
        j,
        ga.parent_joint,
        gb.parent_joint,
        collision_shape(ga.shape),
        poses[i],
        collision_shape(gb.shape),
        poses[j],
        margin,
        mu,
        out,
      )
    }
  }
  out
}
