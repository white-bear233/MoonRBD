# 第三方软件声明与参考资料（Third-Party Notices & References）

## 1. 浏览器编译分发产物包含的第三方组件

[浏览器计算内核](https://white-bear233.github.io/MoonRBD/moonrbd_core.mjs) 由 [demo_bridge](https://github.com/white-bear233/MoonRBD/tree/main/demo_bridge) 编译生成，静态包含 [MoonBit 标准库](https://github.com/moonbitlang/core) 的部分代码。`internal/strconv` 的 Eisel–Lemire 浮点解析实现和十次幂查找表源自 Go 1.26.2，适用 [Go 的 BSD-3-Clause 许可](https://github.com/golang/go/blob/go1.26.2/LICENSE)。

- [src/internal/strconv/atofeisel.go](https://github.com/golang/go/blob/go1.26.2/src/internal/strconv/atofeisel.go) · Copyright 2020 The Go Authors. All rights reserved.
- [src/internal/strconv/pow10tab.go](https://github.com/golang/go/blob/go1.26.2/src/internal/strconv/pow10tab.go) · Copyright 2025 The Go Authors. All rights reserved.

两条文件署名列在上游原文之外。[NOTICE](./NOTICE) 和[浏览器分发声明](https://white-bear233.github.io/MoonRBD/THIRD_PARTY_NOTICES.txt) 均保留了完整的上游 NOTICE，包含 Go 版权、三项条件与免责声明。[构建脚本](https://github.com/white-bear233/MoonRBD/blob/main/demo/bundle.mjs) 将浏览器分发声明与 Apache-2.0 许可全文嵌入 JS 文件头。

### 1.1 MoonBit Standard Library (`moonbitlang/core`) — Apache-2.0

- Copyright 2025–2026 International Digital Economy Academy (<https://www.idea.edu.cn/>)
- License: Apache License, Version 2.0（全文见 [`LICENSE`](./LICENSE)）

以下为 `moonbitlang/core` 上游 `NOTICE` 原文（含 Go BSD-3-Clause 声明及其他上游归属）：

```text
This product includes software developed at
International Digital Economy Academy (https://www.idea.edu.cn/).

File double/exp.mbt, double/pow_nonjs.mbt is adapted from v8 (https://v8.dev), which is adapted from fdlibm (http://www.netlib.org/fdlibm).

File `math/hypot.mbt` is adapted from fdlibm `e_hypot.c`.

License from fdlibm:
Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.
Developed at SunSoft, a Sun Microsystems, Inc. business.
Permission to use, copy, modify, and distribute this
software is freely granted, provided that this notice
is preserved.

License from v8:
The original source code covered by the above license above has been
modified significantly by Google Inc.
Copyright 2016, the V8 project authors. All rights reserved.
Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

    * Redistributions of source code must retain the above copyright
      notice, this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above
      copyright notice, this list of conditions and the following
      disclaimer in the documentation and/or other materials provided
      with the distribution.
    * Neither the name of Google Inc. nor the names of its
      contributors may be used to endorse or promote products derived
      from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

Files `random/random.mbt`, `random/pcg.mbt`, and `random/pcg_test.mbt` are
adapted from Golang's [`math/rand/v2`](https://pkg.go.dev/math/rand/v2) package
(including `src/math/rand/v2/pcg.go` and `src/math/rand/v2/pcg_test.go`,
Copyright 2023 The Go Authors. All rights reserved.).

Files `internal/strconv/strconv_eisel_lemire.mbt` and
`internal/strconv/strconv_eisel_lemire_table.mbt` are adapted from Go 1.26.2's
`internal/strconv/atofeisel.go` and generated `internal/strconv/pow10tab.go`.

Files `bigint/arith_wide.mbt` and `bigint/bigint_wide.mbt` are adapted from
Go's `math/big` package, specifically `src/math/big/arith.go`,
`src/math/big/nat.go`, `src/math/big/natmul.go`, and
`src/math/big/natdiv.go`.

Files `hash/crc64/crc64.mbt` and `hash/crc64/crc64_test.mbt` are adapted from
Go's `hash/crc64` package (`src/hash/crc64/crc64.go` and
`src/hash/crc64/crc64_test.go`).

Files `hash/fnv/fnv.mbt` and `hash/fnv/fnv_test.mbt` are adapted from
Go's `hash/fnv` package (`src/hash/fnv/fnv.go` and
`src/hash/fnv/fnv_test.go`, Copyright 2011 The Go Authors).

Files `hash/maphash/maphash.mbt`, `hash/maphash/maphash_test.mbt`, and
`hash/maphash/maphash_wbtest.mbt` are adapted from Go's `hash/maphash` and
`runtime` packages (`src/hash/maphash/maphash.go`,
`src/hash/maphash/maphash_test.go`, Copyright 2019 The Go Authors;
`src/hash/maphash/maphash_purego.go`, Copyright 2023 The Go Authors;
`src/runtime/hash64.go`, Copyright 2014 The Go Authors).

File `encoding/csv/csv_test.mbt` includes test vectors adapted from Go's
`encoding/csv` package (`src/encoding/csv/reader_test.go` and
`src/encoding/csv/writer_test.go`, Copyright 2011 The Go Authors).

Files `encoding/html/entity_table_gen.mbt`, `encoding/html/html.mbt`,
`encoding/html/html_test.mbt`, and `encoding/html/html_bench_test.mbt` are
adapted from Go's `html` package (`src/html/entity.go`, `src/html/escape.go`,
Copyright 2010 The Go Authors; `src/html/escape_test.go`, Copyright 2013 The Go
Authors).

Files `mime/mime_test.mbt` and `mime/mime_wbtest.mbt` include test vectors
adapted from Go's `mime` package (`src/mime/mediatype_test.go`, Copyright
2010 The Go Authors), and the `mime` package follows the semantics of Go's
`mime` package (`src/mime/mediatype.go` and `src/mime/grammar.go`, Copyright
2010 The Go Authors; `src/mime/encodedword.go`, Copyright 2015 The Go
Authors).

Files `encoding/pem/pem.mbt`, `encoding/pem/pem_test.mbt`, and
`encoding/pem/pem_wbtest.mbt` are adapted from Go's `encoding/pem` package
(`src/encoding/pem/pem.go` and `src/encoding/pem/pem_test.go`, Copyright 2009
The Go Authors).

Files `math/complex/complex.mbt`, `math/complex/elem.mbt`,
`math/complex/trig.mbt`, `math/complex/invtrig.mbt`, and
`math/complex/complex_test.mbt` include algorithms and test vectors adapted from
Go's `math/cmplx` and `runtime` packages (`src/math/cmplx/*.go` and
`src/runtime/complex.go`, Copyright 2010 The Go Authors; with complex
elementary function formulas originally from the Cephes Math Library Release
2.8, Copyright 1984, 1987, 1989, 1992, 2000 by Stephen L. Moshier, freely
redistributable without warranty).

File `net/url/url_test.mbt` includes test vectors adapted from Go's `net/url`
package (`src/net/url/url_test.go`, Copyright 2009 The Go Authors).

License from Golang:
Copyright 2009 The Go Authors.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are
met:

   * Redistributions of source code must retain the above copyright
notice, this list of conditions and the following disclaimer.
   * Redistributions in binary form must reproduce the above
copyright notice, this list of conditions and the following disclaimer
in the documentation and/or other materials provided with the
distribution.
   * Neither the name of Google LLC nor the names of its
contributors may be used to endorse or promote products derived from
this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
"AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
(INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

File `float/exp.mbt`, `float/log.mbt`, `double/mod_nonjs.mbt` and `double/scalbn.mbt` is adapted from
[musl](https://www.musl-libc.org/). Specifically:

- `float/log.mbt` is adapted from `src/math/logf.c`, `src/math/logf_data.h`,
  and `src/math/logf_data.c`.
- `float/exp.mbt` is adapted from `src/math/expf.c`, `src/math/exp2f_data.h`,
  and `src/math/exp2f_data.c`.
- `double/mod_nonjs.mbt` is adapted from `src/math/fmod.c`.
- `double/scalbn.mbt` is adapted from `src/math/scalbn.c`.
- `math/hyperbolic.mbt` is adapted from `src/math/sinh.c`, `src/math/cosh.c`,
`src/math/tanh.c`, `src/math/asinh.c`, `src/math/acosh.c`, and `src/math/atanh.c`.
- The scaling in `math/hypot.mbt` is adapted from `src/math/hypot.c`.
- `builtin/double_fma_soft.mbt` is adapted from `src/math/fma.c`.

`float/log.mbt` and `float/exp.mbt` files are Copyright (c) 2017-2018 Arm Limited and licensed under the MIT
license.

`math/hypot.mbt` and `builtin/double_fma_soft.mbt` include code Copyright (c)
2005-2020 Rich Felker, et al., licensed under the MIT license.

Here is a copy of MIT license:

Copyright (c) 2017-2018 Arm Limited.
Copyright (c) 2005-2020 Rich Felker, et al.

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the “Software”), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED “AS IS”, WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

`double/mod_nonjs.mbt`, `double/scalbn.mbt`, `math/algebraic.mbt`,
`math/log.mbt` and `math/pow.mbt` are licensed under the following license:

Copyright (C) 1993 by Sun Microsystems, Inc. All rights reserved.

Developed at SunPro, a Sun Microsystems, Inc. business.
Permission to use, copy, modify, and distribute this
software is freely granted, provided that this notice
is preserved.

Copyright (c) 1992-2026 The FreeBSD Project.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions
are met:
1. Redistributions of source code must retain the above copyright
   notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright
   notice, this list of conditions and the following disclaimer in the
   documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE AUTHOR AND CONTRIBUTORS ``AS IS'' AND
ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
ARE DISCLAIMED.  IN NO EVENT SHALL THE AUTHOR OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS
OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT
LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY
OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF
SUCH DAMAGE.

The Shift-DFA in `async/websocket/utf8_dfa.mbt` is adapted from Orson Peters's
“A Better UTF-8 Automaton” (https://orlp.net/blog/utf8-dfa/). The MoonBit
adaptation integrates the DFA with the WebSocket streaming validator.

Zlib license (https://orlp.net/):
Copyright (c) 2024 Orson Peters

This software is provided 'as-is', without any express or implied warranty. In
no event will the authors be held liable for any damages arising from the use of
this software.

Permission is granted to anyone to use this software for any purpose, including
commercial applications, and to alter it and redistribute it freely, subject to
the following restrictions:

 1. The origin of this software must not be misrepresented; you must not claim
    that you wrote the original software. If you use this software in a product,
    an acknowledgment in the product documentation would be appreciated but is
    not required.

 2. Altered source versions must be plainly marked as such, and must not be
    misrepresented as being the original software.

 3. This notice may not be removed or altered from any source distribution.
```

### 1.2 Three.js

- [工作台](https://white-bear233.github.io/MoonRBD/) 本地运行时通过 jsDelivr 加载 Three.js (`three@0.170.0`，MIT License，Copyright © 2010–2024 three.js authors)。[部署脚本](https://github.com/white-bear233/MoonRBD/blob/main/.github/pages.sh) 将 Three.js、OrbitControls 和 [MIT 许可全文](https://white-bear233.github.io/MoonRBD/vendor/THREE-LICENSE.txt) 一同放入站点的 `vendor/` 目录。

### 1.3 命令行文件读取

命令行入口使用 [moonbitlang/x/fs](https://github.com/moonbitlang/x/tree/main/fs)（Apache-2.0）读取本地 XML 文件。模型解析器、计算内核和浏览器模块均不导入该文件系统包。

## 2. 学术文献与格式规范参考（算法独立实现）

MoonRBD 的多体动力学、解析导数、接触力学与 XML/URDF/MJCF 解析器均由纯 MoonBit 独立编写，不复制任何上游源码；算法约定与规范参考以下文献和项目：

- 空间代数与递归动力学算法：Roy Featherstone, *Rigid Body Dynamics Algorithms*（[作者资料](https://royfeatherstone.org/spatial/)）
- 六维空间排列、帧雅可比与解析动力学导数约定：[Pinocchio](https://github.com/stack-of-tasks/pinocchio)（BSD-2-Clause）、J. Carpentier & N. Mansard, *Analytical Derivatives of Rigid Body Dynamics Algorithms* (RSS 2018)、S. Echeandia & P. M. Wensing (2021)
- 3D 库仑摩擦锥互补与 ADMM 求解：G. De Saxcé & Z.-Q. Feng (1998)、V. Acary & B. Brogliato (2008)、J. Carpentier et al. (RSS 2024)
- 机器人描述格式规范：[URDF 1.0](https://wiki.ros.org/urdf/XML) · [MuJoCo MJCF](https://mujoco.readthedocs.io/en/stable/XMLreference.html)（MuJoCo 使用 Apache-2.0，仅在开发期与 CI 中作为外部 Python 对拍基准）
