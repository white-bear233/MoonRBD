# MoonRBD 上游数值差分兼容性报告

[GitHub Actions 实测](https://github.com/white-bear233/MoonRBD/actions/runs/52080964886/job/161037352139)覆盖 5 个模型、80 组状态、**1,344 项对照**。逐元素计算混合误差 `|a - b| / max(1, |b|)`，其中 `b` 是参考库的结果。每项的最大值均须小于 `1e-10`。

## 分模型结果

| 模型 | 格式 | nq / nv | 对照库 | 状态 × 算子 | 最大误差项 | 轮次 | 最大混合误差 |
| --- | --- | ---: | --- | ---: | --- | ---: | ---: |
| `planar_2link` | URDF | 2 / 2 | Pinocchio 4.1.0 | 16 × 24 | `minv` | 09 | `3.938e-15` |
| `ur5` | URDF | 6 / 6 | Pinocchio 4.1.0 | 16 × 24 | `minv` | 09 | `4.399e-11` |
| `franka_panda` | URDF | 9 / 9 | Pinocchio 4.1.0 | 16 × 24 | `aba_da_dq` | 15 | `5.946e-13` |
| `push_cube` | MJCF | 10 / 9 | MuJoCo 4.1.0 | 16 × 6 | `rnea_tau` | 14 | `6.661e-16` |
| `peg_in_hole` | MJCF | 6 / 6 | MuJoCo 4.1.0 | 16 × 6 | `rnea_tau` | 02 | `8.327e-16` |

[状态生成器](../cmd/oracle_dump/main.mbt)按表中顺序使用初始种子 11、23、37、53、71。第 `i` 轮将初始种子加上 `47 × i`，依次生成切空间位移、速度和加速度。通过 `integrate` 从中性位姿生成配置，保留四元数归一化。去掉 `--sweep` 可复现[第 00 轮的 84 项基线](https://github.com/white-bear233/MoonRBD/actions/runs/52078372180)。

## 覆盖算子清单

### Pinocchio 4.1.0（每套 URDF 模型 24 项算子）
1. 运动学与帧位姿：`frame_pos` (`forwardKinematics` + `updateFramePlacements`)
2. 逆动力学与非保守项：`rnea_tau`, `gravity_vec` (`computeGeneralizedGravity`), `nle` (`nonLinearEffects`)
3. 正向动力学与惯性矩阵：`aba_qdd` (`aba`), `mass_matrix` (`crba`), `minv` (`computeMinverse`), `coriolis` (`computeCoriolisMatrix`)
4. 质心、质心动量与机械能：`com` (`centerOfMass`), `jcom` (`jacobianCenterOfMass`), `ag` (`ccrba`), `hg` (`data.hg`), `ke` (`computeKineticEnergy`), `pe` (`computePotentialEnergy`)
5. 帧雅可比与时间导数：`j_local`, `j_world`, `j_lwa` (`getFrameJacobian`), `dj_local`, `dj_lwa` (`getFrameJacobianTimeVariation`)
6. 解析动力学导数：`rnea_dtau_dq`, `rnea_dtau_dv` (`computeRNEADerivatives`), `aba_da_dq`, `aba_da_dv`, `aba_da_dtau` (`computeABADerivatives`)

### MuJoCo 4.1.0（每套 MJCF 模型 6 项核心算子）
- `total_mass`（可动刚体总质量，不含世界固定体）
- `com`（世界系质心）
- `frame_pos`（`<site>` 世界位置）
- `mass_matrix`（考虑自由关节线速度坐标系变换 $M_{\text{rbd}} = T^\top M_{\text{mj}} T$）
- `rnea_tau`（禁用接触约束与被动阻尼后的纯刚体 `mj_inverse` 广义力矩）
- `ke`（总动能 $\frac{1}{2} v^\top M v$）

## 本地复现命令

```sh
# 在 Linux 的 Python 3.11 虚拟环境中，从仓库根目录执行
moon update
python3 -m pip install pin==4.1.0 mujoco==4.1.0 numpy
python3 -B -m unittest oracle.test_verify_oracle
python3 oracle/verify_oracle.py --target wasm-gc --require-pinocchio --require-mujoco --tol 1e-10 --sweep --write-report _build/conformance.md
```

生成的 `_build/conformance.md` 逐项列出误差。脚本会检查模型及算子是否齐全，并拒绝同轮重复模型、跨轮重复状态、维度不符或非有限误差。只有 MuJoCo 的环境可去掉 `--require-pinocchio`，此时仅检查两套 MJCF 模型的 192 项结果。MuJoCo 对照关闭了接触约束。碰撞距离、摩擦、插装与推块的回归测试见 [contact](../contact/)。
