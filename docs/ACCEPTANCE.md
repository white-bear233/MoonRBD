# MoonRBD · 2026 年 12 月月赛验收

验收以 **2026 年 12 月 31 日 23:59** 的 GitHub 仓库快照为准。[在线工作台](https://white-bear233.github.io/MoonRBD/) 随 `main` 的 CI 部署。[最新运行](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml) 可按提交号查询。

[Mooncakes v0.3.0 发布源码](https://github.com/white-bear233/MoonRBD/tree/6113cb9e682625b6e20dccce4bb70edbd5d9d67d) 包含文件导入、扩展碰撞检测和随机测试。[发布时的 CI](https://github.com/white-bear233/MoonRBD/actions/runs/52135516021) 记录三端构建、测试、包文档示例与独立数值对照。

| # | 验收要求 | 复核方式 |
| --- | --- | --- |
| 1 | 主语言与编译器 | 动力学、接触、规划和审计内核均由 MoonBit 实现。`moon version --all` 可查看编译器版本，[CI](../.github/workflows/ci.yml) 要求 `moonc ≥ 1.0.0-rc3`。 |
| 2 | 仓库公开、提交清晰 | [公开仓库](https://github.com/white-bear233/MoonRBD) · [main 提交历史](https://github.com/white-bear233/MoonRBD/commits/main/) |
| 3 | 源代码结构与核心功能 | [模型](../model/)与[解析](../parser/) → [动力学](../algo/)与[导数](../deriv/) → [接触](../contact/) → [审计](../audit/)与[规划](../planner/)。下方命令覆盖各层。 |
| 4 | 目标、安装、用法与示例 | [README](../README.md#快速开始) 提供源码运行步骤、示例输出、四个内置场景和[模型导入](https://white-bear233.github.io/MoonRBD/#import)和 API 索引。[包使用说明](../README.mbt.md) 给出独立项目用法。 |
| 5 | CI 检查、构建与测试 | [工作流](../.github/workflows/ci.yml) 对 Native、JS、Wasm-GC 逐一执行 `moon check`、`moon build`、`moon test`，均启用 `--deny-warn`。 |
| 6 | 至少一个可运行示例 | [重力补偿](../cmd/gravity/main.mbt) 可直接运行，预期第二关节力矩约为 −47.16 N·m。 |
| 7 | 核心路径测试 | 每个后端运行 53 项 MoonBit 测试和[真实文件导入测试](../.github/check_import.py)。另有 6 组 [Python 验证器测试](../oracle/test_verify_oracle.py)、[浏览器模块检查](../demo/smoke_test.mjs) 和 [1,344 项数值对照](conformance.md)。 |
| 8 | 发布到 Mooncakes | 已发布 [white-bear233/moonrbd@0.3.0](https://mooncakes.io/docs/white-bear233/moonrbd@0.3.0)。[包清单](https://mooncakes.io/api/v0/manifest/white-bear233/moonrbd) 列出版本、许可证和校验和。 |
| 9 | OSI 许可证与第三方声明 | 采用 [Apache-2.0](../LICENSE)（[OSI 条目](https://opensource.org/license/apache-2.0)）。[NOTICE](../NOTICE)、[第三方声明](../THIRD_PARTY_NOTICES.md) 和[浏览器分发声明](../demo/THIRD_PARTY_NOTICES.txt) 记录上游归属。 |

## 浏览器分发许可核对

打开[工作台](https://white-bear233.github.io/MoonRBD/)，点击右上角 **Licenses**。分发目录中的相对路径都从当前目录解析，本地 `demo/` 和 Pages 的 `/MoonRBD/` 采用相同布局。

- [浏览器声明](https://white-bear233.github.io/MoonRBD/THIRD_PARTY_NOTICES.txt) 包含 Go 1.26.2 两份来源文件的署名、MoonBit 标准库 NOTICE 原文、Go BSD 三项条件及免责声明、Three.js MIT 许可。浏览器 JS 文件头完整嵌入这份声明和 [Apache-2.0 全文](https://white-bear233.github.io/MoonRBD/LICENSE)。
- [检查脚本](../.github/check_notices.py) 使用当前工具链的 `lib/core/NOTICE` 比对声明。CI 依次检查仓库成品、重新构建的 JS 和拟上传的 Pages 目录。可在仓库根目录运行 `python3 .github/check_notices.py demo` 复核。
- Mooncakes 源码包不含浏览器分发目录。[打包检查](../.github/check_package.py) 单独核对源码包中的 `LICENSE`、`NOTICE` 和 `THIRD_PARTY_NOTICES.md`。

## 从仓库复现

安装 [MoonBit 工具链](https://www.moonbitlang.com/download/) 后，在仓库根目录运行。以下命令指定 Wasm-GC，不需要 Python 或 C 编译器。

```sh
moon version --all
moon update
moon fmt --check
moon check --target wasm-gc --deny-warn
moon build --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon run cmd/gravity --target wasm-gc
moon run cmd/moonrbd --target wasm-gc -- inspect --file demo/models/arm.urdf --json
moon run cmd/moonrbd --target wasm-gc -- sim --file demo/models/drop.xml --steps 90 --json
moon run cmd/moonrbd --target wasm-gc -- sim --model push_cube --solver admm --steps 80
moon run cmd/moonrbd --target wasm-gc -- audit
moon run cmd/moonrbd --target wasm-gc -- audit --corrupt
moon run cmd/moonrbd --target wasm-gc -- plan
```

| 场景 | 预期结果 | 测试依据 |
| --- | --- | --- |
| Franka 重力补偿 | 逆动力学算得力矩，正向回算的第二关节角加速度绝对值小于 `1e-10 rad/s²` | [动力学恒等式](../algo/dynamics_test.mbt) · [解析导数](../deriv/aba_deriv_test.mbt) |
| 推块仿真 | 第 10 步从分离转为静摩擦接触，第 25 步开始滑动 | [操作场景回归](../contact/manipulation_test.mbt) |
| 轨迹审计 | 原轨迹 `passed=true`，注入异常后 `passed=false`，最大穿透约 22 mm。空轨迹、单帧或时间步不一致的输入会报错 | [审计测试](../audit/auditor_test.mbt) |
| 推块规划 | 默认目标位移为 (80, 30) mm，实测末端位置误差约 7 mm | [规划测试](../planner/cem_test.mbt) |

[机械臂](../demo/models/arm.urdf) 应显示 2 个自由度、6 个可视几何体、2 个碰撞几何体和 2.3 kg 可动质量。[落球](../demo/models/drop.xml) 应在第 66 步（0.198 s）首次接触平面。[浏览器导入页](https://white-bear233.github.io/MoonRBD/#import) 可下载这两份模型，并直接打开本地副本。

三端复核时，将检查、构建和测试命令中的 `wasm-gc` 分别换成 `js` 和 `native`。JS 需要 Node.js。Native 可在 Ubuntu 中使用 GCC，也可在 Windows 中使用 MSVC。浏览器工作台的启动命令见[快速开始](../README.md#快速开始)。

## 验证发布包

在仓库根目录运行以下命令可以检查打包内容。[验证脚本](../.github/check_package.py) 用 `moon doc` 从解压后的包生成文档，提取首页代码块，在临时模块中执行并检查计算结果。

```sh
moon package
python3 .github/check_package.py
```

要验证公开安装，在仓库之外的新目录中查询并安装指定版本。

```sh
moon view white-bear233/moonrbd
moon new gravity_check
cd gravity_check
moon update
moon add white-bear233/moonrbd@0.3.0
moon tree
```

按[包使用说明](../README.mbt.md) 创建 `cmd/gravity/moon.pkg` 和 `cmd/gravity/main.mbt`。运行 `moon run cmd/gravity --target wasm-gc`，也可以将目标换成 `js` 或 `native`。

2026 年 12 月 28 日使用 `moonc 1.0.0-rc3`，在 Windows 和 Ubuntu 22.04（WSL）分别创建空缓存、未登录的独立项目。两次 `moon tree` 均显示注册表依赖 `white-bear233/moonrbd@0.3.0` 和 `moonbitlang/x@0.5.10`。两次下载的 74 个文件均与发布包逐字节一致。注册表公布的 SHA-256 与本地归档相符，为 `7b66f2abc77bfc80e8620dfa729bab4e7c201febf29fe7627dcdd86786a2c6f1`。

Windows 的 JS、Wasm-GC 和 Ubuntu 的 Native 均通过了以下检查。

| 从已安装包执行的检查 | 三端实测结果 |
| --- | --- |
| 提取包内 README 的两个代码块，运行重力补偿示例 | `J2 = -47.161908969677256 N·m`，`a2 = -1.754348843282647e-14 rad/s²` |
| 用包内 CLI 读取仓库中的 [arm.urdf](../demo/models/arm.urdf) | 2 个自由度，可动质量 2.3 kg |
| 用包内 CLI 对 [drop.xml](../demo/models/drop.xml) 仿真 90 步 | 第 66 步（0.198 s）出现首次接触 `MakeContact` |

## 测试覆盖情况

在全新检出的 [5aae45c](https://github.com/white-bear233/MoonRBD/tree/5aae45c) 源码上，使用 `moonc 1.0.0-rc3` 执行以下命令。

```sh
moon test --target wasm-gc --enable-coverage
moon coverage report -f full_summary
```

53 项 MoonBit 测试命中 **4,032 / 4,874** 个覆盖点（82.7%）。统计包含示例程序入口，不含单独运行示例、Node.js 或 Python 数值对照产生的执行记录。

| 代码 | 命中 / 总数 |
| --- | ---: |
| [窄相碰撞](../contact/narrowphase.mbt) | 279 / 288 |
| [凸体支撑与多面体扩展](../contact/convex.mbt) | 159 / 166 |
| [球与有限圆柱](../contact/cylinder.mbt) | 25 / 25 |
| [刚体正向动力学](../algo/aba.mbt) | 82 / 84 |
| [轨迹审计](../audit/auditor.mbt) | 240 / 249 |
| [MJCF 解析](../parser/mjcf.mbt) | 387 / 568 |

[碰撞随机测试](../contact/geometry_wbtest.mbt)覆盖 720 组输入。种子 1227 生成 240 组刚体变换下的球与圆柱距离，种子 2026 检查 25 种有序组合各 8 组相交和 8 组分离，种子 811 生成 80 组平行圆柱距离。另有细盒交叉、圆柱端盖、斜面和胶囊采样间隙的回归用例。

## 验证边界

- [数值对照](../cmd/oracle_dump/main.mbt)为每个模型选取 16 组可复现状态。3 套 URDF 模型各对照 Pinocchio 的 24 项结果，2 套 MJCF 模型各对照 MuJoCo 的 6 项结果，合计 1,344 项。MuJoCo 对照时关闭约束，接触模式与摩擦锥求解另由 [MoonBit 操作场景测试](../contact/manipulation_test.mbt)验证。
- 内置机器人用于算法示例。解析器覆盖[测试中的 URDF 和 MJCF 元素](../parser/parser_test.mbt)，外部网格使用按比例缩放的 0.1 m 立方体占位。模型须提前展开外部引用。凸体通用路径返回近似单点接触，未实现连续碰撞检测。
- 工作台使用 MoonBit 编译的 JS 模块。自定义审计接受 `push_cube` 轨迹，至少需要两帧，时间单位为秒。上传样例没有参考接触标签，模式准确率显示为 `N/A`。
