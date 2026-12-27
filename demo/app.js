import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import * as MoonRBD from "./moonrbd_core.mjs";
import { mountImporter } from "./import.js";

const licenses = document.querySelector(".licenses");
document.addEventListener("click", event => {
  if (!licenses.contains(event.target) || event.target.closest("a")) licenses.open = false;
});
licenses.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    licenses.open = false;
    licenses.querySelector("summary").focus();
  }
});

const MODE_COLORS = {
  Stick: 0x22c55e,
  Slip: 0xf97316,
  Separate: 0x64748b,
};

const state = {
  sceneId: "franka",
  playing: true,
  frameIdx: 0,
  simData: null,
  lastTick: 0,
  frankaQ: [0.15, -0.45, 0.1, -1.75, 0.15, 1.35, 0.45, 0.025, 0.025],
  pushParams: { mu: 0.45, force: 7.5, steps: 135 },
  pegParams: { offset: 0.004, force: 24.0, mu: 0.6, steps: 80 },
  auditParams: { pen: 0.02, slip: 1.8, customJson: "" },
};

// --- Three.js Scene Setup (Z-up matching URDF/MJCF) ---
const container = document.getElementById("viewport");
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
container.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x090d16);

const camera = new THREE.PerspectiveCamera(45, 1, 0.01, 20);
camera.up.set(0, 0, 1);
camera.position.set(1.25, -1.25, 0.95);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.target.set(0, 0, 0.35);

// Studio lighting
scene.add(new THREE.AmbientLight(0xdbeafe, 0.65));
const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
keyLight.position.set(2.5, -2.0, 4.0);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x60a5fa, 0.45);
fillLight.position.set(-2.0, 2.5, 1.5);
scene.add(fillLight);

// Ground grid in XY plane (Z=0)
const grid = new THREE.GridHelper(3.0, 30, 0x334155, 0x1e293b);
grid.rotation.x = Math.PI / 2;
grid.position.z = -0.0005;
scene.add(grid);

const worldAxes = new THREE.AxesHelper(0.18);
scene.add(worldAxes);

const dynamicGroup = new THREE.Group();
const overlayGroup = new THREE.Group();
scene.add(dynamicGroup);
scene.add(overlayGroup);

function clearGroup(g) {
  while (g.children.length > 0) {
    const child = g.children[0];
    g.remove(child);
    child.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}

function makeGeomMesh(g, opts = {}) {
  let geometry;
  if (g.shape === "plane") {
    geometry = new THREE.PlaneGeometry(2.4, 2.4);
    geometry.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1), new THREE.Vector3(...g.dims).normalize()
    ));
  } else if (g.shape === "ellipsoid") {
    geometry = new THREE.SphereGeometry(1, 32, 24);
    geometry.scale(...g.dims);
  } else if (g.shape === "box") {
    geometry = new THREE.BoxGeometry(g.dims[0] * 2, g.dims[1] * 2, g.dims[2] * 2);
  } else if (g.shape === "sphere") {
    geometry = new THREE.SphereGeometry(g.dims[0], 24, 18);
  } else if (g.shape === "cylinder") {
    geometry = new THREE.CylinderGeometry(g.dims[0], g.dims[0], g.dims[1] * 2, 24);
    geometry.rotateX(Math.PI / 2);
  } else if (g.shape === "capsule") {
    geometry = new THREE.CapsuleGeometry(g.dims[0], g.dims[1] * 2, 10, 20);
    geometry.rotateX(Math.PI / 2);
  } else {
    geometry = new THREE.BoxGeometry(0.06, 0.06, 0.06);
  }

  const [r, gr, b, a] = g.rgba;
  const baseColor = opts.color ?? new THREE.Color(r, gr, b);
  const isPlane = g.shape === "plane";
  const isWall = g.name.startsWith("wall_");
  const opacity = opts.opacity ?? (isPlane ? 0.35 : isWall ? 0.34 : a);
  const material = new THREE.MeshStandardMaterial({
    color: baseColor,
    roughness: isPlane ? 0.85 : 0.38,
    metalness: isPlane ? 0.05 : 0.22,
    transparent: opacity < 0.99 || !!opts.wireframe,
    opacity,
    wireframe: !!opts.wireframe,
    side: isPlane ? THREE.DoubleSide : THREE.FrontSide,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(g.pos[0], g.pos[1], g.pos[2]);
  mesh.quaternion.set(g.quat[0], g.quat[1], g.quat[2], g.quat[3]);
  mesh.castShadow = !isPlane && !opts.wireframe;
  mesh.receiveShadow = true;
  return mesh;
}

function addContactVisuals(contacts, scaleForce = 0.018, coneHeight = 0.065) {
  const zAxis = new THREE.Vector3(0, 0, 1);
  for (const c of contacts) {
    const color = MODE_COLORS[c.mode] ?? 0x94a3b8;
    const p = new THREE.Vector3(c.pos[0], c.pos[1], c.pos[2]);
    const n = new THREE.Vector3(c.normal[0], c.normal[1], c.normal[2]).normalize();

    // Contact anchor sphere
    const dot = new THREE.Mesh(
      new THREE.SphereGeometry(0.0055, 14, 12),
      new THREE.MeshBasicMaterial({ color })
    );
    dot.position.copy(p);
    overlayGroup.add(dot);

    // Translucent 3D Coulomb friction cone (apex at contact point, opening along +n)
    const radius = Math.max(0.004, c.mu * coneHeight);
    const coneGeo = new THREE.ConeGeometry(radius, coneHeight, 24, 1, true);
    // Default ConeGeometry has apex at +H/2 along Y; flip so apex is at origin opening along +Z
    coneGeo.rotateX(-Math.PI / 2);
    coneGeo.translate(0, 0, coneHeight / 2);
    const coneMat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: c.mode === "Separate" ? 0.12 : 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const cone = new THREE.Mesh(coneGeo, coneMat);
    cone.position.copy(p);
    cone.quaternion.setFromUnitVectors(zAxis, n);
    overlayGroup.add(cone);

    // Contact force arrow
    const f = new THREE.Vector3(c.force[0], c.force[1], c.force[2]);
    const fMag = f.length();
    if (fMag > 1e-4) {
      const len = Math.min(0.18, Math.max(0.025, fMag * scaleForce));
      const arrow = new THREE.ArrowHelper(f.clone().normalize(), p, len, color, 0.018, 0.011);
      overlayGroup.add(arrow);
    }
  }
}

// --- Frame & Scene Renderers ---
const sidebar = document.getElementById("sidebar");
const hud = document.getElementById("hud");
const playbackBar = document.getElementById("playback-bar");
const scrubber = document.getElementById("scrubber");
const btnPlay = document.getElementById("btn-play");
const frameLabel = document.getElementById("frame-label");

function setCamera(pos, target) {
  camera.position.set(pos[0], pos[1], pos[2]);
  controls.target.set(target[0], target[1], target[2]);
  controls.update();
}

function renderFranka() {
  playbackBar.classList.add("hidden");
  const t0 = performance.now();
  const data = JSON.parse(MoonRBD.franka_probe(JSON.stringify(state.frankaQ)));
  const ms = (performance.now() - t0).toFixed(2);
  if (!data.ok) return;

  clearGroup(dynamicGroup);
  clearGroup(overlayGroup);

  const linkColors = [
    0x334155, 0xe2e8f0, 0xcbd5e1, 0xe2e8f0, 0xcbd5e1, 0xe2e8f0, 0x94a3b8, 0x38bdf8, 0x0ea5e9,
    0xf97316, 0xf97316,
  ];
  data.geoms.forEach((g, i) => {
    dynamicGroup.add(makeGeomMesh(g, { color: linkColors[i % linkColors.length] }));
  });

  // CoM indicator sphere
  const comMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.024, 20, 16),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  comMesh.position.set(data.com[0], data.com[1], data.com[2]);
  overlayGroup.add(comMesh);

  // TCP triad
  const tcpAxes = new THREE.AxesHelper(0.12);
  tcpAxes.position.set(data.tcp_pos[0], data.tcp_pos[1], data.tcp_pos[2]);
  tcpAxes.quaternion.set(data.tcp_quat[0], data.tcp_quat[1], data.tcp_quat[2], data.tcp_quat[3]);
  overlayGroup.add(tcpAxes);

  // Update torque bars & HUD
  const torqueHost = document.getElementById("franka-torques");
  if (torqueHost) {
    const maxTau = Math.max(10, ...data.tau_gravity.slice(0, 7).map((x) => Math.abs(x)));
    torqueHost.innerHTML = data.tau_gravity
      .slice(0, 7)
      .map((val, idx) => {
        const pct = Math.min(100, (Math.abs(val) / maxTau) * 100).toFixed(1);
        return `<div class="bar-row"><span>J${idx + 1}</span><div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div><span style="text-align:right">${val.toFixed(1)}</span></div>`;
      })
      .join("");
  }

  hud.innerHTML = `
    <div class="hud-row"><span>MoonBit Solve</span><b>${ms} ms</b></div>
    <div class="hud-row"><span>Movable Mass</span><b>${data.total_mass.toFixed(2)} kg</b></div>
    <div class="hud-row"><span>TCP XYZ</span><b>${data.tcp_pos.map((x) => x.toFixed(3)).join(", ")}</b></div>
    <div class="hud-row"><span>Manipulability</span><b>${data.manipulability.toFixed(4)}</b></div>
    <div class="hud-row"><span>σ(J_pos)</span><b>${data.singular_values.map((s) => s.toFixed(2)).join(" / ")}</b></div>
  `;
}

function buildFrankaSidebar() {
  const limits = [
    [-2.8, 2.8],
    [-1.7, 1.7],
    [-2.8, 2.8],
    [-3.0, -0.1],
    [-2.8, 2.8],
    [0.0, 3.7],
    [-2.8, 2.8],
    [0.0, 0.04],
  ];
  sidebar.innerHTML = `
    <div class="card">
      <h3>Scene 1 · Franka Panda 9-DOF</h3>
      <p class="desc">Real-time pure MoonBit FK, RNEA gravity compensation torques, movable CoM, and 3×7 TCP Jacobian singular values.</p>
      <div class="btn-row">
        <button class="btn primary" id="f-ready">Ready</button>
        <button class="btn" id="f-reach">Reach</button>
        <button class="btn" id="f-fold">Fold</button>
        <button class="btn" id="f-sing">Near-Singular</button>
      </div>
    </div>
    <div class="card">
      <h3>Joint Coordinates (rad / m)</h3>
      <div id="franka-sliders"></div>
    </div>
    <div class="card">
      <h3>RNEA Gravity Torques (N·m)</h3>
      <div id="franka-torques"></div>
    </div>
  `;
  const sliderHost = document.getElementById("franka-sliders");
  limits.forEach(([lo, hi], i) => {
    const label = i < 7 ? `Joint ${i + 1}` : "Gripper";
    const row = document.createElement("div");
    row.className = "control-row";
    row.innerHTML = `
      <label><span>${label}</span><span class="val" id="fv-${i}">${state.frankaQ[i].toFixed(2)}</span></label>
      <input type="range" id="fs-${i}" min="${lo}" max="${hi}" step="${i === 7 ? 0.002 : 0.02}" value="${state.frankaQ[i]}" />
    `;
    sliderHost.appendChild(row);
    row.querySelector("input").addEventListener("input", (e) => {
      const v = parseFloat(e.target.value);
      state.frankaQ[i] = v;
      if (i === 7) state.frankaQ[8] = v;
      document.getElementById(`fv-${i}`).textContent = v.toFixed(2);
      renderFranka();
    });
  });

  const applyPreset = (arr) => {
    state.frankaQ = [...arr];
    arr.slice(0, 8).forEach((v, i) => {
      const el = document.getElementById(`fs-${i}`);
      const vl = document.getElementById(`fv-${i}`);
      if (el) el.value = v;
      if (vl) vl.textContent = v.toFixed(2);
    });
    renderFranka();
  };
  document.getElementById("f-ready").onclick = () => applyPreset([0.15, -0.45, 0.1, -1.75, 0.15, 1.35, 0.45, 0.025, 0.025]);
  document.getElementById("f-reach").onclick = () => applyPreset([0.0, 0.65, 0.0, -0.9, 0.0, 1.65, 0.78, 0.038, 0.038]);
  document.getElementById("f-fold").onclick = () => applyPreset([-0.6, -0.9, 0.5, -2.55, -0.4, 2.2, -0.5, 0.005, 0.005]);
  document.getElementById("f-sing").onclick = () => applyPreset([0.0, 0.05, 0.0, -0.12, 0.0, 0.15, 0.0, 0.02, 0.02]);
}

function renderPushFrame(idx) {
  const sim = state.simData;
  if (!sim || !sim.frames.length) return;
  const f = sim.frames[idx];
  clearGroup(dynamicGroup);
  clearGroup(overlayGroup);
  for (const g of f.geoms) {
    dynamicGroup.add(makeGeomMesh(g));
  }
  addContactVisuals(f.contacts, 0.022, 0.065);

  const badgeCls = f.mode.toLowerCase();
  hud.innerHTML = `
    <div class="hud-row"><span>Phase</span><b>${f.phase}</b></div>
    <div class="hud-row"><span>Contact Mode</span><span class="badge ${badgeCls}">${f.mode}</span></div>
    <div class="hud-row"><span>Cube X / Z</span><b>${f.cube_x.toFixed(3)} / ${f.cube_z.toFixed(3)} m</b></div>
    <div class="hud-row"><span>ADMM KKT</span><b>${f.kkt.toExponential(1)}</b></div>
    <div class="hud-row"><span>Max Pen</span><b>${(f.penetration * 1000).toFixed(2)} mm</b></div>
  `;
  scrubber.value = idx;
  frameLabel.textContent = `${idx + 1} / ${sim.frames.length}`;
}

function runPushSimulation() {
  const t0 = performance.now();
  const data = JSON.parse(
    MoonRBD.push_cube_simulate(state.pushParams.mu, state.pushParams.force, state.pushParams.steps)
  );
  const ms = (performance.now() - t0).toFixed(1);
  state.simData = data;
  state.frameIdx = 0;
  state.playing = true;
  btnPlay.textContent = "Pause";
  playbackBar.classList.remove("hidden");
  scrubber.max = Math.max(0, data.frames.length - 1);

  const evHost = document.getElementById("push-events");
  if (evHost) {
    evHost.innerHTML =
      data.events
        .map(
          (e) =>
            `<div class="event-item" data-step="${e.step}"><span>t=${e.time.toFixed(2)}s · ${e.kind}</span><span class="badge ${e.to.toLowerCase()}">${e.from}→${e.to}</span></div>`
        )
        .join("") || `<div class="desc">No contact-mode transitions recorded.</div>`;
    evHost.querySelectorAll(".event-item").forEach((el) => {
      el.onclick = () => {
        state.playing = false;
        btnPlay.textContent = "Play";
        state.frameIdx = parseInt(el.dataset.step, 10);
        renderPushFrame(state.frameIdx);
      };
    });
  }
  const timeEl = document.getElementById("push-solve-ms");
  if (timeEl) timeEl.textContent = `${ms} ms (${data.frames.length} steps)`;
  renderPushFrame(0);
}

function buildPushSidebar() {
  sidebar.innerHTML = `
    <div class="card">
      <h3>Scene 2 · Push-Cube 3D Friction-Cone Lab</h3>
      <p class="desc">Moreau-Jean + Pre-Factorized ADMM 3D Signorini-Coulomb solver. Translucent cones show exact μ·Fₙ friction cones at all 4 cube corners.</p>
      <div class="control-row">
        <label><span>Friction μ</span><span class="val" id="pv-mu">${state.pushParams.mu.toFixed(2)}</span></label>
        <input type="range" id="ps-mu" min="0.15" max="0.90" step="0.05" value="${state.pushParams.mu}" />
      </div>
      <div class="control-row">
        <label><span>Push Force Fₓ (N)</span><span class="val" id="pv-f">${state.pushParams.force.toFixed(1)}</span></label>
        <input type="range" id="ps-f" min="1.5" max="12.0" step="0.5" value="${state.pushParams.force}" />
      </div>
      <div class="btn-row">
        <button class="btn primary" id="p-run">Simulate in MoonBit</button>
        <button class="btn" id="p-lowmu">Ice (μ=0.15)</button>
        <button class="btn" id="p-highmu">Rubber (μ=0.85)</button>
      </div>
      <div class="desc" style="margin-top:8px;margin-bottom:0">Total MoonBit rollout time: <b id="push-solve-ms">—</b></div>
    </div>
    <div class="card">
      <h3>Contact-Mode Event Stream (Click to Jump)</h3>
      <div class="event-list" id="push-events"></div>
    </div>
  `;
  const muIn = document.getElementById("ps-mu");
  const fIn = document.getElementById("ps-f");
  muIn.oninput = () => {
    state.pushParams.mu = parseFloat(muIn.value);
    document.getElementById("pv-mu").textContent = state.pushParams.mu.toFixed(2);
  };
  fIn.oninput = () => {
    state.pushParams.force = parseFloat(fIn.value);
    document.getElementById("pv-f").textContent = state.pushParams.force.toFixed(1);
  };
  document.getElementById("p-run").onclick = runPushSimulation;
  document.getElementById("p-lowmu").onclick = () => {
    state.pushParams.mu = 0.15;
    muIn.value = 0.15;
    document.getElementById("pv-mu").textContent = "0.15";
    runPushSimulation();
  };
  document.getElementById("p-highmu").onclick = () => {
    state.pushParams.mu = 0.85;
    muIn.value = 0.85;
    document.getElementById("pv-mu").textContent = "0.85";
    runPushSimulation();
  };
}

function renderPegFrame(idx) {
  const sim = state.simData;
  if (!sim || !sim.frames.length) return;
  const f = sim.frames[idx];
  clearGroup(dynamicGroup);
  clearGroup(overlayGroup);
  for (const g of f.geoms) {
    dynamicGroup.add(makeGeomMesh(g));
  }
  addContactVisuals(f.contacts, 0.004, 0.032);

  const badgeCls = f.mode.toLowerCase();
  hud.innerHTML = `
    <div class="hud-row"><span>Contact Mode</span><span class="badge ${badgeCls}">${f.mode}</span></div>
    <div class="hud-row"><span>Peg Z (height)</span><b>${(f.peg_z * 1000).toFixed(1)} mm</b></div>
    <div class="hud-row"><span>Peg X (offset)</span><b>${(f.peg_x * 1000).toFixed(2)} mm</b></div>
    <div class="hud-row"><span>Active Contacts</span><b>${f.active_contacts}</b></div>
    <div class="hud-row"><span>Max Pen</span><b>${(f.penetration * 1000).toFixed(2)} mm</b></div>
  `;
  scrubber.value = idx;
  frameLabel.textContent = `${idx + 1} / ${sim.frames.length}`;
}

function runPegSimulation() {
  const t0 = performance.now();
  const data = JSON.parse(
    MoonRBD.peg_in_hole_simulate(
      state.pegParams.offset,
      state.pegParams.force,
      state.pegParams.mu,
      state.pegParams.steps
    )
  );
  const ms = (performance.now() - t0).toFixed(1);
  state.simData = data;
  state.frameIdx = 0;
  state.playing = true;
  btnPlay.textContent = "Pause";
  playbackBar.classList.remove("hidden");
  scrubber.max = Math.max(0, data.frames.length - 1);

  const lastZ = data.frames[data.frames.length - 1]?.peg_z ?? 0.14;
  const startZ = data.frames[0]?.peg_z ?? 0.14;
  const dropMm = ((startZ - lastZ) * 1000).toFixed(1);
  const jammed = parseFloat(dropMm) < 15.0;
  const diag = document.getElementById("peg-diag");
  if (diag) {
    diag.innerHTML = `
      <div class="metric"><div class="k">Insertion Depth</div><div class="v">${dropMm} mm</div></div>
      <div class="metric"><div class="k">Diagnosis</div><div class="v"><span class="badge ${jammed ? "fail" : "pass"}">${jammed ? "JAMMED" : "SMOOTH"}</span></div></div>
      <div class="metric"><div class="k">Mode Events</div><div class="v">${data.events.length}</div></div>
      <div class="metric"><div class="k">MoonBit Time</div><div class="v">${ms} ms</div></div>
    `;
  }
  renderPegFrame(0);
}

function buildPegSidebar() {
  sidebar.innerHTML = `
    <div class="card">
      <h3>Scene 3 · Peg-in-Hole Multi-Contact</h3>
      <p class="desc">6-DOF capsule peg inside a 4-wall slot fixture. Compare smooth centered insertion vs sidewall Coulomb friction jamming.</p>
      <div class="control-row">
        <label><span>Side Force Fₓ (N)</span><span class="val" id="pegv-f">${state.pegParams.force.toFixed(0)}</span></label>
        <input type="range" id="pegs-f" min="0" max="30" step="2" value="${state.pegParams.force}" />
      </div>
      <div class="control-row">
        <label><span>Wall Friction μ</span><span class="val" id="pegv-mu">${state.pegParams.mu.toFixed(2)}</span></label>
        <input type="range" id="pegs-mu" min="0.10" max="0.90" step="0.05" value="${state.pegParams.mu}" />
      </div>
      <div class="btn-row">
        <button class="btn primary" id="peg-run">Simulate</button>
        <button class="btn" id="peg-smooth">Centered Smooth</button>
        <button class="btn danger" id="peg-jam">Sidewall Jam</button>
      </div>
    </div>
    <div class="card">
      <h3>Insertion Diagnosis</h3>
      <div class="metric-grid" id="peg-diag"></div>
    </div>
  `;
  const fIn = document.getElementById("pegs-f");
  const muIn = document.getElementById("pegs-mu");
  fIn.oninput = () => {
    state.pegParams.force = parseFloat(fIn.value);
    document.getElementById("pegv-f").textContent = state.pegParams.force.toFixed(0);
  };
  muIn.oninput = () => {
    state.pegParams.mu = parseFloat(muIn.value);
    document.getElementById("pegv-mu").textContent = state.pegParams.mu.toFixed(2);
  };
  document.getElementById("peg-run").onclick = runPegSimulation;
  document.getElementById("peg-smooth").onclick = () => {
    state.pegParams.offset = 0.0;
    state.pegParams.force = 0.0;
    fIn.value = 0;
    document.getElementById("pegv-f").textContent = "0";
    runPegSimulation();
  };
  document.getElementById("peg-jam").onclick = () => {
    state.pegParams.offset = 0.004;
    state.pegParams.force = 26.0;
    state.pegParams.mu = 0.65;
    fIn.value = 26;
    muIn.value = 0.65;
    document.getElementById("pegv-f").textContent = "26";
    document.getElementById("pegv-mu").textContent = "0.65";
    runPegSimulation();
  };
}

function drawAuditChart(report, activeIdx) {
  const canvas = document.getElementById("audit-chart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const w = (canvas.width = canvas.clientWidth * 2);
  const h = (canvas.height = canvas.clientHeight * 2);
  ctx.clearRect(0, 0, w, h);

  const frames = report.frames;
  if (!frames.length) return;
  const maxDyn = Math.max(5.0, report.max_dynamics_residual);
  const maxPen = Math.max(0.01, report.max_penetration);

  const drawSeries = (getter, maxVal, color) => {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    frames.forEach((fr, i) => {
      const x = (i / Math.max(1, frames.length - 1)) * (w - 16) + 8;
      const y = h - 14 - (Math.min(maxVal, getter(fr)) / maxVal) * (h - 28);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };

  drawSeries((fr) => fr.dynamics_residual, maxDyn, "#f97316");
  drawSeries((fr) => fr.penetration, maxPen, "#ef4444");
  drawSeries((fr) => fr.friction_violation, maxDyn, "#38bdf8");

  // Playhead
  const px = (activeIdx / Math.max(1, frames.length - 1)) * (w - 16) + 8;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(px, 4);
  ctx.lineTo(px, h - 4);
  ctx.stroke();
}

function renderAuditFrame(idx) {
  const sim = state.simData;
  if (!sim || !sim.visuals.length) return;
  const vis = sim.visuals[idx];
  const fr = sim.report.frames[idx];
  const violated = !fr.physics_passed || !fr.mode_matches;
  const status = !fr.physics_passed ? "VIOLATION" : !fr.mode_matches ? "MODE MISMATCH" : "VALID";

  clearGroup(dynamicGroup);
  clearGroup(overlayGroup);

  // Physical reference geometries
  for (const g of vis.ref_geoms) {
    dynamicGroup.add(makeGeomMesh(g, { opacity: g.name === "cube_geom" ? 0.55 : undefined }));
  }
  // Audited world-model predicted cube overlay (red wireframe when violating physics!)
  const predCube = vis.pred_geoms.find((g) => g.name === "cube_geom");
  if (predCube) {
    overlayGroup.add(
      makeGeomMesh(predCube, {
        color: violated ? 0xef4444 : 0x22c55e,
        opacity: violated ? 0.85 : 0.45,
        wireframe: violated,
      })
    );
  }

  drawAuditChart(sim.report, idx);
  hud.innerHTML = `
    <div class="hud-row"><span>Frame Status</span><span class="badge ${violated ? "fail" : "pass"}">${status}</span></div>
    <div class="hud-row"><span>Penetration</span><b>${(fr.penetration * 1000).toFixed(2)} mm</b></div>
    <div class="hud-row"><span>RNEA Residual</span><b>${fr.dynamics_residual.toFixed(2)} N</b></div>
    <div class="hud-row"><span>Cone Violation</span><b>${Math.max(fr.friction_violation, fr.tensile_violation).toFixed(2)} N</b></div>
    <div class="hud-row"><span>Kinematic Error</span><b>${fr.kinematic_error.toFixed(4)}</b></div>
    <div class="hud-row"><span>Overall Score</span><b>${sim.report.physics_score.toFixed(1)} / 100</b></div>
  `;
  scrubber.value = idx;
  frameLabel.textContent = `${idx + 1} / ${sim.visuals.length}`;
}

function runAuditSimulation() {
  const data = JSON.parse(
    MoonRBD.world_model_audit(
      state.auditParams.pen,
      state.auditParams.slip,
      state.auditParams.customJson
    )
  );
  if (!data.ok) {
    alert("Audit error: " + data.error);
    return;
  }
  state.simData = data;
  state.frameIdx = 0;
  state.playing = true;
  btnPlay.textContent = "Pause";
  playbackBar.classList.remove("hidden");
  scrubber.max = Math.max(0, data.visuals.length - 1);

  const rep = data.report;
  const host = document.getElementById("audit-summary");
  if (host) {
    const modeAccuracy = rep.mode_checked_frames > 0
      ? `${(rep.mode_accuracy * 100).toFixed(0)}% (edit ${rep.mode_edit_distance})`
      : "N/A";
    host.innerHTML = `
      <div class="metric"><div class="k">Physics Score</div><div class="v">${rep.physics_score.toFixed(1)} / 100</div></div>
      <div class="metric"><div class="k">Verdict</div><div class="v"><span class="badge ${rep.passed ? "pass" : "fail"}">${rep.passed ? "PASS" : "FAIL"}</span></div></div>
      <div class="metric"><div class="k">Max Penetration</div><div class="v">${(rep.max_penetration * 1000).toFixed(2)} mm</div></div>
      <div class="metric"><div class="k">Max RNEA Res</div><div class="v">${rep.max_dynamics_residual.toFixed(2)} N</div></div>
      <div class="metric"><div class="k">Max Cone Violation</div><div class="v">${Math.max(rep.max_friction_violation, rep.max_tensile_violation).toFixed(2)} N</div></div>
      <div class="metric"><div class="k">Mode Accuracy</div><div class="v">${modeAccuracy}</div></div>
    `;
  }
  renderAuditFrame(0);
}

function buildAuditSidebar() {
  sidebar.innerHTML = `
    <div class="card">
      <h3>Scene 4 · World-Model Physics Auditor</h3>
      <p class="desc">Check dynamics, penetration and friction. Upload at least two push_cube frames with q, v and tau. Times are in seconds, spaced by dt (default 0.005). Mode accuracy requires reference labels from a built-in rollout.</p>
      <div class="control-row">
        <label><span>Hallucinated Penetration (mm)</span><span class="val" id="av-pen">${(state.auditParams.pen * 1000).toFixed(0)}</span></label>
        <input type="range" id="as-pen" min="0" max="30" step="2" value="${state.auditParams.pen * 1000}" />
      </div>
      <div class="control-row">
        <label><span>Unphysical Slip Jump (m/s)</span><span class="val" id="av-slip">${state.auditParams.slip.toFixed(1)}</span></label>
        <input type="range" id="as-slip" min="0" max="3.0" step="0.2" value="${state.auditParams.slip}" />
      </div>
      <div class="btn-row">
        <button class="btn primary" id="a-run">Run Audit</button>
        <button class="btn" id="a-clean">Clean Rollout</button>
        <button class="btn danger" id="a-bad">Hallucination</button>
      </div>
      <div class="btn-row" style="margin-top:8px">
        <label class="btn" style="cursor:pointer">Upload JSON <input type="file" id="a-upload" accept=".json" style="display:none" /></label>
        <button class="btn" id="a-sample">Download Sample JSON</button>
      </div>
    </div>
    <div class="card">
      <h3>Audit Report</h3>
      <div class="metric-grid" id="audit-summary"></div>
    </div>
    <div class="card">
      <h3>Telemetry (Red=Pen · Orange=RNEA · Blue=Cone)</h3>
      <canvas class="chart-canvas" id="audit-chart"></canvas>
    </div>
  `;
  const penIn = document.getElementById("as-pen");
  const slipIn = document.getElementById("as-slip");
  penIn.oninput = () => {
    state.auditParams.customJson = "";
    state.auditParams.pen = parseFloat(penIn.value) / 1000.0;
    document.getElementById("av-pen").textContent = penIn.value;
  };
  slipIn.oninput = () => {
    state.auditParams.customJson = "";
    state.auditParams.slip = parseFloat(slipIn.value);
    document.getElementById("av-slip").textContent = state.auditParams.slip.toFixed(1);
  };
  document.getElementById("a-run").onclick = runAuditSimulation;
  document.getElementById("a-clean").onclick = () => {
    state.auditParams = { pen: 0.0, slip: 0.0, customJson: "" };
    penIn.value = 0;
    slipIn.value = 0;
    document.getElementById("av-pen").textContent = "0";
    document.getElementById("av-slip").textContent = "0.0";
    runAuditSimulation();
  };
  document.getElementById("a-bad").onclick = () => {
    state.auditParams = { pen: 0.024, slip: 2.2, customJson: "" };
    penIn.value = 24;
    slipIn.value = 2.2;
    document.getElementById("av-pen").textContent = "24";
    document.getElementById("av-slip").textContent = "2.2";
    runAuditSimulation();
  };
  document.getElementById("a-upload").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = "";
    file.text().then((txt) => {
      if (!txt.trim()) {
        alert("Audit error: The uploaded trajectory is empty.");
        return;
      }
      state.auditParams.customJson = txt;
      runAuditSimulation();
    });
  };
  document.getElementById("a-sample").onclick = () => {
    const txt = MoonRBD.sample_rollout_json();
    const blob = new Blob([txt], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "moonrbd_sample_rollout.json";
    a.click();
    URL.revokeObjectURL(url);
  };
}

// --- Scene Switching & Playback ---
function switchScene(id) {
  state.sceneId = id;
  state.playing = false;
  state.simData = null;
  camera.near = 0.01;
  camera.far = 20;
  camera.updateProjectionMatrix();
  document.querySelector(".legend").classList.toggle("hidden", id === "import");
  document.querySelectorAll(".tab-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.scene === id);
    b.setAttribute("aria-pressed", b.dataset.scene === id);
    if (b.dataset.scene === id) b.scrollIntoView({ block: "nearest", inline: "nearest" });
  });
  if (id === "franka") {
    setCamera([1.15, -1.15, 0.9], [0.0, 0.0, 0.42]);
    buildFrankaSidebar();
    renderFranka();
  } else if (id === "push") {
    setCamera([0.82, -0.68, 0.42], [0.42, 0.0, 0.06]);
    buildPushSidebar();
    runPushSimulation();
  } else if (id === "peg") {
    setCamera([0.28, -0.32, 0.24], [0.0, 0.0, 0.09]);
    buildPegSidebar();
    runPegSimulation();
  } else if (id === "audit") {
    setCamera([0.85, -0.62, 0.36], [0.46, 0.0, 0.05]);
    buildAuditSidebar();
    runAuditSimulation();
  } else if (id === "import") {
    playbackBar.classList.add("hidden");
    clearGroup(dynamicGroup);
    clearGroup(overlayGroup);
    mountImporter({ sidebar, hud, camera, setCamera, dynamicGroup, overlayGroup, clearGroup, makeGeomMesh });
  }
  sidebar.scrollTop = 0;
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.onclick = () => {
    if (state.sceneId === btn.dataset.scene) return;
    location.hash = btn.dataset.scene;
  };
});

btnPlay.onclick = () => {
  state.playing = !state.playing;
  btnPlay.textContent = state.playing ? "Pause" : "Play";
};

scrubber.oninput = () => {
  state.playing = false;
  btnPlay.textContent = "Play";
  state.frameIdx = parseInt(scrubber.value, 10);
  if (state.sceneId === "push") renderPushFrame(state.frameIdx);
  else if (state.sceneId === "peg") renderPegFrame(state.frameIdx);
  else if (state.sceneId === "audit") renderAuditFrame(state.frameIdx);
};

function resize() {
  const w = container.clientWidth;
  const h = container.clientHeight;
  camera.aspect = w / Math.max(1, h);
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}
window.addEventListener("resize", resize);
resize();

function animate(now) {
  requestAnimationFrame(animate);
  controls.update();
  if (state.playing && state.sceneId !== "franka" && state.simData) {
    const total = state.sceneId === "audit" ? state.simData.visuals.length : state.simData.frames.length;
    if (total > 0 && now - state.lastTick > 45) {
      state.lastTick = now;
      state.frameIdx = (state.frameIdx + 1) % total;
      if (state.sceneId === "push") renderPushFrame(state.frameIdx);
      else if (state.sceneId === "peg") renderPegFrame(state.frameIdx);
      else if (state.sceneId === "audit") renderAuditFrame(state.frameIdx);
    }
  }
  renderer.render(scene, camera);
}

function openScene() {
  const id = location.hash.slice(1);
  switchScene(["push", "peg", "audit", "import"].includes(id) ? id : "franka");
}
window.addEventListener("hashchange", openScene);
openScene();
requestAnimationFrame(animate);
