///|
pub struct DenseMat {
  rows : Int32
  cols : Int32
  entries : Array[Double]
}

///|
pub fn matrix(
  rows : Int32,
  cols : Int32,
  entry : (Int32, Int32) -> Double,
) -> DenseMat {
  {
    rows,
    cols,
    entries: Array::makei(rows * cols, fn(k) { entry(k / cols, k % cols) }),
  }
}

///|
pub fn DenseMat::at(m : DenseMat, i : Int32, j : Int32) -> Double {
  m.entries[i * m.cols + j]
}

///|
pub fn DenseMat::put(m : DenseMat, i : Int32, j : Int32, v : Double) -> Unit {
  m.entries[i * m.cols + j] = v
}

///|
pub fn DenseMat::transpose(m : DenseMat) -> DenseMat {
  matrix(m.cols, m.rows, fn(i, j) { m.at(j, i) })
}

///|
pub fn DenseMat::mul(a : DenseMat, b : DenseMat) -> DenseMat {
  guard a.cols == b.rows else { abort("incompatible matrix shapes") }
  matrix(a.rows, b.cols, fn(i, j) {
    let mut s = 0.0
    for k in 0..<a.cols {
      s = s + a.at(i, k) * b.at(k, j)
    }
    s
  })
}

///|
pub fn DenseMat::apply(a : DenseMat, x : Array[Double]) -> Array[Double] {
  guard a.cols == x.length() else { abort("incompatible vector length") }
  Array::makei(a.rows, fn(i) {
    let mut s = 0.0
    for k in 0..<a.cols {
      s = s + a.at(i, k) * x[k]
    }
    s
  })
}

///|
pub fn DenseMat::cholesky(a : DenseMat) -> DenseMat raise {
  guard a.rows == a.cols else { fail("expected square matrix") }
  let l = matrix(a.rows, a.cols, fn(_, _) { 0 })
  for i in 0..<a.rows {
    for j in 0..<=i {
      let mut d = a.at(i, j)
      guard d.is_finite() &&
        a.at(j, i).is_finite() &&
        (d - a.at(j, i)).abs() <= 1.0e-13 * (1 + d.abs()) else {
        fail("expected finite symmetric matrix")
      }
      for k in 0..<j {
        d = d - l.at(i, k) * l.at(j, k)
      }
      if i == j {
        guard d > 0 && d.is_finite() else {
          fail("inertia matrix is not positive definite")
        }
        l.put(i, j, d.sqrt())
      } else {
        l.put(i, j, d / l.at(j, j))
      }
    }
  }
  l
}

///|
/// Forward and backward substitution using an existing lower Cholesky factor.
pub fn DenseMat::solve_factor(l : DenseMat, b : Array[Double]) -> Array[Double] {
  let x = b.copy()
  for i in 0..<l.rows {
    for k in 0..<i {
      x[i] = x[i] - l.at(i, k) * x[k]
    }
    x[i] = x[i] / l.at(i, i)
  }
  for p in 0..<l.rows {
    let i = l.rows - 1 - p
    for k in (i + 1)..<l.rows {
      x[i] = x[i] - l.at(k, i) * x[k]
    }
    x[i] = x[i] / l.at(i, i)
  }
  x
}
