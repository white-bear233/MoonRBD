///|
/// Composite rigid-body algorithm. Only ancestor blocks can be nonzero.
pub fn crba(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
) -> @math.DenseMat raise {
  forward_kinematics(m, d, q)
  let n = m.joints.length()
  let ic = Array::makei(n, fn(i) { tensor(m.joints[i].body.inertia) })
  let x = d.relative.map(transform)
  let s = Array::makei(n, fn(i) { subspace(m.joints[i]) })
  let mass = @math.matrix(m.nv, m.nv, fn(_, _) { 0 })
  for back in 0..<n {
    let i = n - 1 - back
    let j = m.joints[i]
    let mut f = ic[i].mul(s[i])
    let mut k = i
    while k >= 0 {
      let ancestor = m.joints[k]
      let block = s[k].transpose().mul(f)
      for r in 0..<ancestor.width {
        for c in 0..<j.width {
          let b = block.at(r, c)
          mass.put(ancestor.iv + r, j.iv + c, b)
          mass.put(j.iv + c, ancestor.iv + r, b)
        }
      }
      if ancestor.body.parent >= 0 {
        f = x[k].transpose().mul(f)
      }
      k = ancestor.body.parent
    }
    let p = j.body.parent
    if p >= 0 {
      add_into(ic[p], x[i].transpose().mul(ic[i]).mul(x[i]))
    }
  }
  mass
}
