import * as THREE from "three";
import { open_model } from "./moonrbd_core.mjs";

const samples = ["arm.urdf", "drop.xml"];
const components = {
  hinge: ["θ"], slide: ["d"], planar: ["x", "y", "rz"],
  ball: ["rx", "ry", "rz"], free: ["x", "y", "z", "rx", "ry", "rz"],
};

function evaluate(probe, offsets) {
  const result = JSON.parse(probe(offsets ? JSON.stringify(offsets) : ""));
  // MoonBit includes the internal source location before the XML line and path.
  if (!result.ok) throw new Error(result.error.replace(/^Failure: .*? FAILED: /, ""));
  return result;
}

export function mountImporter({ sidebar, hud, camera, setCamera, dynamicGroup, overlayGroup, clearGroup, makeGeomMesh }) {
  // Interpolate no file data into markup. Names, paths and parser diagnostics are arbitrary text.
  sidebar.innerHTML = `
    <section class="card">
      <h3>Import a robot</h3>
      <input type="file" id="model-file" hidden accept=".urdf,.mjcf,.xml">
      <button class="dropzone" id="choose-model">
        <strong>Choose a file or drop it here</strong>
        <span>URDF · MJCF · XML &nbsp; / &nbsp; up to 2 MiB</span>
      </button>
      <p class="desc privacy">Processed in this tab. Files stay on your device.</p>
      <div class="sample-row"><button class="btn" data-sample="0">Arm · URDF</button>
        <button class="btn" data-sample="1">Ball · MJCF</button>
        <a id="download-sample" hidden download>Download</a></div>
      <p class="file-error" role="alert"></p>
    </section>
    <section id="imported" class="card" hidden>
      <h3 id="model-title"></h3>
      <div class="metric-grid">
        <div class="metric"><div class="k">Coordinates / DoF</div><div class="v" id="dimensions"></div></div>
        <div class="metric"><div class="k">Moving mass</div><div class="v" id="mass"></div></div>
        <div class="metric"><div class="k">Bodies / Geoms</div><div class="v" id="counts"></div></div>
        <div class="metric"><div class="k">Contact points</div><div class="v" id="hits"></div></div>
      </div>
      <label class="mode-select"><input type="checkbox" id="collision-only"> Show collision geometry only</label>
      <div class="btn-row">
        <button id="reset-model" class="btn primary">Reset pose</button>
        <button id="fit-model" class="btn">Fit view</button>
      </div>
    </section>
    <section class="card" id="pose-panel" hidden>
      <h3>Joint offsets</h3>
      <p class="desc">Move a slider to see the gravity compensation force or torque at each axis.</p>
      <div id="axes"></div>
    </section>
    <p class="desc">Use a single expanded XML document. Meshes appear as scaled boxes. External assets and includes are unavailable.</p>`;
  hud.innerHTML = `
    <div class="hud-row"><span>Source</span><b id="source">Loading…</b></div>
    <div class="hud-row"><span><i class="dot" style="background:#38bdf8"></i> Center of mass (m)</span><b id="com"></b></div>
    <div class="hud-row"><span><i class="dot" style="background:#fb923c"></i> Contact points</span><b id="contact-hud"></b></div>`;
  const el = id => document.getElementById(id);
  const drop = el("choose-model"), file = el("model-file"), mode = el("collision-only");
  const error = sidebar.querySelector(".file-error");
  const sampleLink = el("download-sample");
  let ticket = 0, probe, data, offsets, rows, bounds;
  const vec = xyz => new THREE.Vector3(...xyz);

  function marker(position, radius, color) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(radius, 14, 10),
      new THREE.MeshBasicMaterial({ color, depthTest: false }));
    dot.renderOrder = 4;
    dot.position.fromArray(position);
    overlayGroup.add(dot);
  }

  function fit() {
    const center = bounds.getCenter(new THREE.Vector3());
    const radius = Math.max(0.08, bounds.getSize(new THREE.Vector3()).length() / 2);
    const dist = 3.25 * radius / Math.min(1, camera.aspect);
    camera.near = Math.min(0.01, radius / 40);
    camera.far = Math.max(20, dist * 10);
    camera.updateProjectionMatrix();
    const pos = vec([0.46, -1, 0.43]).setLength(dist).add(center);
    setCamera(pos.toArray(), center.toArray());
  }

  function render() {
    clearGroup(dynamicGroup);
    clearGroup(overlayGroup);
    bounds = new THREE.Box3();
    const styled = new Set(data.geoms.filter(g => g.role === "visual").map(g => g.parent));
    let solids = 0;
    for (const g of data.geoms) {
      if (mode.checked ? g.role === "visual" : g.role === "collision" && styled.has(g.parent)) continue;
      const mesh = makeGeomMesh(g, mode.checked && g.shape !== "plane" ? {color: 0x38bdf8, opacity: 0.7} : {});
      dynamicGroup.add(mesh);
      if (g.shape !== "plane") {
        bounds.expandByObject(mesh);
        solids++;
      } else {
        bounds.expandByPoint(mesh.position);
      }
    }
    if (!solids) {
      for (const [parent, point] of data.links) {
        const p = vec(point);
        bounds.expandByPoint(p);
        marker(point, 0.016, 0xfbbf24);
        if (parent < 0) continue;
        const line = new THREE.BufferGeometry().setFromPoints([p, vec(data.links[parent][1])]);
        dynamicGroup.add(new THREE.Line(line, new THREE.LineBasicMaterial({color: 0x93c5fd})));
      }
    }
    const radius = Math.max(0.002, 0.015 * bounds.getSize(new THREE.Vector3()).length());
    if (data.mass > 0) marker(data.com, radius, 0x38bdf8);
    for (const point of data.contacts.slice(0, 256)) marker(point, radius, 0xfb923c);
    el("hits").textContent = el("contact-hud").textContent = data.contacts.length;
    el("com").textContent = data.mass > 0 ? data.com.map(x => x.toFixed(3)).join("  ") : "—";
    rows.forEach(({slider, value, linear}, i) => {
      slider.value = offsets[i];
      value.textContent = offsets[i].toFixed(3) + (linear ? " m" : " rad") + "  ·  " +
        data.gravity[i].toFixed(3) + (linear ? " N" : " N·m");
    });
  }

  function update(next) {
    try {
      data = evaluate(probe, next);
      offsets = next;
      error.textContent = "";
    } catch (err) {
      error.textContent = err.message;
    }
    render();
  }

  function buildControls() {
    const panel = el("axes");
    panel.replaceChildren();
    rows = [];
    for (const joint of data.joints) {
      components[joint.kind].forEach((component, k) => {
        const index = joint.index + k;
        const linear = ["x", "y", "z", "d"].includes(component);
        const range = linear ? 0.5 : Math.PI;
        const name = (joint.name || "Body " + index) + " · " + component;
        const row = document.createElement("div");
        row.className = "control-row";
        const label = document.createElement("label");
        label.textContent = name;
        const value = document.createElement("span");
        value.className = "val";
        label.append(value);
        const slider = document.createElement("input");
        slider.type = "range";
        slider.id = label.htmlFor = "axis-" + index;
        slider.setAttribute("aria-label", name);
        const lo = joint.width === 1 ? joint.lo : null;
        const hi = joint.width === 1 ? joint.hi : null;
        slider.min = lo ?? Math.min(-range, (hi ?? 0) - range);
        slider.max = hi ?? Math.max(range, (lo ?? 0) + range);
        slider.step = "any";
        slider.oninput = () => {
          const next = offsets.slice();
          next[index] = slider.valueAsNumber;
          update(next);
        };
        row.append(label, slider);
        panel.append(row);
        rows[index] = { slider, value, linear };
      });
    }
    el("pose-panel").hidden = data.nv === 0;
  }

  function initialPose(model) {
    const pose = Array(model.nv).fill(0);
    for (const j of model.joints) {
      if (j.width === 1) pose[j.index] = Math.max(j.lo ?? -Infinity, Math.min(0, j.hi ?? Infinity));
    }
    return pose;
  }

  async function load(input) {
    const token = ++ticket;
    error.textContent = "";
    const sample = typeof input === "string";
    const name = sample ? input : input.name;
    try {
      let xml;
      if (sample) {
        const response = await fetch("./models/" + name);
        if (!response.ok) throw new Error("Cannot load sample " + name);
        xml = await response.text();
      } else {
        if (input.size > 2 * 1024 * 1024) throw new Error("Choose a file under 2 MiB.");
        xml = await input.text();
      }
      if (!drop.isConnected || token !== ticket) return;
      const next = open_model(xml);
      const preview = evaluate(next);
      const pose = initialPose(preview);
      const model = pose.some(x => x !== 0) ? evaluate(next, pose) : preview;
      probe = next;
      data = model;
      offsets = pose;
      mode.checked = false;
      mode.disabled = !data.geoms.some(g => g.role !== "visual");
      sampleLink.hidden = !sample;
      if (sample) sampleLink.href = "./models/" + name;
      el("imported").hidden = false;
      el("model-title").textContent = name;
      el("source").textContent = data.format + (sample ? " · sample" : " · local");
      el("dimensions").textContent = data.nq + " / " + data.nv;
      el("mass").textContent = data.mass.toFixed(3) + " kg";
      el("counts").textContent = data.links.length + " / " + data.geoms.length;
      buildControls();
      render();
      fit();
    } catch (err) {
      if (!drop.isConnected || token !== ticket) return;
      if (!data) el("source").textContent = "No model";
      error.textContent = name + " — " + err.message;
    }
  }

  mode.onchange = render;
  el("fit-model").onclick = fit;
  el("reset-model").onclick = () => { update(initialPose(data)); fit(); };
  for (const btn of sidebar.querySelectorAll("[data-sample]")) {
    btn.onclick = () => load(samples[btn.dataset.sample]);
  }
  drop.onclick = () => file.click();
  file.onchange = () => {
    if (file.files.length) load(file.files[0]);
    file.value = "";
  };
  drop.ondragover = event => { event.preventDefault(); drop.classList.add("over"); };
  drop.ondragleave = () => drop.classList.remove("over");
  drop.ondrop = event => {
    event.preventDefault();
    drop.classList.remove("over");
    if (event.dataTransfer.files.length) load(event.dataTransfer.files[0]);
  };
  load(samples[0]);
}
