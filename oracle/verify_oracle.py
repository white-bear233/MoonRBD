#!/usr/bin/env python3
"""Differential numerical oracle comparing MoonRBD against official Pinocchio & MuJoCo."""
import argparse
import json
import math
import os
import subprocess
import sys
import tempfile
import numpy as np

try:
    import mujoco
    HAS_MUJOCO = True
except ImportError:
    HAS_MUJOCO = False

try:
    import pinocchio as pin
    HAS_PINOCCHIO = True
except ImportError:
    HAS_PINOCCHIO = False


# Keep this coverage contract independent of the dump and the computed errors.
MODELS = {
    "urdf": {"planar_2link", "ur5", "franka_panda"},
    "mjcf": {"push_cube", "peg_in_hole"},
}
OPERATORS = {
    "urdf": {
        "frame_pos", "rnea_tau", "gravity_vec", "nle", "aba_qdd", "mass_matrix",
        "minv", "coriolis", "com", "jcom", "ag", "hg", "ke", "pe", "j_local",
        "j_world", "j_lwa", "dj_local", "dj_lwa", "rnea_dtau_dq", "rnea_dtau_dv",
        "aba_da_dq", "aba_da_dv", "aba_da_dtau",
    },
    "mjcf": {"total_mass", "com", "frame_pos", "mass_matrix", "rnea_tau", "ke"},
}


def check_coverage(cases, formats):
    """Require exactly one dump per model for every active oracle."""
    expected = {(fmt, name) for fmt in formats for name in MODELS[fmt]}
    seen = set()
    for case in cases:
        fmt, name = case["format"], case["name"]
        if fmt not in MODELS or name not in MODELS[fmt]:
            raise ValueError(f"Unexpected oracle model: {fmt}/{name}")
        if (fmt, name) in seen:
            raise ValueError(f"Duplicate oracle model: {fmt}/{name}")
        seen.add((fmt, name))
    missing = expected - seen
    if missing:
        raise ValueError(f"Missing oracle models: {sorted(missing)}")


def check_errors(fmt, errs):
    missing = OPERATORS[fmt] - errs.keys()
    extra = errs.keys() - OPERATORS[fmt]
    if missing or extra:
        raise ValueError(f"Operator mismatch: missing={sorted(missing)}, extra={sorted(extra)}")
    for key, value in errs.items():
        if not math.isfinite(value) or value < 0:
            raise ValueError(f"Invalid error for {key}: {value}")


def max_err(a, b):
    """Maximum elementwise |a - b| / max(1, |b|), with b the reference."""
    aa = np.asarray(a, dtype=float)
    bb = np.asarray(b, dtype=float)
    if aa.shape != bb.shape:
        raise ValueError(f"Shape mismatch: {aa.shape} vs {bb.shape}")
    return float(np.max(np.abs(aa - bb) / np.maximum(1.0, np.abs(bb))))


def quat_xyzw_to_rot(q):
    x, y, z, w = q
    return np.array([
        [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
        [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
        [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)],
    ], dtype=float)


def verify_mujoco_case(case):
    """Compare MJCF case against official MuJoCo (with damping/armature zeroed for pure RBD parity)."""
    mj_model = mujoco.MjModel.from_xml_string(case["xml"])
    mj_model.dof_damping[:] = 0.0
    mj_model.dof_armature[:] = 0.0
    mj_model.dof_frictionloss[:] = 0.0
    mj_model.opt.disableflags |= int(mujoco.mjtDisableBit.mjDSBL_CONSTRAINT)
    mj_data = mujoco.MjData(mj_model)

    q_rbd = np.asarray(case["q"], dtype=float)
    v_rbd = np.asarray(case["v"], dtype=float)
    a_rbd = np.asarray(case["a"], dtype=float)
    tau_rbd = np.asarray(case["rnea_tau"], dtype=float)

    # Map MoonRBD generalized coordinates/velocities/accelerations/forces into MuJoCo conventions.
    # For a freejoint:
    # - MoonRBD q = body_placement * delta => world pos = p0 + R0 * dp, world quat = q0 * dq (xyzw).
    #   MuJoCo qpos stores world pos and wxyz quaternion directly!
    # - MoonRBD v_free = [v_body_lin, w_body_ang]; MuJoCo qvel = [v_world_lin, w_body_ang] where v_world = R * v_body.
    # - MoonRBD a_free = [dv_body/dt, dw_body/dt]; MuJoCo qacc_lin = R * (dv_body/dt + w_body x v_body).
    # - MoonRBD tau_free = [f_body, tau_body]; MuJoCo qfrc = [R * f_body, tau_body].
    qpos = np.zeros(mj_model.nq)
    qvel = np.zeros(mj_model.nv)
    qacc = np.zeros(mj_model.nv)
    qfrc_expected = np.zeros(mj_model.nv)
    transform_M = np.eye(mj_model.nv)  # v_mj = T * v_rbd

    jnt_free = int(mujoco.mjtJoint.mjJNT_FREE)
    jnt_hinge = int(mujoco.mjtJoint.mjJNT_HINGE)
    jnt_slide = int(mujoco.mjtJoint.mjJNT_SLIDE)
    jnt_ball = int(mujoco.mjtJoint.mjJNT_BALL)

    iq = 0
    iv = 0
    for jid in range(mj_model.njnt):
        jtype = int(mj_model.jnt_type[jid])
        qadr = int(mj_model.jnt_qposadr[jid])
        vadr = int(mj_model.jnt_dofadr[jid])
        if jtype == jnt_free:
            # Initial body pose in MJCF (pos, quat wxyz)
            bid = int(mj_model.jnt_bodyid[jid])
            p0 = mj_model.body_pos[bid].copy()
            q0_wxyz = mj_model.body_quat[bid].copy()
            # MoonRBD stores delta relative to initial body placement
            dp = q_rbd[iq:iq + 3]
            dq_xyzw = q_rbd[iq + 3:iq + 7]
            # Compose q0 * dq
            R0 = quat_xyzw_to_rot([q0_wxyz[1], q0_wxyz[2], q0_wxyz[3], q0_wxyz[0]])
            p_world = p0 + R0 @ dp
            # Quat multiply (wxyz)
            w1, x1, y1, z1 = q0_wxyz
            x2, y2, z2, w2 = dq_xyzw
            qw = w1 * w2 - x1 * x2 - y1 * y2 - z1 * z2
            qx = w1 * x2 + x1 * w2 + y1 * z2 - z1 * y2
            qy = w1 * y2 - x1 * z2 + y1 * w2 + z1 * x2
            qz = w1 * z2 + x1 * y2 - y1 * x2 + z1 * w2
            qpos[qadr:qadr + 3] = p_world
            qpos[qadr + 3:qadr + 7] = [qw, qx, qy, qz]
            R = quat_xyzw_to_rot([qx, qy, qz, qw])
            v_body = v_rbd[iv:iv + 3]
            w_body = v_rbd[iv + 3:iv + 6]
            a_body = a_rbd[iv:iv + 3]
            alpha_body = a_rbd[iv + 3:iv + 6]
            qvel[vadr:vadr + 3] = R @ v_body
            qvel[vadr + 3:vadr + 6] = w_body
            qacc[vadr:vadr + 3] = R @ (a_body + np.cross(w_body, v_body))
            qacc[vadr + 3:vadr + 6] = alpha_body
            qfrc_expected[vadr:vadr + 3] = R @ tau_rbd[iv:iv + 3]
            qfrc_expected[vadr + 3:vadr + 6] = tau_rbd[iv + 3:iv + 6]
            transform_M[vadr:vadr + 3, iv:iv + 3] = R
            iq += 7
            iv += 6
        elif jtype in (jnt_hinge, jnt_slide):
            qpos[qadr] = q_rbd[iq]
            qvel[vadr] = v_rbd[iv]
            qacc[vadr] = a_rbd[iv]
            qfrc_expected[vadr] = tau_rbd[iv]
            iq += 1
            iv += 1
        elif jtype == jnt_ball:
            x, y, z, w = q_rbd[iq:iq + 4]
            qpos[qadr:qadr + 4] = [w, x, y, z]
            qvel[vadr:vadr + 3] = v_rbd[iv:iv + 3]
            qacc[vadr:vadr + 3] = a_rbd[iv:iv + 3]
            qfrc_expected[vadr:vadr + 3] = tau_rbd[iv:iv + 3]
            iq += 4
            iv += 3
        else:
            raise ValueError(f"Unsupported MuJoCo joint type {jtype}")

    if iq != len(q_rbd) or iv != len(v_rbd):
        raise RuntimeError(f"MuJoCo joint mapping mismatch: mapped iq={iq}/{len(q_rbd)}, iv={iv}/{len(v_rbd)}")

    mj_data.qpos[:] = qpos
    mj_data.qvel[:] = qvel
    mj_data.qacc[:] = qacc
    mujoco.mj_forward(mj_model, mj_data)
    # Run mj_inverse with exact qacc
    mj_data.qacc[:] = qacc
    mujoco.mj_inverse(mj_model, mj_data)

    # Full mass matrix M_mj; in MoonRBD coordinates M_rbd = T^T * M_mj * T
    M_mj = np.zeros((mj_model.nv, mj_model.nv))
    try:
        mujoco.mj_fullM(mj_model, mj_data, M_mj)
    except TypeError:
        mujoco.mj_fullM(mj_model, M_mj, mj_data.qM)
    M_expected_rbd = transform_M.T @ M_mj @ transform_M

    # Site world position
    sid = mujoco.mj_name2id(mj_model, mujoco.mjtObj.mjOBJ_SITE, case["frame_name"])
    if sid < 0:
        raise KeyError(f"Site {case['frame_name']} not found in MuJoCo model")
    site_pos = mj_data.site_xpos[sid]

    # Movable total mass & CoM (bodies with a movable ancestor DOF, matching Pinocchio/MoonRBD)
    movable = []
    for bid in range(1, mj_model.nbody):
        cur = bid
        has_dof = False
        while cur > 0:
            if mj_model.body_dofnum[cur] > 0:
                has_dof = True
                break
            cur = int(mj_model.body_parentid[cur])
        if has_dof:
            movable.append(bid)
    total_mass = float(np.sum(mj_model.body_mass[movable]))
    com = np.sum(mj_model.body_mass[movable, None] * mj_data.xipos[movable], axis=0) / total_mass

    # Kinetic energy: 0.5 * v^T M v
    ke_mj = float(0.5 * qvel @ M_mj @ qvel)

    errs = {
        "total_mass": max_err(case["total_mass"], total_mass),
        "com": max_err(case["com"], com),
        "frame_pos": max_err(case["frame_pos"], site_pos),
        "mass_matrix": max_err(case["mass"], M_expected_rbd),
        "rnea_tau": max_err(qfrc_expected, mj_data.qfrc_inverse),
        "ke": max_err(case["ke"], ke_mj),
    }
    return errs


def verify_pinocchio_case(case):
    """Compare URDF case against official Pinocchio."""
    with tempfile.NamedTemporaryFile("w", suffix=".urdf", delete=False, encoding="utf-8") as f:
        f.write(case["xml"])
        urdf_path = f.name
    try:
        model = pin.buildModelFromUrdf(urdf_path)
    finally:
        os.unlink(urdf_path)

    # Zero passive joint dynamics so both engines compare pure rigid-body equations.
    if hasattr(model, "damping"):
        model.damping[:] = 0.0
    if hasattr(model, "friction"):
        model.friction[:] = 0.0
    if hasattr(model, "armature"):
        model.armature[:] = 0.0

    data = model.createData()
    q = np.asarray(case["q"], dtype=float)
    v = np.asarray(case["v"], dtype=float)
    a = np.asarray(case["a"], dtype=float)

    pin.forwardKinematics(model, data, q, v, a)
    pin.updateFramePlacements(model, data)
    fid = model.getFrameId(case["frame_name"])
    if fid >= len(model.frames):
        raise KeyError(f"Frame {case['frame_name']} not found in Pinocchio model")
    fpose = data.oMf[fid]

    tau = pin.rnea(model, data, q, v, a).copy()
    gvec = pin.computeGeneralizedGravity(model, data, q).copy()
    nle = pin.nonLinearEffects(model, data, q, v).copy()
    qdd = pin.aba(model, data, q, v, tau).copy()
    M = pin.crba(model, data, q).copy()
    M = np.triu(M) + np.triu(M, 1).T
    Minv = pin.computeMinverse(model, data, q).copy()
    Minv = np.triu(Minv) + np.triu(Minv, 1).T
    C = pin.computeCoriolisMatrix(model, data, q, v).copy()
    com = pin.centerOfMass(model, data, q).copy()
    Jcom = pin.jacobianCenterOfMass(model, data, q).copy()
    Ag = pin.ccrba(model, data, q, v).copy()
    hg = np.concatenate([data.hg.linear, data.hg.angular])
    ke = float(pin.computeKineticEnergy(model, data, q, v))
    pe = float(pin.computePotentialEnergy(model, data, q))

    pin.forwardKinematics(model, data, q, v)
    pin.computeJointJacobians(model, data, q)
    pin.updateFramePlacements(model, data)
    J_local = pin.getFrameJacobian(model, data, fid, pin.ReferenceFrame.LOCAL).copy()
    J_world = pin.getFrameJacobian(model, data, fid, pin.ReferenceFrame.WORLD).copy()
    J_lwa = pin.getFrameJacobian(model, data, fid, pin.ReferenceFrame.LOCAL_WORLD_ALIGNED).copy()

    pin.forwardKinematics(model, data, q, v)
    pin.computeJointJacobians(model, data, q)
    pin.computeJointJacobiansTimeVariation(model, data, q, v)
    pin.updateFramePlacements(model, data)
    dJ_local = pin.getFrameJacobianTimeVariation(model, data, fid, pin.ReferenceFrame.LOCAL).copy()
    dJ_lwa = pin.getFrameJacobianTimeVariation(model, data, fid, pin.ReferenceFrame.LOCAL_WORLD_ALIGNED).copy()

    pin.rnea(model, data, q, v, a)
    pin.computeRNEADerivatives(model, data, q, v, a)
    dtau_dq = data.dtau_dq.copy()
    dtau_dv = data.dtau_dv.copy()
    pin.aba(model, data, q, v, tau)
    pin.computeABADerivatives(model, data, q, v, tau)
    da_dq = data.ddq_dq.copy()
    da_dv = data.ddq_dv.copy()
    da_dtau = np.triu(data.Minv) + np.triu(data.Minv, 1).T

    errs = {
        "frame_pos": max_err(case["frame_pos"], fpose.translation),
        "rnea_tau": max_err(case["rnea_tau"], tau),
        "gravity_vec": max_err(case["gravity_vec"], gvec),
        "nle": max_err(case["nle"], nle),
        "aba_qdd": max_err(case["aba_qdd"], qdd),
        "mass_matrix": max_err(case["mass"], M),
        "minv": max_err(case["minv"], Minv),
        "coriolis": max_err(case["coriolis"], C),
        "com": max_err(case["com"], com),
        "jcom": max_err(case["jcom"], Jcom),
        "ag": max_err(case["ag"], Ag),
        "hg": max_err(case["hg"], hg),
        "ke": max_err(case["ke"], ke),
        "pe": max_err(case["pe"], pe),
        "j_local": max_err(case["j_local"], J_local),
        "j_world": max_err(case["j_world"], J_world),
        "j_lwa": max_err(case["j_lwa"], J_lwa),
        "dj_local": max_err(case["dj_local"], dJ_local),
        "dj_lwa": max_err(case["dj_lwa"], dJ_lwa),
        "rnea_dtau_dq": max_err(case["rnea_dtau_dq"], dtau_dq),
        "rnea_dtau_dv": max_err(case["rnea_dtau_dv"], dtau_dv),
        "aba_da_dq": max_err(case["aba_da_dq"], da_dq),
        "aba_da_dv": max_err(case["aba_da_dv"], da_dv),
        "aba_da_dtau": max_err(case["aba_da_dtau"], da_dtau),
    }
    return errs


def read_samples(stdout, formats, count):
    """One complete set per line. Replaying the same state must fail CI."""
    batches = [json.loads(s) for line in stdout.splitlines()
               if (s := line.strip()).startswith("[") and s.endswith("]")]
    if len(batches) != count:
        raise ValueError(f"Expected {count} samples, got {len(batches)}")
    seen = set()
    for batch in batches:
        check_coverage(batch, formats)
        if count > 1:
            for case in batch:
                state = (case["name"], *(tuple(case[key]) for key in ("q", "v", "a")))
                if state in seen:
                    raise ValueError(f"Repeated state for {case['name']}")
                seen.add(state)
    return batches


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--target", default="wasm-gc")
    ap.add_argument("--tol", type=float, default=1e-10)
    ap.add_argument("--require-pinocchio", action="store_true")
    ap.add_argument("--require-mujoco", action="store_true")
    ap.add_argument("--write-report", default="")
    ap.add_argument("--sweep", action="store_true", help="Compare 16 seeded states per model")
    args = ap.parse_args()

    if not math.isfinite(args.tol) or args.tol <= 0:
        ap.error("--tol must be finite and positive")
    if args.require_pinocchio and not HAS_PINOCCHIO:
        print("ERROR: pinocchio is required but not installed", file=sys.stderr)
        sys.exit(1)
    if args.require_mujoco and not HAS_MUJOCO:
        print("ERROR: mujoco is required but not installed", file=sys.stderr)
        sys.exit(1)

    active = {"urdf": HAS_PINOCCHIO, "mjcf": HAS_MUJOCO}
    formats = {fmt for fmt, installed in active.items() if installed}
    if not formats:
        ap.error("Install at least one oracle (pin or mujoco) to run verification")

    proc = subprocess.run(
        ["moon", "run", "cmd/oracle_dump", "--target", args.target]
        + (["--", "--sweep"] if args.sweep else []),
        capture_output=True,
        text=True,
        check=True,
    )
    try:
        batches = read_samples(proc.stdout, formats, 16 if args.sweep else 1)
    except (KeyError, TypeError, ValueError) as exc:
        ap.error(f"Invalid oracle dump: {exc}")

    rows = []
    failed = False
    in_gha = os.environ.get("GITHUB_ACTIONS") == "true"
    for index, case in ((i, c) for i, batch in enumerate(batches) for c in batch):
        name = case["name"]
        if args.sweep:
            name += f" #{index:02d}"
        fmt = case["format"]
        try:
            if fmt == "urdf" and HAS_PINOCCHIO:
                errs = verify_pinocchio_case(case)
                oracle_name = f"Pinocchio {pin.__version__}"
            elif fmt == "mjcf" and HAS_MUJOCO:
                errs = verify_mujoco_case(case)
                oracle_name = f"MuJoCo {mujoco.__version__}"
            else:
                print(f"[SKIP] {name:14s} ({fmt}) - oracle package not installed in this environment")
                continue
            check_errors(fmt, errs)
        except Exception as exc:
            failed = True
            msg = f"{name} ({fmt}) raised {type(exc).__name__}: {exc}"
            print(f"[ERROR] {msg}", file=sys.stderr)
            if in_gha:
                print(f"::error title=Oracle exception ({name})::{msg}")
            continue
        worst_k = max(errs, key=errs.get)
        worst_v = errs[worst_k]
        ok = worst_v < args.tol
        if not ok:
            failed = True
        rows.append((name, oracle_name, len(errs), worst_k, worst_v, ok, errs))
        summary_line = f"[{'PASS' if ok else 'FAIL'}] {name:14s} vs {oracle_name:18s} | {len(errs):2d} ops | max err ({worst_k}) = {worst_v:.3e}"
        print(summary_line)
        if not ok:
            top = ", ".join(f"{ek}={ev:.2e}" for ek, ev in sorted(errs.items(), key=lambda x: -x[1])[:8])
            if in_gha:
                print(f"::error title=Oracle mismatch ({name} vs {oracle_name})::{top}")
            for ek, ev in sorted(errs.items(), key=lambda x: -x[1]):
                print(f"       {ek:16s} = {ev:.3e}")
        elif in_gha and not args.sweep:
            print(f"::notice title=Oracle pass ({name} vs {oracle_name})::{len(errs)} ops max_err({worst_k})={worst_v:.3e}")

    checked = sum(row[2] for row in rows)
    expected = len(batches) * sum(len(MODELS[fmt]) * len(OPERATORS[fmt]) for fmt in formats)
    print(f"[{'FAIL' if failed else 'PASS'}] Checked {checked}/{expected} oracle comparisons")
    summary_path = os.environ.get("GITHUB_STEP_SUMMARY", "")
    if args.write_report or summary_path:
        lines = [
            "# MoonRBD 上游数值差分兼容性报告",
            "",
            f"**{'FAIL' if failed else 'PASS'}**，已检查 {checked}/{expected} 项。",
            "",
            f"双精度混合绝对/相对误差须 `< {args.tol:g}`。以对照库的结果 `b` 为基准，"
            "逐元素计算 `|a - b| / max(1, |b|)`，每个算子取最大值。",
            "",
            "| 基准模型 | 对拍上游 | 覆盖算子数 | 最大误差项 | 最大混合误差 | 状态 |",
            "|---|---|---:|---|---:|---|",
        ]
        for name, oname, cnt, wk, wv, ok, _ in rows:
            lines.append(f"| `{name}` | {oname} | {cnt} | `{wk}` | `{wv:.3e}` | {'PASS' if ok else 'FAIL'} |")
        lines.append("")
        for name, oname, _, _, _, _, errs in rows:
            lines.append(f"## `{name}` vs {oname}")
            lines.append("")
            lines.append("| 算子 | 最大混合误差 |")
            lines.append("|---|---:|")
            for k, v in errs.items():
                lines.append(f"| `{k}` | `{v:.3e}` |")
            lines.append("")
        report_md = "\n".join(lines)
        if args.write_report:
            with open(args.write_report, "w", encoding="utf-8") as f:
                f.write(report_md)
        if summary_path:
            with open(summary_path, "a", encoding="utf-8") as f:
                f.write(report_md + "\n")

    if failed:
        sys.exit(1)


if __name__ == "__main__":
    main()
