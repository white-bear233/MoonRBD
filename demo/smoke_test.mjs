// Run with Node against the exact ES module loaded by the workbench.
import { readFileSync } from "node:fs";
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

const load = name => readFileSync(new URL("./models/" + name, import.meta.url), "utf8");
const arm = core.open_model(load("arm.urdf"));
const neutral = JSON.parse(arm(""));
assert.equal(neutral.format, "URDF");
assert.equal(neutral.mass, 2.3);
assert.equal(neutral.geoms.filter(g => g.role === "visual").length, 6);
assert.equal(neutral.geoms.filter(g => g.role === "collision").length, 2);
assert.deepEqual(neutral.joints.map(j => j.lo), [-1, -2]);
const turned = JSON.parse(arm("[0.5,0]"));
assert.notDeepEqual(turned.com, neutral.com);
assert.notDeepEqual(turned.gravity, neutral.gravity);
assert.notDeepEqual(turned.geoms.at(-1).pos, neutral.geoms.at(-1).pos);
for (const bad of ["[1]", "bad", "[true,0]"]) assert.equal(JSON.parse(arm(bad)).ok, false);
const ball = core.open_model(load("drop.xml").replace('name="ball"', "name='quoted\"ball'"));
const air = JSON.parse(ball(""));
assert.equal(air.format, "MJCF");
assert.equal(air.joints[0].name, 'quoted"ball');
assert.equal(air.nq, 7);
assert.equal(air.nv, 6);
assert.equal(air.gravity[2], 4.905);
assert.equal(air.contacts.length, 0);
assert.equal(JSON.parse(ball("[0,0,-0.2,0,0,0]")).contacts.length, 1);
assert.equal(JSON.parse(core.open_model("<bad/>")("")).ok, false);
assert.deepEqual(JSON.parse(arm("[0,0]")), neutral);
