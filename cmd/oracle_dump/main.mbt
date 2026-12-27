///|
fn rng(seed : Int32) -> () -> Double {
  let mut s = seed
  () => {
    s = (s * 73 + 41) % 997
    (s.to_double() + 0.5) / 498.5 - 1.0
  }
}

///|
fn json_num_arr(a : Array[Double]) -> String {
  let sb = StringBuilder()
  sb.write_char('[')
  for i in 0..<a.length() {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string(a[i].to_string())
  }
  sb.write_char(']')
  sb.to_string()
}

///|
fn json_mat(m : @math.DenseMat) -> String {
  let sb = StringBuilder()
  sb.write_char('[')
  for r in 0..<m.rows {
    if r > 0 {
      sb.write_char(',')
    }
    sb.write_char('[')
    for c in 0..<m.cols {
      if c > 0 {
        sb.write_char(',')
      }
      sb.write_string(m.at(r, c).to_string())
    }
    sb.write_char(']')
  }
  sb.write_char(']')
  sb.to_string()
}

///|
fn json_vec3(v : @math.Vec3) -> String {
  json_num_arr([v.x, v.y, v.z])
}

///|
fn json_str(s : String) -> String {
  let sb = StringBuilder()
  sb.write_char('"')
  for c in s.to_array() {
    match c {
      '"' => sb.write_string("\\\"")
      '\\' => sb.write_string("\\\\")
      '\n' => sb.write_string("\\n")
      '\r' => sb.write_string("\\r")
      '\t' => sb.write_string("\\t")
      _ => sb.write_char(c)
    }
  }
  sb.write_char('"')
  sb.to_string()
}

///|
fn dump_case(
  name : String,
  format : String,
  xml : String,
  m : @model.Model,
  frame_name : String,
  seed : Int32,
) -> String raise {
  let next = rng(seed)
  let q_step = Array::makei(m.nv, fn(_) { next() * 0.5 })
  let q = m.integrate(m.neutral(), q_step)
  let v = Array::makei(m.nv, fn(_) { next() * 0.7 })
  let a = Array::makei(m.nv, fn(_) { next() * 0.9 })
  let d = m.data()
  let tau = @algo.rnea(m, d, q, v, a, g=m.gravity)
  let gvec = @algo.compute_generalized_gravity(m, d, q, g=m.gravity)
  let nle = @algo.non_linear_effects(m, d, q, v, g=m.gravity)
  let qdd = @algo.aba(m, d, q, v, tau, g=m.gravity)
  let mass = @algo.crba(m, d, q)
  let minv = @algo.compute_minverse(m, d, q)
  let coriolis = @algo.compute_coriolis_matrix(m, d, q, v)
  let cen = @algo.ccrba(m, d, q, v)
  let jcom = @algo.jacobian_center_of_mass(m, d, q)
  let ke = @algo.kinetic_energy(m, d, q, v)
  let pe = @algo.potential_energy(m, d, q, g=m.gravity)
  ignore(@algo.compute_joint_jacobians(m, d, q))
  let fid = match m.find_frame(frame_name) {
    Some(i) => i
    None => fail("missing frame " + frame_name)
  }
  let fpose = d.frame_world[fid]
  let j_local = @algo.get_frame_jacobian(m, d, fid, Local)
  let j_world = @algo.get_frame_jacobian(m, d, fid, World)
  let j_lwa = @algo.get_frame_jacobian(m, d, fid, LocalWorldAligned)
  let dj_all = @algo.compute_joint_jacobians_time_variation(m, d, q, v)
  let dj_local = @algo.get_frame_jacobian_time_variation(
    m,
    d,
    dj_all,
    fid,
    Local,
  )
  let dj_lwa = @algo.get_frame_jacobian_time_variation(
    m,
    d,
    dj_all,
    fid,
    LocalWorldAligned,
  )
  let rd = @deriv.compute_rnea_derivatives(m, d, q, v, a, g=m.gravity)
  let ad = @deriv.compute_aba_derivatives(m, d, q, v, tau, g=m.gravity)
  let sb = StringBuilder()
  sb.write_string("{")
  sb.write_string("\"name\":" + json_str(name) + ",")
  sb.write_string("\"format\":" + json_str(format) + ",")
  sb.write_string("\"xml\":" + json_str(xml) + ",")
  sb.write_string("\"frame_name\":" + json_str(frame_name) + ",")
  sb.write_string("\"nq\":" + m.nq.to_string() + ",")
  sb.write_string("\"nv\":" + m.nv.to_string() + ",")
  sb.write_string("\"gravity\":" + json_vec3(m.gravity) + ",")
  sb.write_string("\"q\":" + json_num_arr(q) + ",")
  sb.write_string("\"v\":" + json_num_arr(v) + ",")
  sb.write_string("\"a\":" + json_num_arr(a) + ",")
  sb.write_string("\"frame_pos\":" + json_vec3(fpose.p) + ",")
  sb.write_string(
    "\"frame_quat_xyzw\":" +
    json_num_arr([fpose.r.x, fpose.r.y, fpose.r.z, fpose.r.w]) +
    ",",
  )
  sb.write_string("\"rnea_tau\":" + json_num_arr(tau) + ",")
  sb.write_string("\"gravity_vec\":" + json_num_arr(gvec) + ",")
  sb.write_string("\"nle\":" + json_num_arr(nle) + ",")
  sb.write_string("\"aba_qdd\":" + json_num_arr(qdd) + ",")
  sb.write_string("\"mass\":" + json_mat(mass) + ",")
  sb.write_string("\"minv\":" + json_mat(minv) + ",")
  sb.write_string("\"coriolis\":" + json_mat(coriolis) + ",")
  sb.write_string("\"total_mass\":" + cen.total_mass.to_string() + ",")
  sb.write_string("\"com\":" + json_vec3(cen.com) + ",")
  sb.write_string("\"jcom\":" + json_mat(jcom) + ",")
  sb.write_string("\"ag\":" + json_mat(cen.ag) + ",")
  sb.write_string("\"hg\":" + json_num_arr(cen.hg.to_array()) + ",")
  sb.write_string("\"ke\":" + ke.to_string() + ",")
  sb.write_string("\"pe\":" + pe.to_string() + ",")
  sb.write_string("\"j_local\":" + json_mat(j_local) + ",")
  sb.write_string("\"j_world\":" + json_mat(j_world) + ",")
  sb.write_string("\"j_lwa\":" + json_mat(j_lwa) + ",")
  sb.write_string("\"dj_local\":" + json_mat(dj_local) + ",")
  sb.write_string("\"dj_lwa\":" + json_mat(dj_lwa) + ",")
  sb.write_string("\"rnea_dtau_dq\":" + json_mat(rd.dtau_dq) + ",")
  sb.write_string("\"rnea_dtau_dv\":" + json_mat(rd.dtau_dv) + ",")
  sb.write_string("\"aba_da_dq\":" + json_mat(ad.da_dq) + ",")
  sb.write_string("\"aba_da_dv\":" + json_mat(ad.da_dv) + ",")
  sb.write_string("\"aba_da_dtau\":" + json_mat(ad.da_dtau))
  sb.write_string("}")
  sb.to_string()
}

///|
fn sample(offset : Int32) -> String raise {
  let cases = [
    dump_case(
      "planar_2link",
      "urdf",
      @fixtures.planar_2link_urdf,
      @parser.parse_urdf(@fixtures.planar_2link_urdf),
      "tip",
      11 + offset,
    ),
    dump_case(
      "ur5",
      "urdf",
      @fixtures.ur5_urdf,
      @parser.parse_urdf(@fixtures.ur5_urdf),
      "ee_link",
      23 + offset,
    ),
    dump_case(
      "franka_panda",
      "urdf",
      @fixtures.franka_panda_urdf,
      @parser.parse_urdf(@fixtures.franka_panda_urdf),
      "panda_tcp",
      37 + offset,
    ),
    dump_case(
      "push_cube",
      "mjcf",
      @fixtures.push_cube_mjcf,
      @parser.parse_mjcf(@fixtures.push_cube_mjcf),
      "pusher_site",
      53 + offset,
    ),
    dump_case(
      "peg_in_hole",
      "mjcf",
      @fixtures.peg_in_hole_mjcf,
      @parser.parse_mjcf(@fixtures.peg_in_hole_mjcf),
      "peg_tip",
      71 + offset,
    ),
  ]
  let sb = StringBuilder()
  sb.write_char('[')
  for i in 0..<cases.length() {
    if i > 0 {
      sb.write_char(',')
    }
    sb.write_string(cases[i])
  }
  sb.write_char(']')
  sb.to_string()
}

///|
fn main raise {
  // Keep the baseline as round zero so old reports remain reproducible.
  if @env.args().contains("--sweep") {
    for i in 0..<16 {
      println(sample(i * 47))
    }
  } else {
    println(sample(0))
  }
}
