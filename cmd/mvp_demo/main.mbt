///|
/// A fixed seed makes the nonzero states reproducible on all three backends.
fn sample(seed : Int32) -> () -> Double {
  let mut state = seed
  () => {
    state = (state * 73 + 41) % 997
    (state.to_double() + 0.5) / 498.5 - 1
  }
}

///|
fn demonstrate(name : String, m : @model.Model, seed : Int32) -> Unit raise {
  let next = sample(seed)
  let q = m.integrate(m.neutral(), Array::makei(m.nv, fn(_) { next() }))
  let v = Array::makei(m.nv, fn(_) { next() })
  let a = Array::makei(m.nv, fn(_) { next() })
  let d = m.data()
  @algo.forward_kinematics(m, d, q, v~, a~)
  let tip = d.world[m.joints.length() - 1]
  println("\{name} nq=\{m.nq} nv=\{m.nv}")
  println(
    "  FK p=(\{tip.p.x}, \{tip.p.y}, \{tip.p.z}) quat_xyzw=(\{tip.r.x}, \{tip.r.y}, \{tip.r.z}, \{tip.r.w})",
  )
  let t = @algo.rnea(m, d, q, v, a)
  let back = @algo.aba(m, d, q, v, t)
  let bias = @algo.rnea(m, d, q, v, Array::make(m.nv, 0.0))
  let mass = @algo.crba(m, d, q)
  ignore(mass.cholesky())
  let ma = mass.apply(a)
  let mut roundtrip = 0.0
  let mut decomposition = 0.0
  let mut symmetry = 0.0
  for i in 0..<m.nv {
    roundtrip = roundtrip.max((back[i] - a[i]).abs())
    decomposition = decomposition.max((t[i] - bias[i] - ma[i]).abs())
    for j in 0..<m.nv {
      symmetry = symmetry.max((mass.at(i, j) - mass.at(j, i)).abs())
    }
  }
  println(
    "  ABA(RNEA) err=\{roundtrip}  RNEA-bias-Ma err=\{decomposition}  symmetry err=\{symmetry}  Cholesky=OK",
  )
  guard roundtrip < 1.0e-11 && decomposition < 1.0e-11 && symmetry < 1.0e-11 else {
    fail("dynamics invariant failed")
  }
}

///|
fn main raise {
  demonstrate("URDF arm", @parser.parse_urdf(@examples.arm), 17)
  demonstrate("MJCF cube", @parser.parse_mjcf(@examples.cube), 31)
  println("Single contact (t1,t2,n), mu=0.5, G=I")
  for free in [@math.vec(0, 0, 2), @math.vec(0.3, 0.4, -2), @math.vec(3, 4, -2)] {
    let r = @contact.solve_contact(free, 0.5)
    let ratio = match r.ratio {
      Some(x) => x.to_string()
      None => "n/a"
    }
    println(
      "  \{r.mode.label()}  lambda_n=\{r.impulse.z}  lambda_t=(\{r.impulse.x}, \{r.impulse.y})  ratio=\{ratio}  KKT=\{r.kkt}",
    )
    guard r.kkt < 1.0e-10 else { fail("contact invariant failed") }
  }
}
