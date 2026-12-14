# MoonRBD 上游数值差分兼容性报告

自动对拍阈值：`< 1.0e-10`（双精度最大绝对误差）。

| 基准模型 | 对拍上游 | 覆盖算子数 | 最大误差项 | 最大绝对误差 | 状态 |
|---|---|---:|---|---:|---|
| `push_cube` | MuJoCo 4.1.0 | 6 | `rnea_tau` | `8.882e-16` | PASS |
| `peg_in_hole` | MuJoCo 4.1.0 | 6 | `rnea_tau` | `1.776e-15` | PASS |

## `push_cube` vs MuJoCo 4.1.0

| 算子 | 最大绝对误差 |
|---|---:|
| `total_mass` | `0.000e+00` |
| `com` | `0.000e+00` |
| `frame_pos` | `2.776e-17` |
| `mass_matrix` | `5.551e-17` |
| `rnea_tau` | `8.882e-16` |
| `ke` | `0.000e+00` |

## `peg_in_hole` vs MuJoCo 4.1.0

| 算子 | 最大绝对误差 |
|---|---:|
| `total_mass` | `0.000e+00` |
| `com` | `0.000e+00` |
| `frame_pos` | `0.000e+00` |
| `mass_matrix` | `1.110e-16` |
| `rnea_tau` | `1.776e-15` |
| `ke` | `2.776e-17` |
