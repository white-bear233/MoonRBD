# MoonRBD

[![CI (Native / JS / Wasm-GC + Pinocchio & MuJoCo Oracle)](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml)

**MoonRBD** 是纯 MoonBit（零 FFI、仅依赖 `moonbitlang/core`）编写的机器人多体动力学、解析可微计算、3D 库仑摩擦锥接触力学与具身世界模型物理审计引擎，原生支持 **Native、JavaScript 与 WebAssembly GC** 三端编译。

- **5 套内置工业与操作基准模型**：`planar_2link`（2-DOF URDF）、`ur5`（6-DOF URDF）、`franka_panda`（7-DOF 臂 + 2-DOF 平行夹爪 URDF）、`push_cube`（3-DOF 推臂 + 自由方块 MJCF）、`peg_in_hole`（6-DOF 轴孔插装 MJCF）。
- **双上游数值对拍全绿**：GitHub CI 自动与官方 **Pinocchio 4.1.0**（每模型 24 项算子，误差 `3.39e-15` ~ `7.16e-12`）及 **MuJoCo 4.1.0**（每模型 6 项算子，误差 `2.95e-16` ~ `5.27e-16`）持续差分对拍（共 84 项算子检查）。
- **零后端 3D 浏览器工作台**：纯 MoonBit 核心直接编译为 ESM 模块驱动 Three.js 3D 视图，内置 Franka 动力学探针、Push-Cube 3D 半透明摩擦锥、Peg-in-Hole 侧壁卡滞诊断与世界模型轨迹物理审计（支持上传自定义 JSON 轨迹）。

## 快速开始

实测工具链：`moonc v1.0.0-rc2`（零告警 `--deny-warn` 通过）。

```sh
# 1. 运行全部 42 项单元与集成测试（默认 wasm-gc，可切换 --target js 或 native）
moon test --deny-warn
moon test --target js --deny-warn

# 2. 运行完整 CLI 工具（inspect / dynamics / sim / audit / plan / bench）
moon run cmd/moonrbd
moon run cmd/moonrbd -- inspect --model franka_panda
moon run cmd/moonrbd -- dynamics --model ur5 --json
moon run cmd/moonrbd -- sim --model push_cube --solver admm --steps 80
moon run cmd/moonrbd -- audit --corrupt
moon run cmd/moonrbd -- plan
moon run cmd/moonrbd -- bench --iters 200

# 3. 启动零后端 3D 交互工作台（静态页面直接运行编译好的纯 MoonBit 内核）
python -m http.server 8080
# 浏览器打开 http://localhost:8080/demo/
```

如需从 MoonBit 源码重新构建浏览器计算内核 `demo/moonrbd_core.mjs`：

```sh
./demo/build_core.sh        # Linux / macOS
# 或 PowerShell: .\demo\build_core.ps1
```

## 系统架构

```mermaid
flowchart LR
    XML["URDF 1.0 / MJCF"] --> Parser["parser · 零依赖 XML + 模型编译器"]
    Parser --> Model["model · 6 类关节流形 / Frame / Geom"]
    Model --> Algo["algo · FK / RNEA / ABA / CRBA / Coriolis / CCRBA / J & dJ"]
    Algo --> Deriv["deriv · RNEA & ABA 解析偏导"]
    Model --> Contact["contact · 窄相碰撞 / Delassus / PGS & ADMM / Moreau-Jean"]
    Contact --> Audit["audit · 世界模型轨迹物理与接触模式审计"]
    Contact --> Planner["planner · 确定性接触感知 CEM 规划"]
    Algo & Contact & Audit --> Bridge["demo_bridge -> Three.js 3D 工作台"]
    Algo & Deriv & Contact & Audit & Planner --> CLI["cmd/moonrbd CLI"]
```

## 模块清单（12 个核心子包，10,538 行纯 MoonBit）

| 包 | 核心能力 |
|---|---|
| `math` | `Vec3`、`Mat3`（含循环 Jacobi 特征值）、`Quat`、`SO(3)/SE(3)` 李群指数/对数、6D Plücker `Motion`/`Force` 旋量、6×6 伴随变换、满足正定与主惯量三角不等式校验的 `Inertia`、稠密 Cholesky 与 Featherstone $O(nd^2)$ 树稀疏 `TreeCholesky` |
| `model` | 拓扑有序运动树、`Model`/`Data` 分离与预分配；6 类关节（`Fixed`/`Revolute`/`Prismatic`/`Planar`/`Spherical`/`FreeFlyer`）、流形 `integrate`/`difference`/`interpolate`、命名 `Frame`、`JointLimit`/`JointDynamics`、`GeometryObject`、`ContactMaterial`、`ActuatorSpec` 与 `append_model` |
| `parser` | 零依赖 XML 解析器（含行号与标签路径错误定位、CDATA/实体解码）；完整 URDF 1.0 编译器与 MJCF 编译器（`<compiler>`、`<option>`、嵌套 `<default>` 继承、多关节体、5 种姿态编码、`fullinertia`/复合几何惯量推导、`<site>`、`<actuator>`） |
| `algo` | 0/1/2 阶 `forward_kinematics`、`rnea`（含 `f_ext`、`compute_generalized_gravity`、`non_linear_effects`）、`aba`（含 `f_ext`）、`crba`、树稀疏 `compute_minverse`、Christoffel 科氏矩阵 `compute_coriolis_matrix`、`center_of_mass`、`ccrba`（质心动量矩阵 $A_g, h_g$）、`jacobian_center_of_mass`、机械能、`LOCAL/WORLD/LOCAL_WORLD_ALIGNED` 帧雅可比及 $\dot{J}$ |
| `deriv` | Carpentier & Mansard（RSS 2018）世界系 RNEA 解析导数（`dtau_dq`, `dtau_dv`, `dtau_da=M`）与隐函数定理 ABA 解析导数（`da_dq`, `da_dv`, `da_dtau=M^{-1}`） |
| `contact` | 精确 3D 库仑摩擦锥欧氏投影与单点解析解；`Plane/Sphere/Box/Capsule/Cylinder/Ellipsoid` 窄相碰撞与 bitmask 过滤；接触雅可比 $J_c$ 与 Delassus 算子 $G = J_c M^{-1} J_c^\top + R$；块 3×3 PGS（含 2D 信赖域精确切向投影）与预分解 Cholesky + De Saxcé ADMM 多点摩擦求解器；Moreau-Jean 确定性步进器与 `MakeContact / BreakContact / StickToSlip / SlipToStick` 事件流 |
| `audit` | 世界模型/策略预测轨迹离线物理审计：运动学积分一致性、几何穿模深度、牛顿-欧拉广义动力学残差、基于静态不确定接触补丁修正的 3D 摩擦锥/拉拔力违背、接触模式准确率与 Levenshtein 编辑距离、`0–100` 综合得分及 JSON/CSV 导出 |
| `planner` | 零外部依赖确定性 Cross-Entropy Method（CEM）滚动时域规划器，支持控制多子步与接触模式加权代价 |
| `fixtures` / `examples` | 5 套完整基准模型（`planar_2link`、`ur5`、`franka_panda`、`push_cube`、`peg_in_hole`）及最小示例 |
| `cmd/moonrbd` / `cmd/mvp_demo` / `cmd/oracle_dump` | 完整命令行工具、MVP 演示入口、以及 Pinocchio/MuJoCo 差分对拍数据导出器 |
| `demo_bridge` + `demo/` | 纯 MoonBit 编译的浏览器 ESM 内核与 4 场景 Three.js 3D 交互工作台 |

## 上游数值差分对拍结果（CI 自动验证）

详见 [docs/conformance.md](docs/conformance.md)（混合绝对/相对误差阈值 `< 1.0e-10`，84/84 算子全部 PASS）：

| 基准模型 | 对拍上游 | 覆盖算子数 | 最大误差项 | 最大误差 | 状态 |
|---|---|---:|---|---:|---|
| `planar_2link` (2-DOF URDF) | Pinocchio 4.1.0 | 24 | `aba_da_dv` | `3.394e-15` | PASS |
| `ur5` (6-DOF URDF) | Pinocchio 4.1.0 | 24 | `minv` | `7.163e-12` | PASS |
| `franka_panda` (9-DOF URDF) | Pinocchio 4.1.0 | 24 | `aba_da_dq` | `1.048e-13` | PASS |
| `push_cube` (10/9-DOF MJCF) | MuJoCo 4.1.0 | 6 | `rnea_tau` | `5.274e-16` | PASS |
| `peg_in_hole` (6-DOF MJCF) | MuJoCo 4.1.0 | 6 | `rnea_tau` | `2.953e-16` | PASS |

## 3D 交互工作台（4 大预设场景）

启动本地静态服务器打开 `/demo/` 即可零后端体验：

1. **Franka 7-DOF Dynamics Probe**：实时拖动 7 个手臂关节与平行夹爪，查看 3D 机械臂运动、质心球、TCP 坐标架、实时 RNEA 重力补偿力矩柱状图与 3×7 位置雅可比奇异值/可操作度。
2. **Push-Cube 3D Friction-Cone Lab**：交互调节摩擦系数 $\mu$ 与推力 $F_x$，在 3D 场景中实时观察方块四角半透明库仑摩擦锥（绿=Stick / 橙=Slip / 灰=Separate）、三维接触力矢量及可点击跳转的接触模式切换事件流。
3. **Peg-in-Hole Multi-Contact Diagnosis**：一键对比“居中平滑插装”与“侧壁高摩擦卡滞”，实时显示 4 壁槽体内胶囊轴的侧壁接触力、摩擦锥与插装深度诊断。
4. **World-Model Rollout Physics Auditor**：叠加对比真实物理轨迹与注入穿模/速度跳变的“世界模型幻觉轨迹”，实时绘制穿模深度、RNEA 动力学残差与摩擦锥违背曲线，并支持本地 JSON 轨迹上传与样例下载。

## 文档与许可

- [完整架构设计 (docs/DESIGN.md)](docs/DESIGN.md)
- [Pinocchio + MuJoCo 兼容性报告 (docs/conformance.md)](docs/conformance.md)
- [12 月验收核对清单 (docs/ACCEPTANCE.md)](docs/ACCEPTANCE.md)
- [公开申报书 (docs/PROPOSAL.md)](docs/PROPOSAL.md)
- [参考资料与许可声明 (THIRD_PARTY_NOTICES.md)](THIRD_PARTY_NOTICES.md) · [Apache-2.0](LICENSE)
