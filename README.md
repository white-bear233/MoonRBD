# MoonRBD

[![Native、JS 和 Wasm-GC 持续集成](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml)

MoonRBD 是纯 MoonBit 编写的机器人多体动力学库。输入机械臂的位姿、关节速度和期望加速度，可以求出所需力矩，再把力矩送回正向动力学，检查能否还原加速度。12 月月赛 MVP 随附一台两连杆机械臂和一个自由方块，运行时只依赖 MoonBit 标准库。

## 运行演示

在仓库根目录执行以下命令。实测工具链为 `moonc v1.0.0-rc2`。默认后端为 Wasm-GC，JS 后端需要 Node.js，Native 后端需要本机 C 工具链。

```sh
moon test
moon run cmd/mvp_demo
```

## 从 XML 到数值结果

```mermaid
flowchart LR
    URDF["URDF 两连杆臂"] --> Parser["parser"]
    MJCF["MJCF 自由方块"] --> Parser
    Parser --> Model["model · Model / Data"]
    Model --> FK["FK · 位姿、速度、加速度"]
    Model --> RNEA["RNEA · 加速度到力矩"]
    RNEA --> ABA["ABA · 力矩到加速度"]
    Model --> CRBA["CRBA · 质量矩阵"]
    Load["单点自由接触速度、摩擦系数"] --> Contact["contact · 冲量与 KKT 残差"]
    Contact --> Mode["Separate / Stick / Slip"]
```

### 演示实录

以下输出来自 Wasm-GC。固定种子生成非零状态，两个误差列分别检验动力学往返与质量矩阵分解。双精度运算的末位可随后端变化。

```text
URDF arm nq=2 nv=2
  FK p=(1.6496653209634187, -0.10937971385834788, 0) quat_xyzw=(0, 0, 0.1943421413797865, 0.9809338061683466)
  ABA(RNEA) err=4.440892098500626e-16  RNEA-bias-Ma err=4.440892098500626e-16  symmetry err=0  Cholesky=OK
MJCF cube nq=7 nv=6
  FK p=(-0.40491037679157016, 0.12419400077432083, -0.06291392105113824) quat_xyzw=(-0.15930366529769677, -0.07337623371287849, 0.4238442973678113, 0.8885911782915802)
  ABA(RNEA) err=5.551115123125783e-16  RNEA-bias-Ma err=8.881784197001252e-16  symmetry err=0  Cholesky=OK
Single contact (t1,t2,n), mu=0.5, G=I
  Separate  lambda_n=0  lambda_t=(0, 0)  ratio=n/a  KKT=0
  Stick  lambda_n=2  lambda_t=(-0.3, -0.4)  ratio=0.5  KKT=0
  Slip  lambda_n=2  lambda_t=(-0.6, -0.8)  ratio=1  KKT=0
```

机械臂的解析解、带重力的逆动力学、旋转自由体的落体方向和带分支的浮动基树均有独立测试。接触演示使用同一局部坐标系和摩擦系数，依次改变自由速度。滑动时切向冲量到达锥面，法向速度为零。分离时法向冲量为零，锥边界比值无定义，显示为 `n/a`。

## 模块与约定

| 入口 | 当前可用范围 |
| --- | --- |
| `math` | 三维向量、旋转、SE(3) 指数与对数、空间运动与力、惯量正定校验、小型稠密 Cholesky |
| `model` | 父节点在前的运动树，Fixed、任意轴 Revolute、FreeFlyer。`neutral / normalize / integrate` 区分配置和切空间 |
| `parser` | URDF 的 link、inertial、joint、origin 和 axis。MJCF 的 worldbody、body、单 hinge/freejoint、显式对角惯量或单个 box 的惯量推断。字段错误包含行号和标签路径 |
| `algo` | `forward_kinematics / rnea / crba / aba`。RNEA 与 ABA 线性遍历运动树，ABA 只分解每个关节的局部块 |
| `contact` | 单点、标量逆有效质量下的 Signorini–Coulomb 冲量解，三维摩擦锥欧氏投影、模式与互补残差 |

六维运动按 `[linear, angular]` 排列。自由关节配置依次为平移和 `(qx,qy,qz,qw)`，相对关节初始安装位姿表达。六维增量在刚体局部系表达。接触坐标为 `(t1,t2,n)`，输出的 λ 是冲量。导入范围以表中的字段为准，模型的碰撞、执行器、关节限位和 MJCF 默认类属于后续编译器工作。

## 生态与路线

MoonRBD 面向需要关节力矩、质量矩阵和运动树计算的控制与仿真程序。开发期将使用 Pinocchio 和 MuJoCo 做数值对拍。URDF 工具、游戏刚体引擎与控制库的接口分工见[完整设计](docs/DESIGN.md)。

| 阶段 | 交付范围 |
| --- | --- |
| 12 月初审 · v0.0.1-mvp | 本仓库的解析器、动力学、单点接触、三端测试与演示 |
| 12 月后续 · v0.1–0.2 | 更多关节、上游对拍、解析导数、多点接触、轨迹审计与浏览器工作台 |
| 1 月计划 · v0.3–0.4 | 接触梯度、闭链和性能基准 |

后续 `deriv` 接收模型状态与力矩或加速度，输出 RNEA/ABA 的分块雅可比。`audit` 将接收逐帧状态、力矩与接触，输出形如 `{"frame":12,"dynamics_residual":0.0,"mode":"Stick"}` 的记录。`planner` 将接收初始状态与动作采样分布，输出形如 `{"actions":[[0.1,0.2]],"cost":0.03}` 的候选动作序列。两条 JSON 均为接口草案。

[12 月项目申报书](docs/PROPOSAL.md) · [参考资料与许可](THIRD_PARTY_NOTICES.md) · [Apache-2.0](LICENSE)
