<h1 align="center">MoonRBD</h1>

<p align="center">
  <strong>纯 MoonBit 机器人多体动力学库</strong><br>
  计算关节力矩和解析导数，模拟摩擦接触，检查预测轨迹是否符合物理规律。
</p>

<p align="center">
  <a href="https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml"><img src="https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml/badge.svg?branch=main" alt="三端构建与数值验证"></a>
  <a href="https://mooncakes.io/docs/white-bear233/moonrbd@0.3.0"><img src="https://img.shields.io/badge/Mooncakes-v0.3.0-995b20" alt="Mooncakes v0.3.0"></a>
  <a href="moon.mod"><img src="https://img.shields.io/badge/Native-JS_%C2%B7_Wasm--GC-3658a4" alt="Native、JavaScript 与 Wasm-GC"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-087975" alt="Apache-2.0"></a>
</p>

<p align="center">
  <a href="https://white-bear233.github.io/MoonRBD/"><strong>在线演示</strong></a> ·
  <a href="https://white-bear233.github.io/MoonRBD/#import">打开自己的 URDF / MJCF</a> ·
  <a href="#快速开始">快速开始</a> ·
  <a href="docs/media/workbench.mp4?raw=true">24 秒实录</a> ·
  <a href="#用-moonbit-计算关节力矩">代码示例</a> ·
  <a href="docs/conformance.md">数值验证</a>
</p>

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="docs/media/franka-still.webp">
  <img width="100%" src="docs/media/franka-gravity.webp" alt="Franka Panda 从 Ready 伸向 Reach，虚线标出夹爪末端轨迹，左侧七根条形图随姿态更新各关节的重力补偿力矩">
</picture>

Franka Panda 从 `Ready` 伸到 `Reach`，第二关节的重力补偿力矩从 **−11.4 N·m** 变为 **−47.2 N·m**。动图用简化模型展示 [MoonRBD 逐帧计算的位姿和力矩](demo_bridge/bridge.mbt)，虚线是夹爪末端的运动轨迹。

## 快速开始

安装 [MoonBit 工具链](https://www.moonbitlang.com/download/)，运行 `moon version --all` 确认 **moonc ≥ 1.0.0-rc3**。

**在已有项目中使用**　在模块根目录添加 [Mooncakes 包](https://mooncakes.io/docs/white-bear233/moonrbd)，然后按[代码示例](#用-moonbit-计算关节力矩)导入所需的子包。

```sh
moon update
moon add white-bear233/moonrbd@0.3.0
```

**从源码运行**　克隆仓库后可直接运行[重力补偿示例](cmd/gravity/main.mbt)和[文件导入命令](#导入自己的-urdf-或-mjcf)。计算内核只依赖标准库，命令行读文件使用 `moonbitlang/x/fs`。

```sh
git clone https://github.com/white-bear233/MoonRBD.git
cd MoonRBD
moon update
moon run cmd/gravity --target wasm-gc
```

第二关节需要约 **−47.16 N·m** 的力矩来保持 `Reach` 姿态。回算角加速度接近零。

```text
J2 = -47.161908969677256 N·m
a2 = -1.754348843282647e-14 rad/s²
```

**浏览器演示**　直接打开[在线工作台](https://white-bear233.github.io/MoonRBD/)，无需安装 MoonBit。GitHub Pages 从同一站点加载 Three.js 和[编译后的 MoonBit 模块](demo/moonrbd_core.mjs)。本地运行时，也可以在仓库根目录用 [Node.js](https://nodejs.org/) 启动静态服务器。

```sh
npx --yes http-server@14.1.1 demo -a 127.0.0.1 -p 8080 -c-1
```

打开 [http://127.0.0.1:8080/](http://127.0.0.1:8080/)。浏览器从 jsDelivr 加载 Three.js，仿真和轨迹审计都在本机运行。

**命令行仿真**　在另一个终端进入仓库目录，运行一次 80 步推块仿真。

```sh
moon run cmd/moonrbd -- sim --model push_cube --solver admm --steps 80
```

方块在第 10 步接触桌面，第 25 步开始滑动。

```text
[step 10 t=0.04s] pair(0,4): Separate -> Stick (MakeContact)
[step 25 t=0.1s] pair(0,4): Stick -> Slip (StickToSlip)
```

## 导入自己的 URDF 或 MJCF

打开[模型导入页](https://white-bear233.github.io/MoonRBD/#import)，选择或拖入单个 `.urdf`、`.mjcf` 或 `.xml` 文件。解析和计算都在当前浏览器标签页内完成，文件不会上传。

[![本地导入两关节机械臂，调节两个关节后，左侧显示实时重力补偿力矩，蓝点标出质心](docs/media/import.webp)](https://white-bear233.github.io/MoonRBD/#import)

- **机械臂**　打开 [arm.urdf](demo/models/arm.urdf)，调节两个关节到 −0.320 和 0.480 rad。上臂与前臂的重力补偿力矩分别约为 −3.548 和 −1.175 N·m。勾选 `Show collision geometry only` 查看参与碰撞的两个盒子。
- **落球**　切到 `Ball · MJCF`，把 `ball · z` 调到 −0.200 m。球底穿过平面 5 mm，出现一个橙色接触点。要看自由落体从释放到落地的过程，运行下面的 `sim` 命令。

```sh
moon run cmd/moonrbd --target wasm-gc -- inspect --file demo/models/arm.urdf --json
moon run cmd/moonrbd --target wasm-gc -- dynamics --file demo/models/arm.urdf --json
moon run cmd/moonrbd --target wasm-gc -- sim --file demo/models/drop.xml --steps 90 --json
```

`inspect` 输出可动质量 2.3 kg 和 2 个自由度。`dynamics` 用可复现的状态检查正、逆动力学的一致性。`sim` 使用中性位姿和零控制输入，按 [drop.xml](demo/models/drop.xml) 的 0.003 s 步长推进，在第 66 步（0.198 s）报告 `MakeContact`。

[解析器](parser/import.mbt) 按 XML 根节点识别格式。请先展开 Xacro 和外部 `include`。网格以按各轴比例缩放的 0.1 m 立方体占位。浏览器预览限制为 2 MiB、256 个刚体、256 个几何体及 128 个自由度。

## 工作台演示

[下载带中文字幕的工作台实录](docs/media/workbench.mp4?raw=true)（MP4，24 秒，约 1.5 MB）。点击截图查看完整界面。

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>00:00　重力补偿</strong><br><br>
      <a href="docs/media/franka.webp"><img src="docs/media/franka.webp" alt="Franka 工作台的关节滑块、力矩条形图、质心与末端坐标系"></a><br><br>
      选择 <code>Reach</code>，再拖动第二关节的滑块。左侧显示重力补偿力矩，右上角同步更新夹爪末端坐标和雅可比奇异值。
    </td>
    <td width="50%" valign="top">
      <strong>00:06　摩擦锥</strong><br><br>
      <a href="docs/media/push-cube.webp"><img src="docs/media/push-cube.webp" alt="推力达到 7.5 N，方块滑动时四角的摩擦锥变为橙色"></a><br><br>
      选择 <code>Rubber</code>（μ = 0.85）。点击 <code>StickToSlip</code>，摩擦锥由绿变橙。跳到 <code>SlipToStick</code>，看方块何时停住。
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>00:12　轴孔插装</strong><br><br>
      <a href="docs/media/peg-in-hole.webp"><img src="docs/media/peg-in-hole.webp" alt="偏置插装时轴压向孔壁，工作台显示侧向接触力与 JAMMED 判定"></a><br><br>
      选择 <code>Centered Smooth</code>，轴下移 52.0 mm。切到 <code>Sidewall Jam</code>，初始偏移 4 mm，侧向力为 26 N。第 21 帧显示一个承力点，接触模式为 <code>Stick</code>。
    </td>
    <td width="50%" valign="top">
      <strong>00:18　轨迹审计</strong><br><br>
      <a href="docs/media/audit.webp"><img src="docs/media/audit.webp" alt="红色线框显示预测方块穿入桌面，左侧报告标出 24 mm 最大穿透和 220 N 最大动力学残差"></a><br><br>
      从 <code>Clean Rollout</code> 切到 <code>Hallucination</code>，红色线框显示预测方块穿入桌面 24 mm。可下载 JSON 样例，修改后再上传检查。
    </td>
  </tr>
</table>

## 用 MoonBit 计算关节力矩

复现首图的 `Reach` 姿态。前七个配置量是关节角（rad），最后两个是夹爪位移（m）。把速度和加速度设为零，逆动力学 `rnea` 给出重力补偿力矩，再用正向动力学 `aba` 检查手臂能否保持静止。

仓库已提供 [`cmd/gravity/`](cmd/gravity/) 下的两个文件。通过 Mooncakes 安装后，在自己的项目中新建同名目录和以下两个文件，再运行 `moon run cmd/gravity --target wasm-gc`。

<details>
<summary><code>moon.pkg</code> · 导入模型、解析器和动力学算法</summary>

```moonbit
import {
  "white-bear233/moonrbd/algo",
  "white-bear233/moonrbd/fixtures",
  "white-bear233/moonrbd/parser",
}

pkgtype(kind: "executable")
```

</details>

`main.mbt`

```moonbit
fn main raise {
  let (robot, _) = @parser.parse_model(@fixtures.franka_panda_urdf)
  let data = robot.data()
  let q = [0.0, 0.65, 0.0, -0.9, 0.0, 1.65, 0.78, 0.038, 0.038]
  let zero = Array::make(robot.nv, 0.0)

  let tau = @algo.rnea(robot, data, q, zero, zero, g=robot.gravity)
  let acc = @algo.aba(robot, data, q, zero, tau, g=robot.gravity)
  println("J2 = \{tau[1]} N·m")
  println("a2 = \{acc[1]} rad/s²")
}
```

从 v0.3.0 开始，`@parser.parse_model(xml)` 接收 XML 字符串，返回模型和格式名（`URDF` 或 `MJCF`）。已有代码仍可调用 `parse_urdf` 或 `parse_mjcf`。换用自己的模型时，请按关节顺序设置 `q`。支持的元素和错误诊断示例见[解析测试](parser/parser_test.mbt)。

## 按任务查找 API

- **读取模型**　[parser](parser/) 解析 URDF 与 MJCF。[model](model/) 管理六类关节、坐标系和几何体。[五个内置模型](fixtures/models.mbt) 包括两连杆臂、UR5、Franka Panda、推块与轴孔插装。
- **计算动力学**　[algo](algo/) 提供 RNEA、ABA、质量矩阵、质心和帧雅可比。[deriv](deriv/) 计算力矩或加速度对状态与输入的解析导数。[math](math/) 提供空间代数与树稀疏 Cholesky 分解。
- **仿真与规划**　[contact](contact/) 用 PGS 或 ADMM 求解多点库仑摩擦，通过 Moreau–Jean 步进追踪接触事件。[planner](planner/) 用交叉熵法（CEM）搜索推块动作。
- **审计轨迹**　[audit](audit/) 逐帧检查运动学一致性、穿透、动力学残差、摩擦约束和接触模式，支持导出 JSON 与 CSV。

<details>
<summary>命令行示例 · 模型检查、动力学、仿真、审计、规划与基准测试</summary>

```sh
moon run cmd/moonrbd -- inspect --model franka_panda
moon run cmd/moonrbd -- dynamics --model ur5 --json
moon run cmd/moonrbd -- sim --model peg_in_hole --solver pgs --steps 80
moon run cmd/moonrbd -- audit
moon run cmd/moonrbd -- audit --corrupt
moon run cmd/moonrbd -- plan
moon run cmd/moonrbd -- bench --iters 200
```

`audit --corrupt` 使用独立的命令行样例，注入 22 mm 穿透和 2.2 m/s 速度跳变。默认 `plan` 的目标是让方块沿 x、y 方向分别移动 80 mm 和 30 mm。

</details>

## 数值验证

[三端 CI](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml) 在 **Native、JavaScript、Wasm-GC** 上分别检查、构建并执行 **53 项 MoonBit 测试**，还会从磁盘读入真实模型，验证命令行的输出和错误处理。

| 对照库 | 模型 × 状态 × 算子 | 检查项 | 最大混合误差 |
| --- | ---: | ---: | ---: |
| Pinocchio 4.1.0 | 3 × 16 × 24 | 1,152 | `4.399e-11` |
| MuJoCo 4.1.0 | 2 × 16 × 6 | 192 | `8.327e-16` |

[1,344 项数值对照](docs/conformance.md)均通过 `1e-10` 阈值。Pinocchio 对照包含解析导数，MuJoCo 对照覆盖质量、质心、站点位置、质量矩阵、逆动力学和动能。对照时关闭 MuJoCo 接触约束。

[碰撞测试](contact/geometry_wbtest.mbt)另用固定种子生成 **720 组输入**，检查距离、法向和相交判定。检测覆盖平面与五种实体原语，包括倾斜圆柱、椭球和无顶点互含的交叉细盒。通用凸体路径返回单个近似接触点，目前只做离散检测。[摩擦求解](contact/multi_solver_test.mbt)和[操作场景](contact/manipulation_test.mbt)各有回归测试。

<details>
<summary>本地测试与浏览器内核构建</summary>

实测工具链为 `moonc v1.0.0-rc3`。JS 测试需要 Node.js。Native 在 Linux 上使用 GCC，在 Windows 上使用 MSVC，也可在 WSL 的 Ubuntu 中运行。

```sh
moon fmt --check
moon check --target wasm-gc --deny-warn
moon build --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon test --target js --deny-warn
moon test --target native --deny-warn
node demo/smoke_test.mjs
```

修改 [demo_bridge](demo_bridge/)、根目录许可文件或第三方声明后，在仓库根目录运行 `bash demo/build_core.sh`（Linux / macOS）或 `.\demo\build_core.ps1`（PowerShell）。两套脚本都使用 Node.js 组装 JS 和随附的许可文件。运行 `python3 .github/check_notices.py demo` 可以核对内嵌文本、上游 NOTICE 和页面链接。

在工作台右上角打开 **Licenses**，可以查看 [Apache-2.0](https://white-bear233.github.io/MoonRBD/LICENSE)、[NOTICE](https://white-bear233.github.io/MoonRBD/NOTICE)、[第三方声明](https://white-bear233.github.io/MoonRBD/THIRD_PARTY_NOTICES.txt)、[来源说明](https://white-bear233.github.io/MoonRBD/THIRD_PARTY_NOTICES.md) 和 [Three.js MIT 许可](https://white-bear233.github.io/MoonRBD/vendor/THREE-LICENSE.txt)。

</details>

[架构设计](docs/DESIGN.md) · [验收清单](docs/ACCEPTANCE.md) · [项目申报书](docs/PROPOSAL.md) · [NOTICE](NOTICE) · [第三方声明](THIRD_PARTY_NOTICES.md) · [Apache-2.0](LICENSE)
