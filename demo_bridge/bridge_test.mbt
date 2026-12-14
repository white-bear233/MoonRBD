///|
test "demo_bridge exports valid JSON for all 4 interactive workbench scenes" {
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
}
