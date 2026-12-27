<h1 align="center">MoonRBD</h1>

<p align="center">
  <strong>纯 MoonBit 机器人多体动力学库</strong><br>
  计算关节力矩和解析导数，模拟摩擦接触，检查预测轨迹是否符合物理规律。
</p>

<p align="center">
  <a href="https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml"><img src="https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml/badge.svg?branch=main" alt="三端构建与数值验证"></a>
  <a href="https://mooncakes.io/docs/white-bear233/moonrbd"><img src="https://img.shields.io/badge/Mooncakes-v0.2.1-995b20" alt="Mooncakes v0.2.1"></a>
  <a href="moon.mod"><img src="https://img.shields.io/badge/Native-JS_%C2%B7_Wasm--GC-3658a4" alt="Native、JavaScript 与 Wasm-GC"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-087975" alt="Apache-2.0"></a>
</p>

<p align="center">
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
moon add white-bear233/moonrbd@0.2.1
```

**直接运行示例**　如果想先看结果，克隆仓库即可运行[重力补偿示例](cmd/gravity/main.mbt)。计算内核只依赖 MoonBit 标准库。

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

**浏览器演示**　仓库已包含编译好的 [MoonBit JS 模块](demo/moonrbd_core.mjs)。只体验[四个场景](#工作台演示)时，可以跳过 MoonBit 安装，在仓库根目录用 [Node.js](https://nodejs.org/) 启动静态服务器。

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
  let robot = @parser.parse_urdf(@fixtures.franka_panda_urdf)
  let data = robot.data()
  let q = [0.0, 0.65, 0.0, -0.9, 0.0, 1.65, 0.78, 0.038, 0.038]
  let zero = Array::make(robot.nv, 0.0)

  let tau = @algo.rnea(robot, data, q, zero, zero, g=robot.gravity)
  let acc = @algo.aba(robot, data, q, zero, tau, g=robot.gravity)
  println("J2 = \{tau[1]} N·m")
  println("a2 = \{acc[1]} rad/s²")
}
```

换用自己的模型时，把 XML 字符串交给 `parse_urdf` 或 `parse_mjcf`，并按关节顺序设置 `q`。解析器支持的元素和错误诊断示例见[解析测试](parser/parser_test.mbt)。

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

[v0.2.1](moon.mod) 的 [CI](.github/workflows/ci.yml) 在 **Native、JavaScript、Wasm-GC** 上分别检查、构建并运行 **45 项 MoonBit 测试**，另在 Wasm-GC 上用 Python 调用 Pinocchio 和 MuJoCo 做独立数值对照。

| 对照库 | 模型 × 检查项 | 最大误差 |
| --- | ---: | ---: |
| Pinocchio | 3 × 24 | `7.163e-12` |
| MuJoCo | 2 × 6 | `5.274e-16` |

[验证报告](docs/conformance.md) 中 **84 项检查全部通过**，误差阈值为 `1e-10`。Pinocchio 对照包含解析导数，MuJoCo 对照覆盖质量、质心、`site` 的世界坐标、质量矩阵、逆动力学与动能。摩擦和接触模式由[求解器测试](contact/multi_solver_test.mbt)与[操作场景回归](contact/manipulation_test.mbt)验证。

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

修改 [demo_bridge](demo_bridge/) 或其依赖后，在仓库根目录运行 `bash demo/build_core.sh`（Linux / macOS）或 `.\demo\build_core.ps1`（PowerShell），刷新页面即可加载新的 JS 模块。

</details>

[架构设计](docs/DESIGN.md) · [验收清单](docs/ACCEPTANCE.md) · [项目申报书](docs/PROPOSAL.md) · [NOTICE](NOTICE) · [第三方声明](THIRD_PARTY_NOTICES.md) · [Apache-2.0](LICENSE)
