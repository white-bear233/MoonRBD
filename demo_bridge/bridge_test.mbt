///|
test "demo_bridge exports valid JSON for the four built-in simulations" {
  let s1 = @demo_bridge.franka_probe(
    "[0.2,-0.4,0.1,-1.6,0.2,1.2,0.4,0.02,0.02]",
  )
  assert_true(s1.contains("\"ok\":true"))
  assert_true(s1.contains("\"manipulability\""))
  assert_true(s1.contains("\"geoms\":["))

  let s2 = @demo_bridge.push_cube_simulate(0.45, 7.0, 50)
  assert_true(s2.contains("\"ok\":true"))
  assert_true(s2.contains("\"contacts\":["))

  let s3 = @demo_bridge.peg_in_hole_simulate(0.004, 22.0, 0.6, 30)
  assert_true(s3.contains("\"ok\":true"))
  assert_true(s3.contains("\"peg_z\""))

  let s4_clean = @demo_bridge.world_model_audit(0.0, 0.0, "")
  assert_true(s4_clean.contains("\"passed\":true"))
  let s4_bad = @demo_bridge.world_model_audit(0.025, 2.0, "")
  assert_true(s4_bad.contains("\"passed\":false"))

  let sample = @demo_bridge.sample_rollout_json()
  let s4_custom = @demo_bridge.world_model_audit(0.0, 0.0, sample)
  assert_true(s4_custom.contains("\"ok\":true"))
  assert_true(s4_custom.contains("\"passed\":false"))
  assert_true(s4_custom.contains("\"mode_checked_frames\":0"))
  let empty = @json.parse(
    @demo_bridge.world_model_audit(0.0, 0.0, "{\"frames\":[]}"),
  )
  guard empty is Object(result) else { fail("expected an error object") }
  assert_true(result.get("ok") is Some(False))
}

///|
test "peg sidewall contact is active even when the first pair is separate" {
  let result = @json.parse(
    @demo_bridge.peg_in_hole_simulate(0.004, 26.0, 0.65, 25),
  )
  guard result is Object(obj) && obj.get("frames") is Some(Array(frames)) else {
    fail("missing peg frames")
  }
  guard frames[0] is Object(start) && frames[20] is Object(jam) else {
    fail("invalid peg frame")
  }
  assert_true(start.get("mode") is Some(String("Slip")))
  assert_true(start.get("active_contacts") is Some(Number(1.0, ..)))
  assert_true(jam.get("mode") is Some(String("Stick")))
  assert_true(jam.get("active_contacts") is Some(Number(1.0, ..)))
}

///|
test "local importer separates models, rejects bad offsets and recovers" {
  let arm = @demo_bridge.open_model(@fixtures.planar_2link_urdf)
  let other = @demo_bridge.open_model(@fixtures.push_cube_mjcf)
  let a = arm("")
  assert_true(a.contains("\"format\":\"URDF\""))
  assert_true(other("").contains("\"format\":\"MJCF\""))
  assert_true(arm("[0,0.7]") != a)
  assert_true(arm("[0]").contains("\"ok\":false"))
  assert_true(@demo_bridge.open_model("<bad/>")("").contains("\"ok\":false"))
  assert_eq(arm("[0,0]"), a)
}
