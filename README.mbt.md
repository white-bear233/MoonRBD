# MoonRBD

MoonRBD 是纯 MoonBit 机器人多体动力学库，支持 Native、JavaScript 和 Wasm-GC。计算内核只依赖标准库。

[在线工作台](https://white-bear233.github.io/MoonRBD/) · [导入自己的模型](https://white-bear233.github.io/MoonRBD/#import) · [命令行示例](https://github.com/white-bear233/MoonRBD#按任务查找-api) · [数值验证](https://github.com/white-bear233/MoonRBD/blob/main/docs/conformance.md)

## 计算机械臂的重力补偿力矩

安装 [MoonBit](https://www.moonbitlang.com/download/) 后，在已有模块的根目录执行以下命令。推荐使用 `moonc 1.0.0-rc3` 或更新版本。

```sh
moon update
moon add white-bear233/moonrbd@0.3.0
```

新建 `cmd/gravity/moon.pkg`，导入三个子包。

```moonbit nocheck
import {
  "white-bear233/moonrbd/algo",
  "white-bear233/moonrbd/fixtures",
  "white-bear233/moonrbd/parser",
}

pkgtype(kind: "executable")
```

新建 `cmd/gravity/main.mbt`。下面用简化的 Franka Panda 模型计算静止时所需的力矩，再把它代入正向动力学，检查手臂能否保持静止。

```moonbit nocheck
///|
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

运行 `moon run cmd/gravity --target wasm-gc`。第二关节的补偿力矩约为 **−47.16 N·m**，回算角加速度接近 **0 rad/s²**。

## 使用自己的模型

v0.3.0 新增的 `@parser.parse_model(xml)` 接收完整 XML 字符串，按根节点识别格式，返回模型和格式名（`URDF` 或 `MJCF`）。替换示例中的模型后，请按关节顺序调整 `q`。外部引用需要提前展开，网格使用按比例缩放的盒子占位。

也可以在[在线工作台](https://white-bear233.github.io/MoonRBD/#import)直接打开文件，或克隆仓库后用 [CLI](https://github.com/white-bear233/MoonRBD#导入自己的-urdf-或-mjcf) 运行 `inspect`、`dynamics` 和 `sim`。

## 其他入口

- `parser` 和 `model` 读取 URDF、MJCF，并管理关节与坐标系。
- `algo` 和 `deriv` 计算动力学、雅可比和解析导数。
- `contact` 求解多点摩擦接触并记录接触模式变化。
- `audit` 检查轨迹穿透、动力学残差和摩擦约束。`planner` 提供推块规划示例。

[Apache-2.0](https://github.com/white-bear233/MoonRBD/blob/main/LICENSE) · [第三方声明](https://github.com/white-bear233/MoonRBD/blob/main/THIRD_PARTY_NOTICES.md)
