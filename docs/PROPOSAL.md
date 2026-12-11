# MoonRBD 项目申报书（2026 年 12 月公开版）

**项目方向**　机器人基础软件、科学计算和物理仿真。拟参加第二赛季度评选。项目采用 Apache-2.0 许可证，以 AI 辅助开发，核心算法以纯 MoonBit 实现。[项目仓库](https://github.com/white-bear233/MoonRBD)

## 目标与应用场景

机器人控制器需要回答两个相反方向的问题。给定目标加速度，电机应该施加多大力矩？施加这组力矩后，机器人实际会产生怎样的加速度？MoonRBD 将这两项计算和质量矩阵放在同一个模型上，使控制器能直接检查计算结果。自由刚体另用七个配置分量表示六维速度，支持浮动基机器人。

计划中的浏览器工作台用于机械臂运动与摩擦教学，解析导数用于控制和轨迹优化，接触模式序列与力学残差用于世界模型轨迹审计。当前可运行的入口是命令行演示。

## 当前基础与复现

`v0.0.1-mvp` 已交付两连杆 URDF 与自由方块 MJCF、0/1/2 阶正向运动学、RNEA、CRBA、ABA，以及带精确锥投影与 KKT 诊断的单点接触求解器。运行 `moon test` 和 `moon run cmd/mvp_demo` 可复核以下结果。

| Wasm-GC 固定种子工况 | ABA/RNEA 往返误差 | 质量矩阵分解误差 |
| --- | ---: | ---: |
| 两连杆臂 | 4.44 × 10⁻¹⁶ | 4.44 × 10⁻¹⁶ |
| 自由方块 | 5.55 × 10⁻¹⁶ | 8.88 × 10⁻¹⁶ |

两组质量矩阵均通过 Cholesky 分解。分离、粘着和滑动三个样例的 KKT 残差均为 0。测试另覆盖闭式两连杆质量矩阵与力矩、自由落体、浮动基分支树，以及缺失父节点和非法惯量的错误定位。[演示实录](../README.md) · [三端 CI 记录](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml)

## 分阶段提交记录

| 次序 | 内容 | 可复核记录 |
| --- | --- | --- |
| 1 | 许可证沿用、模块清单、设计与三端 CI | [9754d47](https://github.com/white-bear233/MoonRBD/commit/9754d47) |
| 2 | 空间代数、群运算、惯量与 Cholesky | [8fbf3ef](https://github.com/white-bear233/MoonRBD/commit/8fbf3ef) |
| 3 | 关节流形、模型与解析器 | [66bf809](https://github.com/white-bear233/MoonRBD/commit/66bf809) |
| 4 | 递归动力学与闭式解测试 | [9e8cd24](https://github.com/white-bear233/MoonRBD/commit/9e8cd24) |
| 5 | 单点摩擦、演示、实录与公开申报书 | [申报书提交记录](https://github.com/white-bear233/MoonRBD/commits/main/docs/PROPOSAL.md) |

## 后续验收计划

12 月将逐步交付完整关节族、解析导数、上游 Pinocchio/MuJoCo 差分验证、多点摩擦互补求解、审计 CLI 和 Three.js/Wasm 工作台。1 月计划覆盖接触冲量梯度、闭链场景和性能基准。数值对拍、Mooncakes 安装验证与工作台按各自里程碑验收。[完整技术方案与 M1–M6 里程碑](DESIGN.md)
