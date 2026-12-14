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
pub fn DenseMat::zero(rows : Int32, cols : Int32) -> DenseMat {
  { rows, cols, entries: Array::make(rows * cols, 0.0), }
}

///|
pub fn DenseMat::identity(n : Int32) -> DenseMat {
  matrix(n, n, fn(i, j) { if i == j { 1.0 } else { 0.0 } })
}

///|
pub fn DenseMat::copy(m : DenseMat) -> DenseMat {
  { rows: m.rows, cols: m.cols, entries: m.entries.copy(), }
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
pub fn DenseMat::add(a : DenseMat, b : DenseMat) -> DenseMat {
  guard a.rows == b.rows && a.cols == b.cols else {
    abort("incompatible matrix shapes")
  }
  matrix(a.rows, a.cols, fn(i, j) { a.at(i, j) + b.at(i, j) })
}

///|
pub fn DenseMat::sub(a : DenseMat, b : DenseMat) -> DenseMat {
  guard a.rows == b.rows && a.cols == b.cols else {
    abort("incompatible matrix shapes")
  }
  matrix(a.rows, a.cols, fn(i, j) { a.at(i, j) - b.at(i, j) })
}

///|
pub fn DenseMat::scale(m : DenseMat, k : Double) -> DenseMat {
  matrix(m.rows, m.cols, fn(i, j) { m.at(i, j) * k })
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
  let l = DenseMat::zero(a.rows, a.cols)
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
          fail("matrix is not positive definite")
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

///|
/// Featherstone O(n d^2) branch-induced-sparsity L^T D L factorization
/// for symmetric positive-definite matrices respecting a DOF parent tree.
pub struct TreeCholesky {
  n : Int32
  parents : Array[Int32]
  l : DenseMat
  d : Array[Double]
}

///|
/// Decompose a tree-structured SPD matrix M = L^T D L with unit lower-triangular L.
/// `parents[k]` must satisfy `-1 <= parents[k] < k`, and nonzero off-diagonals M(k, i)
/// (i < k) must only occur when `i` is an ancestor of `k`.
pub fn tree_cholesky(
  m : DenseMat,
  parents : Array[Int32],
) -> TreeCholesky raise {
  let n = m.rows
  guard m.rows == m.cols && parents.length() == n else {
    fail("incompatible tree Cholesky dimensions")
  }
  for k in 0..<n {
    let p = parents[k]
    guard p >= -1 && p < k else { fail("invalid tree parent index") }
  }
  let a = m.copy()
  let l = DenseMat::identity(n)
  let d = Array::make(n, 0.0)
  for back in 0..<n {
    let k = n - 1 - back
    let dk = a.at(k, k)
    guard dk > 0 && dk.is_finite() else {
      fail("matrix is not positive definite")
    }
    d[k] = dk
    let mut i = parents[k]
    while i >= 0 {
      let aki = a.at(k, i)
      guard aki.is_finite() else { fail("non-finite matrix entry") }
      let lki = aki / dk
      l.put(k, i, lki)
      let mut j = i
      while j >= 0 {
        let lkj = a.at(k, j) / dk
        a.put(i, j, a.at(i, j) - aki * lkj)
        j = parents[j]
      }
      i = parents[i]
    }
  }
  { n, parents: parents.copy(), l, d, }
}

///|
/// Solve M x = b where M = L^T D L in O(n d) using ancestor chains.
pub fn TreeCholesky::solve(
  self : TreeCholesky,
  b : Array[Double],
) -> Array[Double] raise {
  guard b.length() == self.n else { fail("incompatible vector length") }
  let x = b.copy()
  // 1. Solve L^T y = b (back-substitution along ancestors).
  for back in 0..<self.n {
    let k = self.n - 1 - back
    let yk = x[k]
    let mut i = self.parents[k]
    while i >= 0 {
      x[i] = x[i] - self.l.at(k, i) * yk
      i = self.parents[i]
    }
  }
  // 2. Solve D z = y.
  for k in 0..<self.n {
    x[k] = x[k] / self.d[k]
  }
  // 3. Solve L x = z (forward-substitution along ancestors).
  for k in 0..<self.n {
    let mut s = x[k]
    let mut i = self.parents[k]
    while i >= 0 {
      s = s - self.l.at(k, i) * x[i]
      i = self.parents[i]
    }
    x[k] = s
  }
  x
}

///|
/// Compute the explicit inverse M^(-1) column-by-column using the O(n d) sparse solve.
pub fn TreeCholesky::inverse(self : TreeCholesky) -> DenseMat raise {
  let inv = DenseMat::zero(self.n, self.n)
  let e = Array::make(self.n, 0.0)
  for col in 0..<self.n {
    e[col] = 1.0
    let x = self.solve(e)
    e[col] = 0.0
    for row in 0..<self.n {
      inv.put(row, col, x[row])
    }
  }
  inv
}
