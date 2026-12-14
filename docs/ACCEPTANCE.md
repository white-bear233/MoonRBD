# MoonRBD v0.2.0 验收核对清单（2026 年 12 月月赛）

以下 9 项验收标准均可通过仓库内命令、公开 CI 与静态网页直接复核：

| # | 验收项 | 验证命令 / 入口 | 实测结果 | 状态 |
|---|---|---|---|---|
| 1 | **三端零告警编译与格式化** | `moon fmt --check` + `moon check --target native/js/wasm-gc --deny-warn` | Native / JS / Wasm-GC 三端 0 警告、0 错误 | PASS |
| 2 | **全套单元测试三端通过** | `moon test --target native/js/wasm-gc --deny-warn` | 42/42 测试在三端全部通过 | PASS |
| 3 | **六类关节与 URDF/MJCF 完整编译** | `fixtures/fixtures_test.mbt`、`parser/parser_test.mbt` | 覆盖 `Fixed/Revolute/Prismatic/Planar/Spherical/FreeFlyer`、URDF 1.0 与 MJCF 完整编译器，含 5 套基准模型 | PASS |
| 4 | **Pinocchio 4.1.0 + MuJoCo 4.1.0 数值对拍** | `python3 oracle/verify_oracle.py --require-pinocchio --require-mujoco --tol 1e-10` | 5 套基准模型 × 84 项算子全部 PASS，最大误差 `2.95e-16` ~ `7.16e-12` | PASS |
| 5 | **RNEA / ABA 解析导数验证** | `deriv/rnea_deriv_test.mbt`、`deriv/aba_deriv_test.mbt` + Pinocchio CI | 解析偏导与中心有限差分及 Pinocchio 4.1.0 误差 `< 1.05e-13` | PASS |
| 6 | **3D 多点摩擦锥 PGS/ADMM 与操作仿真** | `contact/multi_solver_test.mbt`、`contact/manipulation_test.mbt` | PGS 与 ADMM 在 4 角 Push-Cube 与 Peg-in-Hole 上一致性 `< 1e-5`、KKT `< 1e-6`；完整捕获 `MakeContact / StickToSlip / SlipToStick / BreakContact` | PASS |
| 7 | **世界模型物理审计与 CEM 接触规划** | `audit/auditor_test.mbt`、`planner/cem_test.mbt`、`moon run cmd/moonrbd -- audit/plan` | 清洁轨迹 `99.99/100 PASS`，注入穿模/摩擦违背轨迹精准检出 `FAIL`；CEM 将 Push-Cube 目标误差降至 `7.0 mm` | PASS |
| 8 | **完整 CLI 工具与基准测试** | `moon run cmd/moonrbd -- inspect/dynamics/sim/audit/plan/bench` | 支持 JSON/表格输出与 Franka Panda 9-DOF 实时耗时测试 | PASS |
| 9 | **Three.js + 纯 MoonBit 3D 交互工作台** | `python -m http.server 8080` 后打开 `http://localhost:8080/demo/` | 零后端运行编译产物 `demo/moonrbd_core.mjs`，完整交互呈现 4 大预设场景（含 3D 半透明摩擦锥与自定义 JSON 上传审计） | PASS |

## 已知边界与下阶段（2027 年 1 月）规划

- **当前边界**：`Mesh` 碰撞目前以包围盒近似（主聚焦分析几何原语 `Plane / Sphere / Box / Capsule / Cylinder / Ellipsoid`）；Windows 本机 Native 后端依赖 MSVC 工具链，Linux CI 负责完整 Native 实机回归；`demo/moonrbd_core.mjs` 通过 MoonBit JS ESM 后端直出浏览器，Three.js 仅负责 3D 可视化外壳。
- **1 月演进（冲刺 Q2 / 半年度）**：接触冲量对状态与摩擦参数的隐式微分梯度、闭链双臂/四连杆约束求解器、以及 Native/Wasm-GC SIMD 性能优化与基准报告。
