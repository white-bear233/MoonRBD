///|
/// Fallback for convex pairs without a dedicated manifold. Grow an inner
/// polytope of A-B towards its closest boundary. Keep both witnesses so the
/// solver gets a contact point on the two surfaces, not the body centres.
priv struct Witness {
  delta : @math.Vec3
  mid : @math.Vec3
}

///|
fn unit_or(v : @math.Vec3, fallback : @math.Vec3) -> @math.Vec3 {
  let len = v.norm()
  if len > 1.0e-15 {
    v.scale(1.0 / len)
  } else {
    fallback
  }
}

///|
fn shape_support(
  s : @model.GeometryShape,
  p : @math.SE3,
  n : @math.Vec3,
) -> @math.Vec3 {
  let d = p.r.inverse().rotate(n)
  fn side(u : Double, h : Double) -> Double {
    if u < 0 {
      -h
    } else {
      h
    }
  }
  let pt = match s {
    Sphere(r) => d.scale(r)
    Capsule(r, h) => d.scale(r).plus(@math.vec(0, 0, side(d.z, h)))
    Cylinder(r, h) => {
      let axis = unit_or(@math.vec(d.x, d.y, 0), @math.zero())
      @math.vec(axis.x * r, axis.y * r, side(d.z, h))
    }
    Box(h) => @math.vec(side(d.x, h.x), side(d.y, h.y), side(d.z, h.z))
    Ellipsoid(h) => {
      let v = unit_or(@math.vec(h.x * d.x, h.y * d.y, h.z * d.z), @math.zero())
      @math.vec(h.x * v.x, h.y * v.y, h.z * v.z)
    }
    Plane(_) | Mesh(_, _) => @math.zero() // excluded before entering this routine
  }
  p.act_point(pt)
}

///|
priv struct Face {
  i : Int32
  j : Int32
  k : Int32
  normal : @math.Vec3
  height : Double
  nearest : Witness
}

///|
fn blend_witness(a : Witness, b : Witness, t : Double) -> Witness {
  {
    delta: a.delta.plus(b.delta.minus(a.delta).scale(t)),
    mid: a.mid.plus(b.mid.minus(a.mid).scale(t)),
  }
}

///|
fn nearest_edge(a : Witness, b : Witness) -> Witness {
  let e = b.delta.minus(a.delta)
  blend_witness(a, b, clamp_d(-a.delta.dot(e) / e.dot(e), 0, 1))
}

///|
/// Project the origin onto a triangle, clamping to an edge when outside.
fn nearest_triangle(
  a : Witness,
  b : Witness,
  c : Witness,
  cross : @math.Vec3,
) -> Witness {
  let u = b.delta.minus(a.delta)
  let v = c.delta.minus(a.delta)
  let area2 = cross.dot(cross)
  let s = v.cross(a.delta).dot(cross) / area2
  let t = a.delta.cross(u).dot(cross) / area2
  if s >= 0 && t >= 0 && s + t <= 1 {
    return {
      delta: a.delta.plus(u.scale(s)).plus(v.scale(t)),
      mid: a.mid
      .plus(b.mid.minus(a.mid).scale(s))
      .plus(c.mid.minus(a.mid).scale(t)),
    }
  }
  let mut best = nearest_edge(a, b)
  for other in [nearest_edge(b, c), nearest_edge(c, a)] {
    if other.delta.norm() < best.delta.norm() {
      best = other
    }
  }
  best
}

///|
fn convex_pair(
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
  fn support(dir : @math.Vec3) -> Witness {
    let a = shape_support(sa, pa, dir)
    let b = shape_support(sb, pb, dir.neg())
    { delta: a.minus(b), mid: a.plus(b).scale(0.5), }
  }
  let n = unit_or(pb.p.minus(pa.p), @math.vec(1, 0, 0))
  let first = support(n)
  if first.delta.dot(n) < -margin {
    return
  }
  // Start with a nondegenerate tetrahedron. Its centroid stays inside every
  // subsequent hull, so it gives us consistent outward face orientations.
  let second = support(n.neg())
  let line = unit_or(first.delta.minus(second.delta), n)
  let (t1, t2) = tangent_basis(line)
  let third = support(t1)
  let perp = unit_or(line.cross(third.delta.minus(first.delta)), t2)
  let fourth = support(perp)
  let verts = [first, second, third, fourth]
  let inside = first.delta
    .plus(second.delta)
    .plus(third.delta)
    .plus(fourth.delta)
    .scale(0.25)
  let mut faces : Array[Face] = []
  fn add_face(i : Int32, j : Int32, k : Int32) -> Unit {
    let a = verts[i]
    let b = verts[j]
    let c = verts[k]
    let cross = b.delta.minus(a.delta).cross(c.delta.minus(a.delta))
    let len = cross.norm()
    if len <= 1.0e-22 {
      return
    }
    let flipped = inside.minus(a.delta).dot(cross) > 0
    let normal = cross.scale((if flipped { -1.0 } else { 1.0 }) / len)
    faces.push({
      i,
      j: if flipped {
        k
      } else {
        j
      },
      k: if flipped {
        j
      } else {
        k
      },
      normal,
      height: normal.dot(a.delta),
      nearest: nearest_triangle(a, b, c, cross),
    })
  }
  add_face(0, 1, 2)
  add_face(0, 2, 3)
  add_face(0, 3, 1)
  add_face(1, 3, 2)
  // Negative face height means the origin is outside the hull. Otherwise
  // expanding its nearest face estimates the minimum translation depth.
  for iteration in 0..<80 {
    if faces.is_empty() {
      return
    }
    let mut face = faces[0]
    let mut outside = false
    for f in faces {
      if f.height < -1.0e-12 {
        outside = true
      }
      if f.nearest.delta.dot(f.nearest.delta) <
        face.nearest.delta.dot(face.nearest.delta) {
        face = f
      }
    }
    let dist = face.nearest.delta.norm()
    let normal = if outside {
      unit_or(face.nearest.delta.neg(), face.normal)
    } else {
      face.normal
    }
    let next = support(normal)
    let h = next.delta.dot(normal)
    if h < -margin - 1.0e-12 {
      return
    }
    let phi = if outside { dist } else { -dist }
    // A closed triangular hull has at most 2V - 4 faces. Stop expanding if
    // nearly coplanar faces break this invariant through round-off.
    if h + phi <= 1.0e-9 ||
      iteration == 79 ||
      faces.length() > 2 * verts.length() - 4 {
      if phi <= margin + 1.0e-9 {
        out.push(
          make_contact(ga, gb, ba, bb, face.nearest.mid, normal, phi, mu),
        )
      }
      return
    }
    // Interior edges of the visible patch cancel in opposite directions.
    let rim : Array[(Int32, Int32)] = []
    fn edge(i : Int32, j : Int32) -> Unit {
      for idx in 0..<rim.length() {
        if rim[idx] == (j, i) {
          ignore(rim.remove(idx))
          return
        }
      }
      rim.push((i, j))
    }
    let kept : Array[Face] = []
    for f in faces {
      if next.delta.dot(f.normal) > f.height + 1.0e-13 {
        edge(f.i, f.j)
        edge(f.j, f.k)
        edge(f.k, f.i)
      } else {
        kept.push(f)
      }
    }
    if rim.is_empty() {
      return
    }
    faces = kept
    let idx = verts.length()
    verts.push(next)
    for pair in rim {
      add_face(pair.0, pair.1, idx)
    }
  }
}
