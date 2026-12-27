// Run with Node against the exact ES module loaded by the workbench.
import assert from "node:assert/strict";
import * as core from "./moonrbd_core.mjs";

const pose = [0, 0.65, 0, -0.9, 0, 1.65, 0.78, 0.038, 0.038];
const probe = JSON.parse(core.franka_probe(JSON.stringify(pose)));
assert.equal(probe.ok, true);
assert.ok(Math.abs(probe.tau_gravity[1] + 47.16190897) < 1e-8);

const cube = JSON.parse(core.push_cube_simulate(0.85, 7.5, 100));
const peg = JSON.parse(core.peg_in_hole_simulate(0.004, 26, 0.65, 80));
for (const { frames } of [cube, peg]) {
  assert.ok(frames.length > 0);
  for (const frame of frames) {
    const active = frame.contacts.filter(c => c.mode !== "Separate");
    const slipping = active.some(c => c.mode === "Slip");
    assert.equal(frame.active_contacts, active.length);
    assert.equal(frame.mode, slipping ? "Slip" : active.length ? "Stick" : "Separate");
  }
}
assert.equal(peg.frames[20].mode, "Stick");

const audit = text => JSON.parse(core.world_model_audit(0, 0, text));
assert.equal(audit("").report.passed, true);
assert.equal(audit('{"frames":[]}').ok, false);
const { frames, dt } = JSON.parse(core.sample_rollout_json());
const pair = frames.slice(0, 2);
// A small velocity jump crosses the 0.5 N limit missed by the old HUD.
pair[1].v[3] += 0.007;
const { report } = audit(JSON.stringify({ frames: pair, dt }));
assert.equal(report.passed, false);
assert.equal(report.frames[0].physics_passed, false);
assert.equal(report.mode_checked_frames, 0);
