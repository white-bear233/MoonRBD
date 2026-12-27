///|
fn import_error(err : Error) -> String {
  let msg = Json::string(err.to_string()).stringify()
  "{\"ok\":false,\"error\":\{msg}}"
}

///|
/// Compile once per file. Keep offsets in the tangent space, including for
/// quaternion joints where the number of coordinates differs from the DoF.
pub fn open_model(xml : String) -> (String) -> String {
  try {
    let (m, format) = @parser.parse_model(xml)
    guard m.geoms.length() <= 256 && m.nv <= 128 && m.joints.length() <= 256 else {
      fail(
        "Interactive preview supports up to 256 geometries, 256 bodies and 128 DoF",
      )
    }
    let d = m.data()
    let zero = Array::make(m.nv, 0.0)
    fn bound(v : Double?) -> String {
      match v {
        Some(x) if x.is_finite() => x.to_string()
        _ => "null"
      }
    }
    let axes : Array[String] = []
    for i in 0..<m.joints.length() {
      let j = m.joints[i]
      let kind = match j.body.joint {
        Fixed => continue
        Revolute(_) => "hinge"
        Prismatic(_) => "slide"
        Planar => "planar"
        Spherical => "ball"
        FreeFlyer => "free"
      }
      let name = Json::string(j.body.name).stringify()
      let lo = bound(m.limits[i].lower)
      let hi = bound(m.limits[i].upper)
      axes.push(
        "{\"name\":\{name},\"kind\":\"\{kind}\",\"index\":\{j.iv},\"width\":\{j.width},\"lo\":\{lo},\"hi\":\{hi}}",
      )
    }
    let joints = axes.join(",")
    let neutral = m.neutral()
    fn probe(raw : String) -> String {
      try {
        let offsets : Array[Double] = if raw == "" {
          zero
        } else {
          @json.from_json(@json.parse(raw))
        }
        for x in offsets {
          guard x.is_finite() else { fail("Expected finite joint offsets") }
        }
        let q = m.integrate(neutral, offsets)
        let force = @algo.rnea(m, d, q, zero, zero, g=m.gravity)
        let (mass, com) = @algo.center_of_mass(m, d, q)
        let geoms = serialize_geoms(m, d, all_roles=true)
        let links : Array[String] = []
        for i in 0..<m.joints.length() {
          let parent = m.joints[i].body.parent
          links.push("[\{parent},\{j_vec3(d.world[i].p)}]")
        }
        let contacts = @contact.detect_contacts(m, d, margin=0.0)
        let points = contacts.map(c => j_vec3(c.point)).join(",")
        "{\"ok\":true,\"format\":\"\{format}\",\"nq\":\{m.nq},\"nv\":\{m.nv},\"joints\":[\{joints}],\"links\":[\{links.join(",")}],\"geoms\":\{geoms},\"mass\":\{mass},\"com\":\{j_vec3(com)},\"gravity\":\{j_num_arr(force)},\"contacts\":[\{points}]}"
      } catch {
        err => import_error(err)
      }
    }
    probe
  } catch {
    err => {
      let message = import_error(err)
      _ => message
    }
  }
}

///|
/// Native cannot expose closures through the C ABI. Only JS needs an FFI wrapper.
#cfg(target="js")
#export_name("open_model")
pub fn open_model_js(xml : String) -> (String) -> String {
  open_model(xml)
}
