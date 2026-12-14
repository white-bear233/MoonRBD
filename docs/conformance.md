# MoonRBD 上游数值差分兼容性报告

自动对拍阈值：`< 1.0e-10`（双精度混合绝对/相对最大误差 `|a - b| / max(1, |b|)`）。  
所有指标均由 GitHub Actions [`oracle` 工作流](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml) 在每次提交上自动运行 `python3 oracle/verify_oracle.py --target wasm-gc --require-pinocchio --require-mujoco --tol 1e-10` 复现。

## 汇总表（实测 CI Run `#49324113428`，84/84 算子全部 PASS）

| 基准模型 | 格式 | 自由度 ($n_q / n_v$) | 对拍上游版本 | 覆盖算子数 | 最大误差项 | 最大误差 | 状态 |
|---|---|---:|---|---:|---|---:|---|
| `planar_2link` | URDF 1.0 | 2 / 2 | Pinocchio 4.1.0 | 24 | `aba_da_dv` | `3.394e-15` | PASS |
| `ur5` | URDF 1.0 | 6 / 6 | Pinocchio 4.1.0 | 24 | `minv` | `7.163e-12` | PASS |
| `franka_panda` | URDF 1.0 | 9 / 9 | Pinocchio 4.1.0 | 24 | `aba_da_dq` | `1.048e-13` | PASS |
| `push_cube` | MJCF | 10 / 9 | MuJoCo 4.1.0 | 6 | `rnea_tau` | `5.274e-16` | PASS |
| `peg_in_hole` | MJCF | 6 / 6 | MuJoCo 4.1.0 | 6 | `rnea_tau` | `2.953e-16` | PASS |

## 覆盖算子清单

### Pinocchio 4.1.0（每套 URDF 模型 24 项算子）
1. 运动学与帧位姿：`frame_pos` (`forwardKinematics` + `updateFramePlacements`)
2. 逆动力学与非保守项：`rnea_tau`, `gravity_vec` (`computeGeneralizedGravity`), `nle` (`nonLinearEffects`)
3. 正向动力学与惯性矩阵：`aba_qdd` (`aba`), `mass_matrix` (`crba`), `minv` (`computeMinverse`), `coriolis` (`computeCoriolisMatrix`)
4. 质心、质心动量与机械能：`com` (`centerOfMass`), `jcom` (`jacobianCenterOfMass`), `ag` (`ccrba`), `hg` (`data.hg`), `ke` (`computeKineticEnergy`), `pe` (`computePotentialEnergy`)
5. 帧雅可比与时间导数：`j_local`, `j_world`, `j_lwa` (`getFrameJacobian`), `dj_local`, `dj_lwa` (`getFrameJacobianTimeVariation`)
6. 解析动力学导数：`rnea_dtau_dq`, `rnea_dtau_dv` (`computeRNEADerivatives`), `aba_da_dq`, `aba_da_dv`, `aba_da_dtau` (`computeABADerivatives`)

### MuJoCo 4.1.0（每套 MJCF 模型 6 项核心算子）
- `total_mass`（可动刚体总质量，严格一致 `0.000e+00`）
- `com`（世界系质心，`<= 1.388e-17`）
- `frame_pos`（`<site>` 世界位姿，`<= 2.776e-17`）
- `mass_matrix`（考虑自由关节线速度坐标系变换 $M_{\text{rbd}} = T^\top M_{\text{mj}} T$，`<= 1.110e-16`）
- `rnea_tau`（禁用接触约束与被动阻尼后的纯刚体 `mj_inverse` 广义力矩，`<= 5.274e-16`）
- `ke`（总动能 $\frac{1}{2} v^\top M v$，`<= 2.776e-17`）

## 本地复现命令

```sh
# 仅对拍 MuJoCo（Windows/macOS/Linux 均有预编译 wheel）
python oracle/verify_oracle.py --target wasm-gc --require-mujoco --tol 1e-10

# 完整 Pinocchio + MuJoCo 双上游对拍（Linux CI 标准命令）
python3 oracle/verify_oracle.py --target wasm-gc --require-pinocchio --require-mujoco --tol 1e-10 --write-report docs/conformance.md
```
