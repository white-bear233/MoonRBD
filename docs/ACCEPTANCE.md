# MoonRBD · 2026 年 12 月月赛验收

验收以 **2026 年 12 月 31 日 23:59** 的 GitHub 仓库快照为准。下表列出 v0.2.0 的复核入口。[已通过的 CI 运行](https://github.com/white-bear233/MoonRBD/actions/runs/52077220666) 记录了三端构建、测试、示例与独立数值验证。[最新运行](https://github.com/white-bear233/MoonRBD/actions/workflows/ci.yml) 可按提交号查询。

| # | 验收要求 | 复核方式 |
| --- | --- | --- |
| 1 | 主语言与编译器 | 动力学、接触、规划和审计内核均由 MoonBit 实现。`moon version --all` 可查看编译器版本，[CI](../.github/workflows/ci.yml) 要求 `moonc ≥ 1.0.0-rc3`。 |
| 2 | 仓库公开、提交清晰 | [公开仓库](https://github.com/white-bear233/MoonRBD) · [main 提交历史](https://github.com/white-bear233/MoonRBD/commits/main/) |
| 3 | 源代码结构与核心功能 | [模型](../model/)与[解析](../parser/) → [动力学](../algo/)与[导数](../deriv/) → [接触](../contact/) → [审计](../audit/)与[规划](../planner/)。下方命令覆盖各层。 |
| 4 | 目标、安装、用法与示例 | [README](../README.md#快速开始) 提供源码运行步骤、示例输出、四个工作台场景和 API 索引。[包使用说明](../MOONCAKES.md) 给出独立项目用法。 |
| 5 | CI 检查、构建与测试 | [工作流](../.github/workflows/ci.yml) 对 Native、JS、Wasm-GC 逐一执行 `moon check`、`moon build`、`moon test`，均启用 `--deny-warn`。 |
| 6 | 至少一个可运行示例 | [重力补偿](../cmd/gravity/main.mbt) 可直接运行，预期第二关节力矩约为 −47.16 N·m。 |
| 7 | 核心路径测试 | 每个后端运行 45 项 MoonBit 测试。另有 5 组 [Python 验证器测试](../oracle/test_verify_oracle.py)、[浏览器模块检查](../demo/smoke_test.mjs) 和 [84 项数值对照](conformance.md)。 |
| 8 | 发布到 Mooncakes | **待正式发布**。`moon publish --dry-run` 已通过，[独立项目](../.github/check_package.py) 从解压后的包运行了示例。公开发布仍需按下方步骤复核。 |
| 9 | OSI 许可证与第三方声明 | 采用 [Apache-2.0](../LICENSE)（[OSI 条目](https://opensource.org/license/apache-2.0)）。[NOTICE](../NOTICE)、[第三方声明](../THIRD_PARTY_NOTICES.md) 和[浏览器分发声明](../demo/THIRD_PARTY_NOTICES.txt) 记录上游归属。 |

## 从仓库复现

安装 [MoonBit 工具链](https://www.moonbitlang.com/download/) 后，在仓库根目录运行。以下命令指定 Wasm-GC，不需要 Python 或 C 编译器。

```sh
moon version --all
moon fmt --check
moon check --target wasm-gc --deny-warn
moon build --target wasm-gc --deny-warn
moon test --target wasm-gc --deny-warn
moon run cmd/gravity --target wasm-gc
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

三端复核时，将检查、构建和测试命令中的 `wasm-gc` 分别换成 `js` 和 `native`。JS 需要 Node.js。Native 可在 Ubuntu 中使用 GCC，也可在 Windows 中使用 MSVC。浏览器工作台的启动命令见[快速开始](../README.md#快速开始)。

## 验证发布包

要在本地检查实际打包内容，可用 Python 3.11 运行以下命令。脚本在临时目录创建独立模块，提取包内说明的代码块并检查计算结果。

```sh
moon package
python3 .github/check_package.py
```

公开发布后，在全新目录中查询并安装指定版本，再按[包使用说明](../MOONCAKES.md) 创建 `cmd/gravity`，运行 `moon run cmd/gravity --target wasm-gc`。

```sh
moon view white-bear233/moonrbd
moon new gravity_check
cd gravity_check
moon update
moon add white-bear233/moonrbd@0.2.0
```

## 验证边界

- 3 套 URDF 模型各对照 Pinocchio 的 24 项结果，2 套 MJCF 模型各对照 MuJoCo 的 6 项结果，合计 84 项。接触模式、摩擦锥求解和审计另由 MoonBit 测试覆盖。
- 内置机器人用于算法示例。解析器覆盖[测试中的 URDF 和 MJCF 元素](../parser/parser_test.mbt)，网格碰撞采用包围盒近似。
- 工作台使用 MoonBit 编译的 JS 模块。自定义审计接受 `push_cube` 轨迹，至少需要两帧，时间单位为秒。上传样例没有参考接触标签，模式准确率显示为 `N/A`。
