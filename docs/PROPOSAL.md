# MoonRBD 项目申报书（2026 年 12 月公开版 · v0.2.0）

**项目方向**　机器人基础软件、科学计算与物理仿真核心库。拟参加第二赛季度与上半年度评选。项目采用 Apache-2.0 许可证，原创纯 MoonBit 零 FFI 实现，不依赖外部运行时库。[GitHub 仓库](https://github.com/white-bear233/MoonRBD) · [三端与上游对拍 CI](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml)

## 目标与应用场景

MoonRBD 为机器人控制、可微物理仿真、浏览器端教学演示与具身智能世界模型轨迹审计提供纯 MoonBit 广义坐标多体动力学、解析导数与 3D 库仑摩擦锥接触引擎，原生支持 **Native、JavaScript 与 WebAssembly GC** 三端编译：

1. **浏览器端 3D 机械臂与接触力学工作台**：通过 `demo/` 静态网页直接加载纯 MoonBit 编译出的计算内核与 Three.js 3D 渲染外壳，在本机交互调试 Franka 9-DOF 动力学与雅可比、Push-Cube 3D 库仑摩擦锥、Peg-in-Hole 侧壁卡滞与世界模型轨迹物理审计。
2. **高频确定性控制与轨迹优化内核**：提供 $O(n)$ RNEA/ABA、CRBA、$O(nd^2)$ 树稀疏 Cholesky 与 `computeMinverse`、Christoffel 科氏矩阵 $C(q,v)$、质心动量矩阵（CCRBA）、三参考系帧雅可比与 $\dot{J}$、以及 RNEA/ABA 解析偏导。
3. **接触密集型操作仿真与世界模型物理审计**：通过窄相碰撞、Delassus 算子、多点 PGS/ADMM 3D 摩擦锥求解器与 Moreau-Jean 步进器输出可解释的 `Separate / Stick / Slip` 接触模式事件流，并离线审计预测轨迹的牛顿-欧拉残差、穿模深度、摩擦锥违背与接触模式编辑距离。

## 实测交付与上游对拍验证（v0.2.0）

v0.2.0 通过 `moonc 1.0.0-rc3` 在 Native、JS 与 Wasm-GC 上分别执行 `moon check`、`moon build` 和 `moon test`，三步均启用 `--deny-warn`。每个后端运行 **45 项 MoonBit 测试**，另有打包后的独立调用示例和浏览器模块检查。详见 [CI 记录](https://github.com/white-bear233/MoonRBD/actions/runs/52077220666)。

在 GitHub Actions `oracle` 任务中，5 套内置基准模型与官方 **Pinocchio 4.1.0** 及 **MuJoCo 4.1.0** 完成了 **84 项核心算子自动数值对拍**（完整清单见 [兼容性报告](conformance.md)）：

| 基准模型 | 格式 | 自由度 ($n_q / n_v$) | 对拍上游 | 覆盖算子数 | 最大误差 | 状态 |
|---|---|---:|---|---:|---:|---|
| `planar_2link` | URDF 1.0 | 2 / 2 | Pinocchio 4.1.0 | 24 | `3.394e-15` | PASS |
| `ur5` | URDF 1.0 | 6 / 6 | Pinocchio 4.1.0 | 24 | `7.163e-12` | PASS |
| `franka_panda` | URDF 1.0 | 9 / 9 | Pinocchio 4.1.0 | 24 | `1.048e-13` | PASS |
| `push_cube` | MJCF | 10 / 9 | MuJoCo 4.1.0 | 6 | `5.274e-16` | PASS |
| `peg_in_hole` | MJCF | 6 / 6 | MuJoCo 4.1.0 | 6 | `2.953e-16` | PASS |

## 验收核对与路线图

9 项验收要求与复核进度见 [ACCEPTANCE.md](ACCEPTANCE.md)，完整架构设计与算法约定见 [DESIGN.md](DESIGN.md)，参考资料与许可声明见 [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md)。

- **2026 年 12 月（已完成 v0.2.0）**：完整 6 类关节与流形、URDF 与 MJCF 解析器、全套 Featherstone 动力学与解析导数、Pinocchio 4.1.0 / MuJoCo 4.1.0 双上游 CI 对拍、3D 多点 PGS/ADMM 摩擦锥与 Moreau-Jean 步进器、世界模型物理审计与 CEM 规划、完整 CLI 及 Three.js 3D 交互工作台。
- **2027 年 1 月（冲刺 Q2 / 半年度 v0.3–0.4）**：接触冲量隐式可微梯度、闭链抓持约束求解器、以及三端性能剖析与基准优化。
