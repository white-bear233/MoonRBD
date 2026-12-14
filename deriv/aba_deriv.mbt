///|
pub struct AbaDerivatives {
  da_dq : @math.DenseMat
  da_dv : @math.DenseMat
  da_dtau : @math.DenseMat
}

///|
/// Analytical partial derivatives of ABA forward dynamics a(q, v, tau, g, f_ext)
/// via Implicit Function Theorem on RNEA(q, v, a) = tau (Carpentier & Mansard, RSS 2018):
///   - `da_dtau` = M(q)^(-1)
///   - `da_dq`   = - M(q)^(-1) * (dtau / dq)
///   - `da_dv`   = - M(q)^(-1) * (dtau / dv)
pub fn compute_aba_derivatives(
  m : @model.Model,
  d : @model.Data,
  q : Array[Double],
  v : Array[Double],
  tau : Array[Double],
  g~ : @math.Vec3 = @algo.gravity(),
  f_ext? : Array[@math.Force],
) -> AbaDerivatives raise {
  let a = match f_ext {
    Some(ext) => @algo.aba(m, d, q, v, tau, g~, f_ext=ext)
    None => @algo.aba(m, d, q, v, tau, g~)
  }
  let rnea_d = match f_ext {
    Some(ext) => compute_rnea_derivatives(m, d, q, v, a, g~, f_ext=ext)
    None => compute_rnea_derivatives(m, d, q, v, a, g~)
  }
  let parents = Array::makei(m.nv, fn(k) { m.dof_parents[k] })
  let minv = @math.tree_cholesky(rnea_d.dtau_da, parents).inverse()
  let da_dq = minv.mul(rnea_d.dtau_dq).scale(-1.0)
  let da_dv = minv.mul(rnea_d.dtau_dv).scale(-1.0)
  { da_dq, da_dv, da_dtau: minv, }
}
