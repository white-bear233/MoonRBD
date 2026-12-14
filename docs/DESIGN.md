# MoonRBD 项目设计方案

本文描述全量目标。当前初审 MVP 的实现范围、运行实录与接口契约见 [仓库首页](../README.md)。

> **目标赛季**：2026 年 12 月 MoonBit 月赛验收（12-31 截止） → 冲刺 **第二赛季度（11 月—次年 1 月，一等奖 12,000 元）** 与 **上半年度评选（8 月—次年 1 月，一等奖 24,000 元，可叠加）**  
> **项目名**：`MoonRBD`  
> **定位**：纯 MoonBit、零 FFI、跨三端（Native / Wasm-GC / JS）的**机器人多体动力学、解析可微计算与接触力学引擎**  
> **开源协议**：Apache-2.0

---

## 1. 选题定位与生态差异边界

### 1.1 为什么这个定位具备冲刺季度 / 半年度大奖的竞争力

参考刚公布的 8–10 月第一季度获奖名单（一等奖 `BioSeqs` 生物信息学库，二等奖 `floating` / `moonav1` 等硬核数值与系统库），评委最看重四个要素的叠加：

1. **垂直专业壁垒高**：把机器人与物理仿真领域最核心的底层数学引擎完整引入 MoonBit，不是“壳工程”或薄封装。
2. **生态空白且复用面广**：面向机器人控制、可微物理仿真、轨迹优化、浏览器端可视化与具身智能 / 世界模型研究，可作为整个 MoonBit 机器人生态的公共动力学底座。
3. **权威上游可做高精度数值对拍**：直接与国际工业标准 **[Pinocchio](https://github.com/stack-of-tasks/pinocchio)**（BSD-2-Clause）和 **[MuJoCo](https://github.com/google-deepmind/mujoco)**（Apache-2.0）在相同标准机械臂模型上做逐算子数值差分，误差可量化到 $10^{-10} \sim 10^{-12}$ 量级。
4. **科研深度 + 浏览器零安装交互展示**：结合你正在开展的**接触模式约束世界模型与机械臂操作**研究，上层自带「接触模式分类（`Separate / Stick / Slip`）+ 摩擦锥可视化 + 世界模型物理一致性审计」的 Wasm 实时工作台，既不牺牲底层库的通用性，又能在答辩时展示远超纯 CLI 库的视觉冲击力与科研说服力。

### 1.2 与 MoonBit 现有生态包的精准边界（截至 2026-12-11 查重）

| 已有项目 | 已覆盖能力 | MoonRBD 的独立价值与差异 |
|---|---|---|
| `gmlewis/urdf` / `gmlewis/cad` | URDF XML 建模、惯量几何计算、正向运动学 FK、CAD 导出 | 侧重 CAD/建模导出，**不包含**广义坐标多体动力学（RNEA/CRBA/ABA）、解析导数、MJCF 编译与多点接触力学求解 |
| `Milky2018/moon_rapier` | Rapier 移植，面向游戏的最大坐标刚体物理与碰撞 | 最大坐标约束在多连杆机械臂高刚度关节处易抖动，不提供广义质量矩阵 $M(q)$、科氏力矩阵 $C(q,v)$、空间雅可比与解析动力学偏导 |
| `moonbitstack/moonmcl` | 运动控制抽象与控制律（PID/LQR/iLQR/盒约束 MPC/S-curve） | 提供通用控制律框架，但需用户自行提供动力学模型 `Model`；MoonRBD 恰为其提供**高保真多体动力学模型内核**（互补而非重复） |
| `SupremeHuaji/MoonClmech` | 类似 SymPy Mechanics 的符号力学推导 | 符号推导面向教学/解析式化简；MoonRBD 是面向实时仿真与控制的高效**数值 $O(n)$ 多体引擎与接触求解器** |
| `toadium/embit` | URDF + DH 参数运动学 + PID/阻抗 + 外部引擎 FFI 胶水 | 依赖外部仿真通信与 FFI；MoonRBD **纯 MoonBit 零 FFI**，Native / JS / Wasm-GC 同源运行 |

---

## 2. 整体系统架构与模块拆分

架构遵循「**纯数值通用内核（与渲染/文件 IO 完全解耦） → 标准模型编译层 → 接触求解与仿真层 → 世界模型审计与多端入口**」的单向依赖分层：

```mermaid
flowchart TB
    subgraph IO["输入模型与轨迹层"]
        U["URDF / MJCF XML 模型"]
        T["机械臂控制指令 / 世界模型预测轨迹"]
    end

    subgraph CORE["纯 MoonBit 通用多体动力学内核 (零 FFI / 零 IO)"]
        M1["math: SO3 / SE3 / Plucker 6D 空间代数 / 树稀疏线性代数"]
        M2["model: 运动树 Model / 预分配缓存 Data / 完整关节族与流形操作"]
        M3["parser: URDF 1.0 + MJCF 全套编译器 + 诊断报告"]
        M4["algo: FK / 帧雅可比与 dJ_dt / RNEA / CRBA / ABA / Coriolis / Minv / 质心动量"]
        M5["deriv: RNEA 与 ABA 解析偏导 + 有限差分交叉验证"]
        M6["contact: 几何窄相检测 / Delassus 算子 / 3D 摩擦锥 PGS & ADMM / 接触模式分类 / Moreau-Jean 步进"]
    end

    subgraph APP["应用扩展与科研展示层 (独立子包)"]
        A1["audit: 世界模型轨迹物理残差 + 接触模式一致性审计器"]
        A2["planner: 基于多体前向 rollout 的轻量 CEM 规划示例"]
    end

    subgraph ENTRY["多端交付与验证入口"]
        E1["cmd: Native CLI (inspect / dynamics / sim / audit / bench)"]
        E2["demo: 浏览器 Wasm-GC 60fps 机械臂与摩擦锥交互工作台"]
        E3["oracle: CI 官方 Python Pinocchio + MuJoCo 差分对拍套件"]
    end

    U --> M3 --> M2
    M1 --> M2 --> M4 --> M5
    M4 --> M6
    M5 --> M6
    M6 --> A1
    M6 --> A2
    T --> A1
    M4 --> E1
    M6 --> E1
    A1 --> E1
    M6 --> E2
    A1 --> E2
    A2 --> E2
    M4 -. "CI 数值对拍" .-> E3
    M5 -. "CI 导数对拍" .-> E3
    M6 -. "CI 接触对拍" .-> E3
```

### 2.1 MoonBit 仓库与子包结构

采用清晰的模块化包布局（发布为单个主模块 `white-bear233/moonrbd`，CLI 与演示外置，保证核心库零冗余依赖）：

```text
MoonRBD/
├── moon.mod                       # 主模块声明 (Apache-2.0, moonc >= 1.0.0)
├── math/                          # Vec3, Mat3, Quat, SE3, Motion, Force, Inertia, DenseMat, TreeCholesky
├── model/                         # JointModel(6类关节), Body, Frame, Model, Data, 流形 integrate/difference
├── parser/                        # URDF 1.0 + MJCF 全套编译器, 严格结构与惯量正定/三角不等式校验
├── algo/                          # FK(0/1/2阶), Jacobian, dJ/dt, RNEA, CRBA, ABA, Coriolis, Minverse, Centroidal, Energy
├── deriv/                         # RNEA & ABA 解析偏导 (dtau/dq, dtau/dv, dtau/da, da/dq, da/dv, da/dtau)
├── contact/                       # 窄相几何碰撞, 接触流形, Delassus 算子, 3D 库仑摩擦锥 PGS/ADMM, 接触模式分类, 步进器
├── audit/                         # 世界模型物理残差与接触模式一致性审计 (独立应用子包)
├── planner/                       # 轻量 CEM 接触操作采样规划器 (独立应用子包)
├── cmd/                           # Native 命令行工具入口
├── demo/                          # Three.js + MoonBit Wasm-GC 浏览器 3D 交互工作台 (零安装在线体验)
├── oracle/                        # Python Pinocchio & MuJoCo 差分测试脚本与固定金值夹具 (仅开发/CI使用)
├── fixtures/                      # 标准测试模型 (2-link, UR5, Franka Panda, Push-Cube, Peg-in-Hole)
├── docs/                          # 数学约定文档、API 手册、上游兼容性报表、性能基准报告
└── .github/workflows/ci.yml       # Native / JS / Wasm-GC 三后端 + Python 上游差分 CI
```

---

## 3. 核心数学约定与算法规格（杜绝“关键语义遗漏”）

> [!IMPORTANT]
> 吸取 `MoonTimeline` 初审的教训：绝不做只支持单轴 revolute 的“玩具子集”，必须一开始就把机器人多体动力学的**配置流形、空间向量约定、完整核心算法族、解析导数与库仑摩擦锥接触**设计成自洽的完整闭环。

### 3.1 统一的空间代数约定（严格对齐 Pinocchio）

为避免 Featherstone 教材 `[angular; linear]` 与 Pinocchio `[linear; angular]` 混用导致的大面积符号错误，全库采用单一铁律：

- **6D 空间运动旋量（Motion）**：$\mathbf{v} = \begin{bmatrix} v \\ \omega \end{bmatrix} \in \mathbb{R}^6$（前 3 维线速度、后 3 维角速度）
- **6D 空间力旋量（Force）**：$\mathbf{f} = \begin{bmatrix} f \\ \tau \end{bmatrix} \in \mathbb{R}^6$（前 3 维力、后 3 维力矩），对偶内积功率 $P = \mathbf{f}^T \mathbf{v}$ 在刚体变换下严格不变
- **刚体变换 $\text{SE}(3)$**：${}^A M_B = (R, p)$，满足：
  - 运动变换：${}^A \mathbf{v} = \begin{bmatrix} R v + p \times (R \omega) \\ R \omega \end{bmatrix}$
  - 力变换：${}^A \mathbf{f} = \begin{bmatrix} R f \\ R \tau + p \times (R f) \end{bmatrix}$
  - 空间叉乘（Lie bracket）：$\mathbf{v}_1 \times \mathbf{v}_2 = \begin{bmatrix} \omega_1 \times v_2 + v_1 \times \omega_2 \\ \omega_1 \times \omega_2 \end{bmatrix}$，对偶叉乘 $\mathbf{v} \times^* \mathbf{f} = \begin{bmatrix} \omega \times f \\ v \times f + \omega \times \tau \end{bmatrix}$
- **空间惯量（Inertia）**：$(m, c, I_c)$，对称 3×3 惯量张量严格校验正定性与三角不等式（$I_{xx}+I_{yy} \ge I_{zz}$ 等），杜绝非法惯量输入在求解器中静默发散。

### 3.2 完整关节族与流形操作（$n_q \neq n_v$ 严格区分）

很多简易库把状态都当成欧氏向量 $\mathbb{R}^n$ 处理，导致**无法建模自由物体（如被机械臂推动/抓取的 Cube 或 Peg）**。本库严格区分广义位置维度 $n_q$ 与广义速度维度 $n_v$：

| 关节类型 | 用途示例 | $n_q$ | $n_v$ | 局部流形参数化 |
|---|---|---:|---:|---|
| `Revolute` (`Rx`/`Ry`/`Rz`/任意轴) | 机械臂旋转关节 | 1 | 1 | 标量角 $\theta$ |
| `Prismatic` (`Px`/`Py`/`Pz`/任意轴) | 平行夹爪指节、线性导轨 | 1 | 1 | 标量位移 $d$ |
| `Fixed` | 固定连接、末端传感器/TCP Frame | 0 | 0 | 常量 `SE3` |
| `Planar` | 桌面 2D 推块 / 平面移动底盘 | 4 | 3 | $(x, y, \cos\theta, \sin\theta) \in \mathbb{R}^2 \times S^1$ |
| `Spherical` | 球铰、万向节 | 4 | 3 | 单位四元数 $q \in \text{SU}(2)$ |
| `FreeFlyer` | 3D 浮动基机器人、桌面被抓持方块/插销 | 7 | 6 | $(p, \text{quat}) \in \mathbb{R}^3 \times \text{SU}(2)$ |

提供完整的流形原语：`neutral(model)`、`integrate(model, q, v_dt)`（指数映射 $\exp_{\text{SO}(3)}$ / $\exp_{\text{SE}(3)}$）、`difference(model, q1, q2)`（对数映射）、`interpolate(model, q1, q2, alpha)`、`normalize(model, q)`，以及复合模型拼接 `append_model`（一键把机械臂和被操作方块合并到同一棵多体运动树！）。

### 3.3 多体动力学与解析可微算法清单

围绕广义坐标多体动力学方程：

$$M(q)\ddot{q} + C(q, \dot{q})\dot{q} + g(q) = \tau + \sum_{k=1}^{K} J_{c,k}(q)^T \lambda_k$$

| 算法模块 | 核心接口 | 复杂度 | 验证对标 |
|---|---|---:|---|
| 运动学 | `forward_kinematics(q, v?, a?)`、`update_frame_placements` | $O(n)$ | Pinocchio `forwardKinematics` |
| 雅可比与导数 | `compute_joint_jacobians`、`get_frame_jacobian(LOCAL/WORLD/LWA)`、`compute_joint_jacobians_time_variation` | $O(nd)$ | Pinocchio `computeFrameJacobian` / `dJ` |
| 逆动力学 | `rnea(q, v, a, f_ext?)`、`compute_generalized_gravity`、`non_linear_effects` | $O(n)$ | Pinocchio `rnea` / `nle` |
| 质量与科氏矩阵 | `crba(q)`（对称 $M(q)$）、`compute_coriolis_matrix(q, v)`、`cholesky_decompose`、`compute_minverse` | $O(nd)$ / $O(nd^2)$ | Pinocchio `crba` / `computeCoriolisMatrix` / `computeMinverse` |
| 前向动力学 | `aba(q, v, tau, f_ext?)` | $O(n)$ | Pinocchio `aba` |
| 质心与能量 | `center_of_mass`、`jacobian_center_of_mass`、`ccrba`（质心动量矩阵 $A_g$）、`kinetic_energy` / `potential_energy` | $O(n)$ | Pinocchio `ccrba` / `computeKineticEnergy` |
| **解析导数** | `compute_rnea_derivatives(q, v, a)` $\to (\frac{\partial\tau}{\partial q}, \frac{\partial\tau}{\partial v}, M)$；`compute_aba_derivatives(q, v, tau)` $\to (\frac{\partial a}{\partial q}, \frac{\partial a}{\partial v}, M^{-1})$ | $O(nd)$ | Pinocchio `computeRNEADerivatives` / `computeABADerivatives` + 中心有限差分 |

### 3.4 接触力学、3D 库仑摩擦锥求解与接触模式分类

这是将通用多体动力学推向**操作仿真与世界模型结合**的核心模块：

1. **窄相几何碰撞与接触流形**：
   - 内置常用机械臂/物体碰撞几何原语：`Plane`、`Sphere`、`Box`（OBB）、`Capsule`、`Cylinder`（含解析距离与 Box-Plane / Box-Box / Capsule-Plane / Capsule-Box / Sphere-* 多点接触流形生成）。
   - 每个接触点构造标准局部正交接触系 $(t_1, t_2, n)$，计算穿透深度 $\phi_k$ 及 3D 接触雅可比 $J_{c,k}(q) \in \mathbb{R}^{3 \times n_v}$。
2. **Delassus 算子与无约束速度**：
   - 利用树稀疏 Cholesky 分解高效构建 Delassus 矩阵 $G = J_c M^{-1} J_c^T + \text{diag}(R)$ 及自由接触速度 $v_{\text{free}} = J_c (v + \Delta t \, M^{-1}(\tau - b(q,v))) + \text{Baumgarte}(\phi_k)$。
3. **3D 库仑摩擦锥互补求解器（双引擎）**：
   - 求解 Signorini-Coulomb 互补条件：
     $$0 \le \lambda_{k,n} \perp (G\lambda + v_{\text{free}})_{k,n} \ge 0, \qquad \|\lambda_{k,t}\|_2 \le \mu_k \lambda_{k,n}$$
   - **PGS（Projected Gauss-Seidel）**：逐接触块 3×3 解析投影到 3D 冰激凌锥（Second-Order Cone），速度极快，适合浏览器 60fps 交互；
   - **ADMM（Alternating Direction Method of Multipliers）**：参考 Pinocchio 3/4 接触求解器思路，采用 Delassus Cholesky 预分解 + 二阶锥投影 + 热启动，精度更高、病态多点接触（如插装侧壁卡滞）更稳定；
   - 每次求解输出可审计诊断：`iterations`、`primal_residual`、`dual_residual`、`complementarity_gap`、`max_penetration`。
4. **显式接触模式分类与事件流（Contact Mode Extractor）**：
   - 基于求解后的 $(\lambda_k, v_{c,k}^+, \phi_k)$，按明确阈值输出每个接触点的物理模式：
     - `Separate`（分离：$\phi_k > \epsilon_\phi$ 且 $\lambda_{k,n} = 0$）
     - `Stick`（粘滞：$\lambda_{k,n} > \epsilon_\lambda$ 且 $\|\lambda_{k,t}\|_2 < (1-\epsilon_\mu)\mu_k\lambda_{k,n}$ 且 $\|v_{c,k,t}^+\| \le \epsilon_v$）
     - `Slip`（滑动：$\lambda_{k,n} > \epsilon_\lambda$ 且位于摩擦锥边界，附带单位滑动方向向量）
   - 自动记录跨时间步的**接触模式切换事件**（`MakeContact` / `BreakContact` / `StickToSlip` / `SlipToStick`）。

### 3.5 上层科研连接子包：`audit`（世界模型物理审计）与 `planner`（CEM 采样规划）

为了严格保持核心库通用性，这两个子包放在顶层应用模块中，直接依赖核心库：

- **`audit`（World-Model Physics & Contact-Mode Auditor）**：
  - 接收标准化 JSON 轨迹（任意世界模型如 JEPA / GAWM / G-JEPA / WAM 或真机/仿真器导出的 $(q_t, v_t, \tau_t)$ 序列），在零 Python 环境下输出每帧与全局体检报告：
    1. **动力学一致性残差**：基于 `rnea` 与摩擦锥可行接触力投影，量化预测加速度违反牛顿-欧拉方程的程度；
    2. **几何非穿透违背**：统计穿模帧数、最大穿透深度、穿模冲量；
    3. **摩擦锥违背与非物理拉力**：检测接触点是否出现“拉扯物体”或“切向摩擦力大于 $\mu \lambda_n$”的假象；
    4. **接触模式一致性指标**：将预测轨迹推导出的接触模式序列与参考轨迹对齐，计算模式准确率（Mode Accuracy）、模式切换延迟与归一化编辑距离。
- **`planner`（轻量 CEM 规划器）**：
  - 直接复用 MoonRBD 的确定性步进器，在给定动作先验与接触模式代价权重下执行 Cross-Entropy Method（CEM）滚动时域规划，作为「库能直接驱动真实控制/规划闭环」的实证。

---

## 4. 四层验证与对标体系（证明不是“玩具数学库”）

| 验证层级 | 验证内容 | 验收量化红线 |
|---|---|---|
| **L1：数学不变量测试**（纯 MoonBit） | ① $\text{ABA}(q,v,\text{RNEA}(q,v,a)) = a$；② $\text{RNEA}(q,v,a)-\text{RNEA}(q,v,0)=M(q)a$；③ $M = M^T \succ 0$ 且 $MM^{-1}=I$；④ $\dot{M}-2C$ 斜对称性；⑤ 无耗散摆动能量 $T+V$ 守恒；⑥ RNEA/ABA 解析导数 vs 中心有限差分；⑦ 接触求解 KKT 互补残差 | 动力学恒等式 $< 10^{-11}$；解析导数相对误差 $< 10^{-6}$；KKT 残差 $< 10^{-7}$ |
| **L2：权威上游差分测试**（CI 固定 Python `pinocchio` + `mujoco`） | 在 **5 个递增标准模型**（2-Link 平面臂、6-DOF UR5、7-DOF Franka Panda、FreeFlyer+机械臂桌面推块、多支链浮动基树）上逐算子比对 FK、3 种参考系 Jacobian、$\dot{J}$、RNEA、CRBA、ABA、Coriolis、CMM、RNEA/ABA 导数及单步接触冲量 | 与官方 Pinocchio 核心算子最大绝对/相对误差 $< 10^{-10}$；生成公开可查的 `docs/conformance.md` |
| **L3：典型机械臂操作端到端回归** | ① **桌面推块（Push-Cube）**：验证 `Separate → Stick → Slip → Separate` 模式完整跃迁；② **轴孔插装（Peg-in-Hole）**：验证双侧壁多点接触与卡滞检测；③ **世界模型轨迹审计**：对“物理一致”与“注入穿透/摩擦违背”的轨迹对比验证精准检出 | 100% 确定性复现（Native / JS / Wasm-GC 数值偏差 $< 10^{-12}$） |
| **L4：工程与发布门禁** | `moon check --deny-warn`、`moon test --deny-warn`、`moon fmt --check`、`moon info`、三端 CI、Native/Wasm 微秒级性能基准、Mooncakes 发布后独立消费项目 `moon add` 安装验证 | 三端全绿、零告警、干净环境按 README 一键复现 |

---

## 5. Three.js + Wasm-GC 浏览器 3D 交互工作台（答辩杀手级演示）

MoonBit 编译到 **Wasm-GC / JS** 后，配合轻量 **Three.js** 3D 渲染外壳，可在纯静态网页中 60fps 运行全套物理与接触动力学计算（100% 物理与接触求解由纯 MoonBit 执行，无需任何后端服务器或 Python 环境）：

- **4 个一键切换的内置场景**（评委打开网址点一下就能玩）：
  1. **Franka 7-DOF 动力学探针**：拖动关节角度/外力，实时观察空间雅可比奇异值、RNEA 力矩与质心位置；
  2. **Push-Cube 接触模式实验室**：机械臂推桌上立方体，实时渲染每个接触点的 **3D 半透明库仑摩擦锥**（绿=Stick 粘滞、橙=Slip 滑动、灰=Separate 分离）与接触力矢量，在线调摩擦系数 $\mu$ 立刻看到从粘滞变滑动；
  3. **Peg-in-Hole 插装接触诊断**：实时展示多点侧壁接触力、卡滞判定与接触模式时间轴；
  4. **World-Model Rollout 物理体检**：左右/叠加对比「真实物理轨迹」与「带接触违背的预测轨迹」，高亮标出穿模帧、超摩擦锥箭头与动力学残差曲线，并支持用户上传自己的 JSON 轨迹文件本地审计。

---

## 6. 12 月验收 + 1 月冲奖双阶段开发路线

当前日期 **2026-12-11**，距离 12 月月赛截止（12-31 23:59）有 **20 天**，距离第二赛季度 & 上半年度截止（次年 1 月底）有 **约 50 天**。

### 阶段 A：12 月月赛完整交付与验收（`v0.1.0` → `v0.2.0`，12-11 ～ 12-30）

| 里程碑（规划 18 次有效 commit） | 时间建议 | 交付内容与验证门禁 |
|---|---|---|
| **M0：工具链升级与预申报** | 12-11 ～ 12-12 | 升级本地 `moonc >= 1.0.0`，建公开仓库，提交一页 Markdown 申报书（**务必勾选「参加季度评选」**），抢先过初审领 300 元 MoonBit365 Token |
| **M1：空间代数与树线性代数（3 commits）** | 12-13 ～ 12-15 | `math/` 全套（`Vec3/Mat3/Quat/SE3/Motion/Force/Inertia` + 树稀疏 Cholesky），完善数学恒等式单测与三端 CI |
| **M2：完整运动树与模型解析器（3 commits）** | 12-16 ～ 12-18 | `model/`（6 类关节 + 流形操作 + `append_model` + 零分配 `Data`）与 `parser/`（URDF 1.0 + MJCF 全套编译器 + 5 个标准模型夹具 + 严格错误诊断） |
| **M3：Featherstone 全套动力学与上游对拍（4 commits）** | 12-19 ～ 12-22 | `algo/` 全套（FK、3 种系 Jacobian、$\dot{J}$、RNEA、CRBA、ABA、Coriolis、Minverse、Centroidal、Energy）+ CI 固定 Python Pinocchio 差分对拍（5 个标准模型误差 $<10^{-10}$） |
| **M4：解析导数（2 commits）** | 12-23 ～ 12-24 | `deriv/` 实现 `compute_rnea_derivatives` 与 `compute_aba_derivatives`，通过有限差分 + 官方 Pinocchio 双重验证 |
| **M5：3D 摩擦锥接触动力学与模式分类（3 commits）** | 12-25 ～ 12-27 | `contact/` 实现基础窄相检测、Delassus 算子、PGS + ADMM 双求解器、接触模式分类与 Moreau-Jean 步进器，跑通 Push-Cube 与 Peg-in-Hole |
| **M6：世界模型审计、CLI、Three.js Wasm 工作台与发布验收（3 commits）** | 12-28 ～ 12-30 | `audit/`、`cmd/` CLI、`demo/` Three.js + Wasm-GC 3D 交互工作台、完整 README + `docs/conformance.md` + `THIRD_PARTY_NOTICES.md`，发布 `v0.2.0` 到 Mooncakes 并在干净项目独立复现 |

> [!TIP]
> 12 月月底交付规模预计约 **6,500–9,000 行紧凑高质量有效 MoonBit 代码**（不含自动生成数据夹具），已远超月赛验收线且具备直接竞争季度奖的骨架。

### 阶段 B：1 月深化冲刺季度（12,000）+ 半年度（24,000）大奖（`v0.3.0` → `v0.4.0`）

1. **接触动力学解析梯度**：基于隐函数定理实现接触冲量对状态/动作的灵敏度 $\frac{\partial \lambda}{\partial (q, v, \tau)}$，真正打通“可微接触仿真”；
2. **闭链约束与夹爪抓持（Grasp-Release）场景**：支持双指平行夹爪抓取/释放方块，补齐 `planner/` 中的 CEM 闭环规划演示；
3. **性能优化与基准报告**：做 `Data` 零堆分配优化、Native vs Wasm-GC vs Python/C++ Pinocchio 吞吐量与单步微秒延迟对比报告；
4. **文档站与答辩材料**：部署 GitHub Pages 在线文档站 + 在线 Wasm 交互工作台（评委免部署直达体验），输出结构化季赛展示材料。

---

## 7. 关键技术风险与提前应对

| 潜在风险 | 提前规避策略 |
|---|---|
| 空间向量 6D 排列与参考系（`LOCAL` / `WORLD` / `LOCAL_WORLD_ALIGNED`）混淆 | 在 `math/` 中用独立强类型 `Motion` / `Force` / `Inertia` 区分，从第一行代码即固定对齐 Pinocchio 约定，并用 Pinocchio 差分测试逐算子锁死 |
| URDF/MJCF 局部惯量原点与旋转矩阵转换易错 | 在 `parser/` 中为 URDF `<inertial><origin>` 和 MJCF `pos/quat/fullinertia/diaginertia` 专门编写与 Pinocchio/MuJoCo 逐关节对拍的解析测试 |
| 多点接触（如插装双侧壁接触）Delassus 矩阵奇异/半正定导致求解器震荡 | Delassus 矩阵强制加入合规正则化 $G + \epsilon I$，ADMM 采用自适应惩罚参数 $\rho$ 更新与明确最大迭代退避诊断，绝不死循环或输出 `NaN` |
| Wasm-GC / JS 浏览器 60fps 产生频繁 GC 卡顿 | 沿用 Pinocchio 的 `Model`（不可变拓扑）与 `Data`（预分配可复用工作缓冲）分离模式，仿真热路径零临时数组分配 |
| 评审质疑“与个人科研绑太死导致不通用” | 仓库定位、README 与申报书严格以「**通用机器人多体动力学与接触引擎**」为主线；世界模型物理审计仅作为三个典型应用场景之一与独立应用子包呈现 |

---

## 8. 申报书三大预期使用场景预览（可直接用于 12 月报名表）

1. **浏览器端 / 无 Python 机器人动力学仿真与教学调试**：加载标准 URDF/MJCF 模型，在本地或浏览器 Wasm 中实时完成正/逆动力学、雅可比、质心动量与多点摩擦锥接触仿真，无需配置复杂的 C++/Python 环境。
2. **机器人控制与轨迹优化的解析可微内核**：为 MPC、全身控制（WBC）或上游 `moonmcl` 等控制框架提供 $O(n)$ 多体动力学模型、质量/科氏矩阵及 RNEA/ABA 解析偏导，支持 Native 高频闭环与确定性回归测试。
3. **接触密集型操作与具身世界模型轨迹物理审计**：对机械臂推块、插装、抓持释放等任务导出可解释的接触模式序列（`Separate / Stick / Slip`），并离线审计世界模型或策略网络预测轨迹的动力学残差、穿模深度与摩擦锥违背。
