/*!
 * MoonRBD Browser Core (`demo/moonrbd_core.mjs`)
 * Copyright 2026 MoonRBD Contributors (https://github.com/white-bear233/MoonRBD)
 * Licensed under the Apache License, Version 2.0 (see ../LICENSE).
 *
 * This compiled JavaScript bundle statically includes portions of the MoonBit
 * Standard Library (`moonbitlang/core`, Apache License 2.0):
 *   This product includes software developed at
 *   International Digital Economy Academy (https://www.idea.edu.cn/).
 *   Copyright 2025-2026 International Digital Economy Academy.
 *
 * Bundled `moonbitlang/core` includes `internal/strconv/strconv_eisel_lemire.mbt`
 * and `internal/strconv/strconv_eisel_lemire_table.mbt`, adapted from Go 1.26.2's
 * `internal/strconv/atofeisel.go` and generated `internal/strconv/pow10tab.go`:
 *
 *   Copyright 2009 The Go Authors.
 *
 *   Redistribution and use in source and binary forms, with or without
 *   modification, are permitted provided that the following conditions are
 *   met:
 *
 *      * Redistributions of source code must retain the above copyright
 *   notice, this list of conditions and the following disclaimer.
 *      * Redistributions in binary form must reproduce the above
 *   copyright notice, this list of conditions and the following disclaimer
 *   in the documentation and/or other materials provided with the
 *   distribution.
 *      * Neither the name of Google LLC nor the names of its
 *   contributors may be used to endorse or promote products derived from
 *   this software without specific prior written permission.
 *
 *   THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS
 *   "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT
 *   LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR
 *   A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT
 *   OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
 *   SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT
 *   LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE,
 *   DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY
 *   THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 *   (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
 *   OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 *
 * For the complete upstream `moonbitlang/core` NOTICE and all third-party
 * notices, see `./THIRD_PARTY_NOTICES.txt`, `../NOTICE`, and
 * `../THIRD_PARTY_NOTICES.md`.
 */

var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TP315white_2dbear2337moonrbd4math4Quat(param0, param1, param2, param3) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
  this.w = param3;
}
function _M0TP315white_2dbear2337moonrbd5model13JointDynamics(param0, param1, param2) {
  this.damping = param0;
  this.friction = param1;
  this.armature = param2;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd7contact8PairMode(param0, param1, param2) {
  this.geom_a = param0;
  this.geom_b = param1;
  this.mode = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 6;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 5;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 4;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 3;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 2;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 1;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGOUddERPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOUddERPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGOUddERPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGOUddERPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPB7FailureE2Ok.prototype.$tag = 1;
function _M0TPB4IterGUssEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd6parser4NodeE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGNRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGNRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGNRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGNRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGARP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGARP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGARP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGARP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math7InertiaE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGdE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP315white_2dbear2337moonrbd6parser4NodeE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB3MapGssEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsUddddEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGssEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsRP315white_2dbear2337moonrbd6parser4NodeEE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd4math4Vec3(param0, param1, param2) {
  this.x = param0;
  this.y = param1;
  this.z = param2;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd4math4Mat3(param0, param1, param2) {
  this.row0 = param0;
  this.row1 = param1;
  this.row2 = param2;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4QuatE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd4math3SE3(param0, param1) {
  this.p = param0;
  this.r = param1;
}
function _M0TP315white_2dbear2337moonrbd4math6Motion(param0, param1) {
  this.linear = param0;
  this.angular = param1;
}
function _M0TP315white_2dbear2337moonrbd4math5Force(param0, param1) {
  this.f = param0;
  this.tau = param1;
}
function _M0TP315white_2dbear2337moonrbd4math8DenseMat(param0, param1, param2) {
  this.rows = param0;
  this.cols = param1;
  this.entries = param2;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd4math7Inertia(param0, param1, param2) {
  this.mass = param0;
  this.com = param1;
  this.central = param2;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math12TreeCholeskyRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math12TreeCholeskyRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math12TreeCholeskyRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math12TreeCholeskyRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd4math12TreeCholesky(param0, param1, param2, param3) {
  this.n = param0;
  this.parents = param1;
  this.l = param2;
  this.d = param3;
}
function _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUddERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUddERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUddERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUddERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd5model10JointLimit(param0, param1, param2, param3) {
  this.lower = param0;
  this.upper = param1;
  this.effort = param2;
  this.velocity = param3;
}
function _M0TP315white_2dbear2337moonrbd5model15ContactMaterial(param0, param1, param2, param3, param4, param5) {
  this.friction = param0;
  this.condim = param1;
  this.contype = param2;
  this.conaffinity = param3;
  this.solref = param4;
  this.solimp = param5;
}
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed() {}
_M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed.prototype.$tag = 0;
var _M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed__ = new _M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed();
function _M0DTP315white_2dbear2337moonrbd5model9JointType8Revolute(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model9JointType8Revolute.prototype.$tag = 1;
function _M0DTP315white_2dbear2337moonrbd5model9JointType9Prismatic(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model9JointType9Prismatic.prototype.$tag = 2;
function _M0DTP315white_2dbear2337moonrbd5model9JointType6Planar() {}
_M0DTP315white_2dbear2337moonrbd5model9JointType6Planar.prototype.$tag = 3;
var _M0DTP315white_2dbear2337moonrbd5model9JointType6Planar__ = new _M0DTP315white_2dbear2337moonrbd5model9JointType6Planar();
function _M0DTP315white_2dbear2337moonrbd5model9JointType9Spherical() {}
_M0DTP315white_2dbear2337moonrbd5model9JointType9Spherical.prototype.$tag = 4;
var _M0DTP315white_2dbear2337moonrbd5model9JointType9Spherical__ = new _M0DTP315white_2dbear2337moonrbd5model9JointType9Spherical();
function _M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer() {}
_M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer.prototype.$tag = 5;
var _M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer__ = new _M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer();
function _M0TP315white_2dbear2337moonrbd5model5Joint(param0, param1, param2, param3) {
  this.body = param0;
  this.iq = param1;
  this.iv = param2;
  this.width = param3;
}
function _M0TP315white_2dbear2337moonrbd5model4Body(param0, param1, param2, param3, param4) {
  this.name = param0;
  this.parent = param1;
  this.joint = param2;
  this.placement = param3;
  this.inertia = param4;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model10JointLimitE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model13JointDynamicsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model5FrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd5model5Frame(param0, param1, param2, param3) {
  this.name = param0;
  this.parent_joint = param1;
  this.placement = param2;
  this.kind = param3;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model14GeometryObjectE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd5model14GeometryObject(param0, param1, param2, param3, param4, param5, param6) {
  this.name = param0;
  this.parent_joint = param1;
  this.placement = param2;
  this.shape = param3;
  this.role = param4;
  this.material = param5;
  this.rgba = param6;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5ModelRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5ModelRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5ModelRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5ModelRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd5model5Model(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.joints = param0;
  this.nq = param1;
  this.nv = param2;
  this.dof_parents = param3;
  this.frames = param4;
  this.limits = param5;
  this.dynamics = param6;
  this.geoms = param7;
  this.actuators = param8;
  this.gravity = param9;
  this.timestep = param10;
}
function _M0TPB9ArrayViewGiE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model5FrameE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model14GeometryObjectE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model12ActuatorSpecE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model10JointLimitE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model12ActuatorSpecE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd5model4Data(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.world = param0;
  this.relative = param1;
  this.velocity = param2;
  this.acceleration = param3;
  this.frame_world = param4;
  this.forces = param5;
  this.composite_inertia = param6;
  this.tau = param7;
  this.qdd = param8;
  this.mass = param9;
  this.jacobian = param10;
}
function _M0DTPC16result6ResultGuRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math5ForceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math8DenseMatE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGUdRP315white_2dbear2337moonrbd4math4Vec3ERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdRP315white_2dbear2337moonrbd4math4Vec3ERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdRP315white_2dbear2337moonrbd4math4Vec3ERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdRP315white_2dbear2337moonrbd4math4Vec3ERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGRPB5ArrayGdEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4algo11EliminationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd4algo11Elimination(param0, param1, param2) {
  this.u_matrix = param0;
  this.factor = param1;
  this.effort = param2;
}
function _M0TP315white_2dbear2337moonrbd7contact12SolverConfig(param0, param1, param2, param3, param4, param5) {
  this.solver = param0;
  this.max_iters = param1;
  this.tol = param2;
  this.rho = param3;
  this.omega = param4;
  this.warm_start = param5;
}
function _M0TP315white_2dbear2337moonrbd7contact10StepConfig(param0, param1, param2, param3, param4, param5) {
  this.solver = param0;
  this.margin = param1;
  this.baumgarte = param2;
  this.compliance = param3;
  this.gravity = param4;
  this.clamp_limits = param5;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGUiiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact16ContactModeEventE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd7contact16ContactModeEvent(param0, param1, param2, param3, param4, param5, param6) {
  this.step = param0;
  this.time = param1;
  this.geom_a = param2;
  this.geom_b = param3;
  this.kind = param4;
  this.from_mode = param5;
  this.to_mode = param6;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact14ContactProblemRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact14ContactProblemRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact14ContactProblemRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact14ContactProblemRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd7contact14ContactProblem(param0, param1, param2, param3, param4, param5) {
  this.contacts = param0;
  this.jc = param1;
  this.delassus = param2;
  this.v_free = param3;
  this.v_free_gen = param4;
  this.minv = param5;
}
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape5Plane(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape5Plane.prototype.$tag = 0;
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape6Sphere(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape6Sphere.prototype.$tag = 1;
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape3Box(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape3Box.prototype.$tag = 2;
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape7Capsule(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape7Capsule.prototype.$tag = 3;
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape8Cylinder(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape8Cylinder.prototype.$tag = 4;
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape9Ellipsoid(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape9Ellipsoid.prototype.$tag = 5;
function _M0DTP315white_2dbear2337moonrbd5model13GeometryShape4Mesh(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP315white_2dbear2337moonrbd5model13GeometryShape4Mesh.prototype.$tag = 6;
function _M0TP315white_2dbear2337moonrbd7contact12ContactPoint(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.geom_a = param0;
  this.geom_b = param1;
  this.body_a = param2;
  this.body_b = param3;
  this.point = param4;
  this.normal = param5;
  this.tangent1 = param6;
  this.tangent2 = param7;
  this.signed_distance = param8;
  this.mu = param9;
  this.compliance = param10;
}
function _M0TP315white_2dbear2337moonrbd7contact7Witness(param0, param1) {
  this.delta = param0;
  this.mid = param1;
}
function _M0TP315white_2dbear2337moonrbd7contact4Face(param0, param1, param2, param3, param4, param5) {
  this.i = param0;
  this.j = param1;
  this.k = param2;
  this.normal = param3;
  this.height = param4;
  this.nearest = param5;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact7WitnessE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGRPB5ArrayGRP315white_2dbear2337moonrbd7contact4FaceEE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact4FaceE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math3SE3E(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd7contact20MultiContactSolution(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.impulses = param0;
  this.impulse_vec = param1;
  this.velocities = param2;
  this.modes = param3;
  this.iterations = param4;
  this.primal_residual = param5;
  this.dual_residual = param6;
  this.kkt_residual = param7;
  this.converged = param8;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGURPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3ERPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeEdERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3ERPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeEdERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3ERPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeEdERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3ERPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeEdERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact10StepResultRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact10StepResultRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact10StepResultRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact10StepResultRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd7contact10StepResult(param0, param1, param2, param3, param4, param5, param6) {
  this.q_next = param0;
  this.v_next = param1;
  this.contacts = param2;
  this.solution = param3;
  this.pair_modes = param4;
  this.events = param5;
  this.max_penetration = param6;
}
function _M0TP315white_2dbear2337moonrbd5audit11AuditConfig(param0, param1, param2, param3, param4) {
  this.step_config = param0;
  this.penetration_tol = param1;
  this.dynamics_residual_tol = param2;
  this.cone_violation_tol = param3;
  this.kinematic_tol = param4;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5audit10FrameAuditE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd5audit10FrameAudit(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12) {
  this.step = param0;
  this.time = param1;
  this.contact_count = param2;
  this.penetration_depth = param3;
  this.kinematic_error = param4;
  this.dynamics_residual = param5;
  this.friction_violation = param6;
  this.tensile_violation = param7;
  this.phantom_force = param8;
  this.physics_passed = param9;
  this.mode_matches = param10;
  this.phys_modes = param11;
  this.events = param12;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5audit11AuditReportRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5audit11AuditReportRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5audit11AuditReportRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5audit11AuditReportRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd5audit11AuditReport(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11, param12, param13, param14, param15, param16) {
  this.frame_count = param0;
  this.dt = param1;
  this.frames = param2;
  this.max_penetration = param3;
  this.cumulative_penetration = param4;
  this.max_kinematic_error = param5;
  this.max_dynamics_residual = param6;
  this.mean_dynamics_residual = param7;
  this.max_friction_violation = param8;
  this.max_tensile_violation = param9;
  this.max_phantom_force = param10;
  this.mode_checked_frames = param11;
  this.mode_accuracy = param12;
  this.mode_edit_distance = param13;
  this.event_count = param14;
  this.physics_score = param15;
  this.passed = param16;
}
function _M0DTPC16result6ResultGcRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd6parser6Reader(param0, param1, param2) {
  this.chars = param0;
  this.i = param1;
  this.line = param2;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd6parser4Node(param0, param1, param2, param3, param4, param5) {
  this.name = param0;
  this.line = param1;
  this.path = param2;
  this.attrs = param3;
  this.children = param4;
  this.text = param5;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model10JointLimitRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model10JointLimitRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model10JointLimitRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model10JointLimitRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUddddERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUddddERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUddddERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUddddERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsUddddEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRP315white_2dbear2337moonrbd6parser4NodeEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model4BodyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd6parser14MjDefaultClass(param0) {
  this.tags = param0;
}
function _M0TPB9ArrayViewGUsRPB3MapGssEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser10MjCompilerRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser10MjCompilerRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser10MjCompilerRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser10MjCompilerRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP315white_2dbear2337moonrbd6parser10MjCompiler(param0, param1, param2, param3, param4) {
  this.angle_scale = param0;
  this.eulerseq = param1;
  this.global_coords = param2;
  this.inertia_from_geom = param3;
  this.autolimits = param4;
}
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model15ContactMaterialRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model15ContactMaterialRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model15ContactMaterialRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model15ContactMaterialRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3ERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3ERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3ERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3ERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model10JointLimitRP315white_2dbear2337moonrbd5model13JointDynamicsERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model10JointLimitRP315white_2dbear2337moonrbd5model13JointDynamicsERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model10JointLimitRP315white_2dbear2337moonrbd5model13JointDynamicsERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model10JointLimitRP315white_2dbear2337moonrbd5model13JointDynamicsERPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model14GeometryObjectRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model14GeometryObjectRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model14GeometryObjectRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model14GeometryObjectRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPB5ArrayGURP315white_2dbear2337moonrbd6parser4NodeRP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3EE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP315white_2dbear2337moonrbd6parser14MjDefaultClassEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind5Motor() {}
_M0DTP315white_2dbear2337moonrbd5model12ActuatorKind5Motor.prototype.$tag = 0;
var _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind5Motor__ = new _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind5Motor();
function _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind8Position(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP315white_2dbear2337moonrbd5model12ActuatorKind8Position.prototype.$tag = 1;
function _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind8Velocity(param0) {
  this._0 = param0;
}
_M0DTP315white_2dbear2337moonrbd5model12ActuatorKind8Velocity.prototype.$tag = 2;
function _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind7General() {}
_M0DTP315white_2dbear2337moonrbd5model12ActuatorKind7General.prototype.$tag = 3;
var _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind7General__ = new _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind7General();
function _M0TP315white_2dbear2337moonrbd5model12ActuatorSpec(param0, param1, param2, param3, param4, param5) {
  this.name = param0;
  this.joint_index = param1;
  this.kind = param2;
  this.gear = param3;
  this.ctrl_range = param4;
  this.force_range = param5;
}
function _M0TPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP315white_2dbear2337moonrbd5audit12RolloutFrame(param0, param1, param2, param3, param4) {
  this.time = param0;
  this.q = param1;
  this.v = param2;
  this.tau = param3;
  this.expected_modes = param4;
}
function _M0DTPC16result6ResultGUdRPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameEERPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdRPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameEERPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUdRPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameEERPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUdRPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameEERPC15error5ErrorE2Ok.prototype.$tag = 1;
var _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGsE, method_1: _M0IPC16string6StringPB4Show10to__string };
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow = { method_0: _M0IP016_24default__implPB4Show6outputGiE, method_1: _M0IPC13int3IntPB4Show10to__string };
function _M0FP15Error10to__string(_e) {
  const _f = _M0FP15Error10_2amethods[_e.$tag]._1;
  return _f(_e);
}
var _M0FP15Error13_2amethods__0 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
var _M0FP15Error13_2amethods__1 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
var _M0FP15Error13_2amethods__2 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
var _M0FP15Error13_2amethods__3 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
var _M0FP15Error13_2amethods__4 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
var _M0FP15Error13_2amethods__5 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE };
var _M0FP15Error13_2amethods__6 = { _0: "", _1: _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE };
var _M0FP15Error10_2amethods = [_M0FP15Error13_2amethods__0, _M0FP15Error13_2amethods__1, _M0FP15Error13_2amethods__2, _M0FP15Error13_2amethods__3, _M0FP15Error13_2amethods__4, _M0FP15Error13_2amethods__5, _M0FP15Error13_2amethods__6];
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS819 = 4294967295n;
var _M0MPB4Iter4nextN6constrS870GUssEE = 0;
var _M0MPB4Iter4nextN6constrS871GUssEE = 0;
var _M0MPB4Iter4IterN6constrS1017GUssEE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2903 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2904 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2905 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2906 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2907 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2908 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2909 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2910 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2911 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2912 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2913 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2914 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2915 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2916 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2917 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2918 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2919 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2920 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2921 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2922 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2923 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2924 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2925 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2926 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2927 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2928 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2929 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2930 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2931 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2932 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2933 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2934 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2935 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2936 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2937 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2938 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2939 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2940 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2941 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2942 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2943 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2944 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2945 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2946 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2947 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2948 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2949 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2950 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2951 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2952 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2953 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2954 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2955 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2956 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2957 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2958 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2959 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2960 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2961 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2962 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2963 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS2903, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2904, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2905, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2906, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2907, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2908, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2909, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2910, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2911, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2912, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2913, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2914, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2915, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2916, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2917, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2918, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2919, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2920, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2921, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2922, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2923, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2924, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2925, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2926, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2927, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2928, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2929, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2930, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2931, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2932, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2933, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2934, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2935, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2936, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2937, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2938, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2939, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2940, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2941, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2942, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2943, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2944, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2945, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2946, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2947, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2948, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2949, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2950, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2951, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2952, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2953, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2954, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2955, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2956, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2957, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2958, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2959, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2960, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2961, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2962, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS2963];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS3129 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS3423 = 0n;
var _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022 = new _M0TP315white_2dbear2337moonrbd4math4Quat(0, 0, 0, 1);
var _M0MP315white_2dbear2337moonrbd5model13JointDynamics4zeroN6recordS4484 = new _M0TP315white_2dbear2337moonrbd5model13JointDynamics(0, 0, 0);
var _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4487 = { _0: 0, _1: 0 };
var _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4488 = { _0: 1, _1: 1 };
var _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4489 = { _0: 1, _1: 1 };
var _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4490 = { _0: 4, _1: 3 };
var _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4491 = { _0: 4, _1: 3 };
var _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4492 = { _0: 7, _1: 6 };
var _M0FP315white_2dbear2337moonrbd8fixtures19franka__panda__urdf = "<?xml version=\"1.0\"?>\n<robot name=\"franka_panda\">\n  <link name=\"panda_link0\">\n    <inertial><origin xyz=\"0 0 0.05\"/><mass value=\"2.9\"/><inertia ixx=\"0.015\" ixy=\"0\" ixz=\"0\" iyy=\"0.015\" iyz=\"0\" izz=\"0.018\"/></inertial>\n    <collision><origin xyz=\"0 0 0.07\"/><geometry><cylinder radius=\"0.065\" length=\"0.14\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link1\">\n    <inertial><origin xyz=\"0 0 -0.07\"/><mass value=\"2.7\"/><inertia ixx=\"0.025\" ixy=\"0\" ixz=\"0\" iyy=\"0.024\" iyz=\"0\" izz=\"0.012\"/></inertial>\n    <collision><origin xyz=\"0 0 -0.07\"/><geometry><cylinder radius=\"0.06\" length=\"0.18\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link2\">\n    <inertial><origin xyz=\"0 -0.08 0\"/><mass value=\"2.7\"/><inertia ixx=\"0.026\" ixy=\"0\" ixz=\"0\" iyy=\"0.012\" iyz=\"0\" izz=\"0.024\"/></inertial>\n    <collision><origin xyz=\"0 -0.08 0\" rpy=\"1.5707963267948966 0 0\"/><geometry><cylinder radius=\"0.055\" length=\"0.20\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link3\">\n    <inertial><origin xyz=\"0.03 0 -0.06\"/><mass value=\"2.4\"/><inertia ixx=\"0.019\" ixy=\"0\" ixz=\"0\" iyy=\"0.018\" iyz=\"0\" izz=\"0.011\"/></inertial>\n    <collision><origin xyz=\"0 0 -0.06\"/><geometry><cylinder radius=\"0.052\" length=\"0.18\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link4\">\n    <inertial><origin xyz=\"-0.03 0.06 0\"/><mass value=\"2.4\"/><inertia ixx=\"0.018\" ixy=\"0\" ixz=\"0\" iyy=\"0.011\" iyz=\"0\" izz=\"0.017\"/></inertial>\n    <collision><origin xyz=\"0 0.06 0\" rpy=\"1.5707963267948966 0 0\"/><geometry><cylinder radius=\"0.05\" length=\"0.18\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link5\">\n    <inertial><origin xyz=\"0 0 -0.12\"/><mass value=\"2.6\"/><inertia ixx=\"0.032\" ixy=\"0\" ixz=\"0\" iyy=\"0.030\" iyz=\"0\" izz=\"0.010\"/></inertial>\n    <collision><origin xyz=\"0 0 -0.14\"/><geometry><cylinder radius=\"0.045\" length=\"0.28\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link6\">\n    <inertial><origin xyz=\"0.05 0 0\"/><mass value=\"1.5\"/><inertia ixx=\"0.006\" ixy=\"0\" ixz=\"0\" iyy=\"0.007\" iyz=\"0\" izz=\"0.006\"/></inertial>\n    <collision><geometry><cylinder radius=\"0.042\" length=\"0.10\"/></geometry></collision>\n  </link>\n  <link name=\"panda_link7\">\n    <inertial><origin xyz=\"0 0 0.05\"/><mass value=\"0.65\"/><inertia ixx=\"0.0022\" ixy=\"0\" ixz=\"0\" iyy=\"0.0022\" iyz=\"0\" izz=\"0.0018\"/></inertial>\n    <collision><origin xyz=\"0 0 0.05\"/><geometry><cylinder radius=\"0.038\" length=\"0.10\"/></geometry></collision>\n  </link>\n  <link name=\"panda_hand\">\n    <inertial><origin xyz=\"0 0 0.03\"/><mass value=\"0.73\"/><inertia ixx=\"0.0020\" ixy=\"0\" ixz=\"0\" iyy=\"0.0032\" iyz=\"0\" izz=\"0.0026\"/></inertial>\n    <collision><origin xyz=\"0 0 0.03\"/><geometry><box size=\"0.04 0.20 0.06\"/></geometry></collision>\n  </link>\n  <link name=\"panda_leftfinger\">\n    <inertial><origin xyz=\"0 0.01 0.025\"/><mass value=\"0.06\"/><inertia ixx=\"0.00004\" ixy=\"0\" ixz=\"0\" iyy=\"0.00004\" iyz=\"0\" izz=\"0.00002\"/></inertial>\n    <collision><origin xyz=\"0 0.008 0.025\"/><geometry><box size=\"0.02 0.016 0.05\"/></geometry></collision>\n  </link>\n  <link name=\"panda_rightfinger\">\n    <inertial><origin xyz=\"0 -0.01 0.025\"/><mass value=\"0.06\"/><inertia ixx=\"0.00004\" ixy=\"0\" ixz=\"0\" iyy=\"0.00004\" iyz=\"0\" izz=\"0.00002\"/></inertial>\n    <collision><origin xyz=\"0 -0.008 0.025\"/><geometry><box size=\"0.02 0.016 0.05\"/></geometry></collision>\n  </link>\n  <link name=\"panda_tcp\"/>\n  <joint name=\"panda_joint1\" type=\"revolute\">\n    <parent link=\"panda_link0\"/><child link=\"panda_link1\"/>\n    <origin xyz=\"0 0 0.333\" rpy=\"0 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-2.8973\" upper=\"2.8973\" effort=\"87\" velocity=\"2.175\"/>\n    <dynamics damping=\"0.1\"/>\n  </joint>\n  <joint name=\"panda_joint2\" type=\"revolute\">\n    <parent link=\"panda_link1\"/><child link=\"panda_link2\"/>\n    <origin xyz=\"0 0 0\" rpy=\"-1.5707963267948966 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-1.7628\" upper=\"1.7628\" effort=\"87\" velocity=\"2.175\"/>\n    <dynamics damping=\"0.1\"/>\n  </joint>\n  <joint name=\"panda_joint3\" type=\"revolute\">\n    <parent link=\"panda_link2\"/><child link=\"panda_link3\"/>\n    <origin xyz=\"0 -0.316 0\" rpy=\"1.5707963267948966 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-2.8973\" upper=\"2.8973\" effort=\"87\" velocity=\"2.175\"/>\n    <dynamics damping=\"0.1\"/>\n  </joint>\n  <joint name=\"panda_joint4\" type=\"revolute\">\n    <parent link=\"panda_link3\"/><child link=\"panda_link4\"/>\n    <origin xyz=\"0.0825 0 0\" rpy=\"1.5707963267948966 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-3.0718\" upper=\"-0.0698\" effort=\"87\" velocity=\"2.175\"/>\n    <dynamics damping=\"0.1\"/>\n  </joint>\n  <joint name=\"panda_joint5\" type=\"revolute\">\n    <parent link=\"panda_link4\"/><child link=\"panda_link5\"/>\n    <origin xyz=\"-0.0825 0.384 0\" rpy=\"-1.5707963267948966 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-2.8973\" upper=\"2.8973\" effort=\"12\" velocity=\"2.61\"/>\n    <dynamics damping=\"0.05\"/>\n  </joint>\n  <joint name=\"panda_joint6\" type=\"revolute\">\n    <parent link=\"panda_link5\"/><child link=\"panda_link6\"/>\n    <origin xyz=\"0 0 0\" rpy=\"1.5707963267948966 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-0.0175\" upper=\"3.7525\" effort=\"12\" velocity=\"2.61\"/>\n    <dynamics damping=\"0.05\"/>\n  </joint>\n  <joint name=\"panda_joint7\" type=\"revolute\">\n    <parent link=\"panda_link6\"/><child link=\"panda_link7\"/>\n    <origin xyz=\"0.088 0 0\" rpy=\"1.5707963267948966 0 0\"/><axis xyz=\"0 0 1\"/>\n    <limit lower=\"-2.8973\" upper=\"2.8973\" effort=\"12\" velocity=\"2.61\"/>\n    <dynamics damping=\"0.05\"/>\n  </joint>\n  <joint name=\"panda_hand_joint\" type=\"fixed\">\n    <parent link=\"panda_link7\"/><child link=\"panda_hand\"/>\n    <origin xyz=\"0 0 0.107\" rpy=\"0 0 -0.7853981633974483\"/>\n  </joint>\n  <joint name=\"panda_finger_joint1\" type=\"prismatic\">\n    <parent link=\"panda_hand\"/><child link=\"panda_leftfinger\"/>\n    <origin xyz=\"0 0 0.0584\" rpy=\"0 0 0\"/><axis xyz=\"0 1 0\"/>\n    <limit lower=\"0.0\" upper=\"0.04\" effort=\"20\" velocity=\"0.2\"/>\n  </joint>\n  <joint name=\"panda_finger_joint2\" type=\"prismatic\">\n    <parent link=\"panda_hand\"/><child link=\"panda_rightfinger\"/>\n    <origin xyz=\"0 0 0.0584\" rpy=\"0 0 0\"/><axis xyz=\"0 -1 0\"/>\n    <limit lower=\"0.0\" upper=\"0.04\" effort=\"20\" velocity=\"0.2\"/>\n  </joint>\n  <joint name=\"panda_tcp_joint\" type=\"fixed\">\n    <parent link=\"panda_hand\"/><child link=\"panda_tcp\"/>\n    <origin xyz=\"0 0 0.1034\" rpy=\"0 0 0\"/>\n  </joint>\n</robot>";
var _M0FP315white_2dbear2337moonrbd8fixtures16push__cube__mjcf = "<mujoco model=\"push_cube\">\n  <compiler angle=\"radian\" coordinate=\"local\" autolimits=\"true\"/>\n  <option gravity=\"0 0 -9.81\" timestep=\"0.002\"/>\n  <default>\n    <joint damping=\"0.15\" armature=\"0.01\"/>\n    <geom friction=\"0.5 0.005 0.0001\" condim=\"3\" solref=\"0.01 1.0\"/>\n    <default class=\"pusher\">\n      <geom rgba=\"0.25 0.55 0.85 1.0\"/>\n      <motor ctrlrange=\"-30 30\"/>\n    </default>\n  </default>\n  <worldbody>\n    <geom name=\"table_plane\" type=\"plane\" pos=\"0 0 0\" size=\"2 2 0.1\" friction=\"0.45 0.005 0.0001\" rgba=\"0.88 0.90 0.92 1.0\"/>\n    <site name=\"goal_site\" pos=\"0.55 0.15 0.05\"/>\n    <body name=\"pusher_link1\" pos=\"0 0 0.05\" childclass=\"pusher\">\n      <joint name=\"j1\" type=\"hinge\" axis=\"0 0 1\" range=\"-2.5 2.5\"/>\n      <geom name=\"arm1_cap\" type=\"capsule\" fromto=\"0 0 0 0.30 0 0\" size=\"0.025\" mass=\"1.0\"/>\n      <body name=\"pusher_link2\" pos=\"0.30 0 0\">\n        <joint name=\"j2\" type=\"hinge\" axis=\"0 0 1\" range=\"-2.5 2.5\"/>\n        <geom name=\"arm2_cap\" type=\"capsule\" fromto=\"0 0 0 0.25 0 0\" size=\"0.022\" mass=\"0.8\"/>\n        <body name=\"pusher_tip\" pos=\"0.25 0 0\">\n          <joint name=\"j3\" type=\"hinge\" axis=\"0 0 1\" range=\"-2.5 2.5\"/>\n          <geom name=\"tip_cyl\" type=\"cylinder\" pos=\"0.04 0 0\" size=\"0.025 0.035\" mass=\"0.25\" friction=\"0.35 0.005 0.0001\"/>\n          <site name=\"pusher_site\" pos=\"0.065 0 0\"/>\n        </body>\n      </body>\n    </body>\n    <body name=\"cube\" pos=\"0.42 0.0 0.05\">\n      <freejoint name=\"cube_free\"/>\n      <geom name=\"cube_geom\" type=\"box\" size=\"0.05 0.05 0.05\" mass=\"0.5\" friction=\"0.5 0.005 0.0001\" rgba=\"0.90 0.38 0.22 1.0\"/>\n      <site name=\"cube_center\" pos=\"0 0 0\"/>\n    </body>\n  </worldbody>\n  <actuator>\n    <motor name=\"act_j1\" joint=\"j1\" class=\"pusher\" gear=\"1\"/>\n    <motor name=\"act_j2\" joint=\"j2\" class=\"pusher\" gear=\"1\"/>\n    <motor name=\"act_j3\" joint=\"j3\" class=\"pusher\" gear=\"1\"/>\n  </actuator>\n</mujoco>";
var _M0FP315white_2dbear2337moonrbd8fixtures19peg__in__hole__mjcf = "<mujoco model=\"peg_in_hole\">\n  <compiler angle=\"radian\" coordinate=\"local\" autolimits=\"true\"/>\n  <option gravity=\"0 0 -9.81\" timestep=\"0.001\"/>\n  <default>\n    <joint damping=\"0.25\" armature=\"0.02\"/>\n    <geom friction=\"0.6 0.01 0.001\" condim=\"3\"/>\n    <default class=\"slot_wall\">\n      <geom type=\"box\" rgba=\"0.35 0.38 0.42 1.0\"/>\n    </default>\n  </default>\n  <worldbody>\n    <geom name=\"workbench\" type=\"plane\" pos=\"0 0 0\" size=\"1 1 0.1\"/>\n    <body name=\"hole_fixture\" pos=\"0 0 0.05\" childclass=\"slot_wall\">\n      <geom name=\"wall_px\" pos=\"0.052 0 0\" size=\"0.02 0.072 0.05\"/>\n      <geom name=\"wall_nx\" pos=\"-0.052 0 0\" size=\"0.02 0.072 0.05\"/>\n      <geom name=\"wall_py\" pos=\"0 0.052 0\" size=\"0.032 0.02 0.05\"/>\n      <geom name=\"wall_ny\" pos=\"0 -0.052 0\" size=\"0.032 0.02 0.05\"/>\n      <site name=\"hole_bottom\" pos=\"0 0 -0.048\"/>\n    </body>\n    <body name=\"peg_carrier\" pos=\"0 0 0.22\">\n      <joint name=\"peg_tx\" type=\"slide\" axis=\"1 0 0\" range=\"-0.15 0.15\"/>\n      <joint name=\"peg_ty\" type=\"slide\" axis=\"0 1 0\" range=\"-0.15 0.15\"/>\n      <joint name=\"peg_tz\" type=\"slide\" axis=\"0 0 1\" range=\"-0.18 0.15\"/>\n      <joint name=\"peg_rx\" type=\"hinge\" axis=\"1 0 0\" range=\"-0.5 0.5\"/>\n      <joint name=\"peg_ry\" type=\"hinge\" axis=\"0 1 0\" range=\"-0.5 0.5\"/>\n      <joint name=\"peg_rz\" type=\"hinge\" axis=\"0 0 1\" range=\"-3.14159 3.14159\"/>\n      <geom name=\"peg_shaft\" type=\"capsule\" fromto=\"0 0 0.06 0 0 -0.06\" size=\"0.028\" mass=\"0.6\" friction=\"0.45 0.01 0.001\" rgba=\"0.92 0.68 0.18 1.0\"/>\n      <site name=\"peg_tip\" pos=\"0 0 -0.088\"/>\n    </body>\n  </worldbody>\n  <actuator>\n    <position name=\"ctrl_tx\" joint=\"peg_tx\" kp=\"400\" kv=\"30\" ctrlrange=\"-0.15 0.15\"/>\n    <position name=\"ctrl_ty\" joint=\"peg_ty\" kp=\"400\" kv=\"30\" ctrlrange=\"-0.15 0.15\"/>\n    <position name=\"ctrl_tz\" joint=\"peg_tz\" kp=\"400\" kv=\"30\" ctrlrange=\"-0.18 0.15\"/>\n    <position name=\"ctrl_rx\" joint=\"peg_rx\" kp=\"60\" kv=\"6\" ctrlrange=\"-0.5 0.5\"/>\n    <position name=\"ctrl_ry\" joint=\"peg_ry\" kp=\"60\" kv=\"6\" ctrlrange=\"-0.5 0.5\"/>\n    <position name=\"ctrl_rz\" joint=\"peg_rz\" kp=\"40\" kv=\"4\" ctrlrange=\"-3.14 3.14\"/>\n  </actuator>\n</mujoco>";
var _M0FP315white_2dbear2337moonrbd4algo19jacobian__for__poseN6recordS4791 = new _M0TPC16string10StringView("invalid parent joint index", 0, 26);
var _M0FP315white_2dbear2337moonrbd4algo20get__frame__jacobianN6recordS4808 = new _M0TPC16string10StringView("invalid frame index", 0, 19);
var _M0MP315white_2dbear2337moonrbd4math4Quat10normalizedN6recordS4030 = new _M0TPC16string10StringView("invalid quaternion", 0, 18);
var _M0FP315white_2dbear2337moonrbd5model13normalize__csN6recordS4353 = new _M0TPC16string10StringView("invalid planar orientation", 0, 26);
var _M0FP315white_2dbear2337moonrbd4algo19forward__kinematicsN6recordS4603 = new _M0TPC16string10StringView("invalid FK dimensions or order", 0, 30);
var _M0FP315white_2dbear2337moonrbd4algo19forward__kinematicsN6recordS4604 = new _M0TPC16string10StringView("incompatible Data", 0, 17);
var _M0FP315white_2dbear2337moonrbd4algo12rnea_2einnerN6recordS4639 = new _M0TPC16string10StringView("invalid f_ext length", 0, 20);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP315white_2dbear2337moonrbd6parser10parse__xmlN6recordS6349 = new _M0TPC16string10StringView("empty XML", 0, 9);
var _M0FPC28internal7strconv17parse__scientificN8exp__numS3001 = 0n;
var _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN5tupleS3964 = { _0: 0, _1: 1 };
var _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN5tupleS3965 = { _0: 0, _1: 2 };
var _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN5tupleS3966 = { _0: 1, _1: 2 };
var _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN6recordS3967 = new _M0TPC16string10StringView("expected symmetric 3x3 matrix", 0, 29);
var _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN6recordS3968 = new _M0TPC16string10StringView("non-finite 3x3 matrix", 0, 21);
var _M0FP315white_2dbear2337moonrbd4math7inertiaN6recordS4170 = new _M0TPC16string10StringView("inertia violates principal moment triangle inequality", 0, 53);
var _M0FP315white_2dbear2337moonrbd4math7inertiaN6recordS4171 = new _M0TPC16string10StringView("inertia matrix is not positive definite", 0, 39);
var _M0FP315white_2dbear2337moonrbd4math7inertiaN6recordS4172 = new _M0TPC16string10StringView("invalid mass or center of mass", 0, 30);
var _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7defaultN5tupleS4485 = { _0: 0.02, _1: 1 };
var _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7defaultN5tupleS4486 = { _0: 0.9, _1: 0.95, _2: 0.001 };
var _M0FP315white_2dbear2337moonrbd6parser17parse__rgba__nodeN5tupleS6545 = { _0: 0.7, _1: 0.7, _2: 0.7, _3: 1 };
var _M0FP315white_2dbear2337moonrbd6parser17parse__rgba__nodeN5tupleS6546 = { _0: 0.7, _1: 0.7, _2: 0.7, _3: 1 };
var _M0MP315white_2dbear2337moonrbd4math4Vec34unitN6recordS3938 = new _M0TPC16string10StringView("invalid axis", 0, 12);
var _M0FP315white_2dbear2337moonrbd5model19build__full_2einnerN6recordS4494 = new _M0TPC16string10StringView("limits length mismatch", 0, 22);
var _M0FP315white_2dbear2337moonrbd5model19build__full_2einnerN6recordS4495 = new _M0TPC16string10StringView("dynamics length mismatch", 0, 24);
var _M0FP315white_2dbear2337moonrbd5model19build__full_2einnerN6recordS4496 = new _M0TPC16string10StringView("invalid gravity or timestep", 0, 27);
var _M0FP315white_2dbear2337moonrbd4algo25update__frame__placementsN6recordS4750 = new _M0TPC16string10StringView("incompatible Data", 0, 17);
var _M0FP315white_2dbear2337moonrbd4algo25compute__joint__jacobiansN6recordS4772 = new _M0TPC16string10StringView("incompatible Data jacobian", 0, 26);
var _M0FP315white_2dbear2337moonrbd7contact13project__coneN6recordS5640 = new _M0TPC16string10StringView("invalid cone input", 0, 18);
var _M0FP315white_2dbear2337moonrbd7contact21evaluate__kkt_2einnerN6recordS5651 = new _M0TPC16string10StringView("impulse vector length mismatch", 0, 30);
var _M0MP315white_2dbear2337moonrbd4math8DenseMat8choleskyN6recordS4220 = new _M0TPC16string10StringView("matrix is not positive definite", 0, 31);
var _M0MP315white_2dbear2337moonrbd4math8DenseMat8choleskyN6recordS4221 = new _M0TPC16string10StringView("expected finite symmetric matrix", 0, 32);
var _M0MP315white_2dbear2337moonrbd4math8DenseMat8choleskyN6recordS4222 = new _M0TPC16string10StringView("expected square matrix", 0, 22);
var _M0FP315white_2dbear2337moonrbd7contact16solve__disk__qp2N5tupleS5811 = { _0: 0, _1: 0 };
var _M0FP315white_2dbear2337moonrbd7contact16solve__disk__qp2N5tupleS5812 = { _0: 0, _1: 0 };
var _M0MP315white_2dbear2337moonrbd5model5Model9normalizeN6recordS4357 = new _M0TPC16string10StringView("invalid configuration dimension", 0, 31);
var _M0MP315white_2dbear2337moonrbd5model5Model9integrateN6recordS4405 = new _M0TPC16string10StringView("invalid tangent dimension", 0, 25);
var _M0MP315white_2dbear2337moonrbd4math12TreeCholesky5solveN6recordS4280 = new _M0TPC16string10StringView("incompatible vector length", 0, 26);
var _M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4254 = new _M0TPC16string10StringView("invalid tree parent index", 0, 25);
var _M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4255 = new _M0TPC16string10StringView("non-finite matrix entry", 0, 23);
var _M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4256 = new _M0TPC16string10StringView("matrix is not positive definite", 0, 31);
var _M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4257 = new _M0TPC16string10StringView("incompatible tree Cholesky dimensions", 0, 37);
var _M0FP315white_2dbear2337moonrbd4algo11aba_2einnerN6recordS4867 = new _M0TPC16string10StringView("invalid f_ext length", 0, 20);
var _M0FP315white_2dbear2337moonrbd4algo11aba_2einnerN6recordS4868 = new _M0TPC16string10StringView("invalid torque dimension", 0, 24);
var _M0FP315white_2dbear2337moonrbd7contact31build__contact__problem_2einnerN6recordS5099 = new _M0TPC16string10StringView("invalid timestep", 0, 16);
var _M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einnerN6recordS5929 = new _M0TPC16string10StringView("invalid timestep", 0, 16);
var _M0FP315white_2dbear2337moonrbd6parser23parse__mj__geom__objectN5tupleS6940 = { _0: 0.5, _1: 0.5, _2: 0.5, _3: 1 };
var _M0MP315white_2dbear2337moonrbd4math4Quat11from__zaxisN6recordS4105 = new _M0TP315white_2dbear2337moonrbd4math4Quat(1, 0, 0, 0);
var _M0MP315white_2dbear2337moonrbd4math4Quat17from__axis__angleN6recordS4078 = new _M0TPC16string10StringView("non-finite angle", 0, 16);
var _M0MP315white_2dbear2337moonrbd4math4Quat11from__eulerN6recordS4081 = new _M0TPC16string10StringView("invalid eulerseq axis", 0, 21);
var _M0MP315white_2dbear2337moonrbd4math4Quat11from__eulerN6recordS4082 = new _M0TPC16string10StringView("mixed intrinsic/extrinsic eulerseq", 0, 34);
var _M0MP315white_2dbear2337moonrbd4math4Quat11from__eulerN6recordS4083 = new _M0TPC16string10StringView("invalid eulerseq length", 0, 23);
var _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulateN6constrS7298 = 1;
var _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulateN6constrS7299 = 350;
var _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulateN6constrS7300 = new _M0DTPC16option6OptionGdE4Some(1e-006);
var _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulateN6constrS7352 = 1;
var _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulateN6constrS7353 = 350;
var _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulateN6constrS7354 = new _M0DTPC16option6OptionGdE4Some(1e-006);
var _M0MP315white_2dbear2337moonrbd7contact10StepConfig7defaultN6constrS4990 = 1;
var _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__jsonN6constrS7465 = 1;
var _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__jsonN6constrS7466 = 300;
var _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__jsonN6constrS7467 = new _M0DTPC16option6OptionGdE4Some(1e-006);
var _M0FP315white_2dbear2337moonrbd5audit22audit__rollout_2einnerN6recordS6062 = new _M0TPC16string10StringView("audit requires at least two frames", 0, 34);
var _M0FP315white_2dbear2337moonrbd5audit22audit__rollout_2einnerN6recordS6063 = new _M0TPC16string10StringView("invalid audit timestep", 0, 22);
var _M0MPC16string6String4trimN6recordS1662 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7401 = new _M0TPC16string10StringView("this scene requires the push_cube model", 0, 39);
var _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7402 = new _M0TPC16string10StringView("expected numeric 'dt' in seconds", 0, 32);
var _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7403 = new _M0TPC16string10StringView("expected 'frames' array", 0, 23);
var _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7404 = new _M0TPC16string10StringView("expected frame object", 0, 21);
var _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7405 = new _M0TPC16string10StringView("expected JSON object", 0, 20);
var _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6constrS7497 = 1;
var _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6constrS7498 = 350;
var _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6constrS7499 = new _M0DTPC16option6OptionGdE4Some(1e-006);
var _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6recordS7500 = new _M0TPC16string10StringView("", 0, 0);
var _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6recordS7501 = new _M0TP315white_2dbear2337moonrbd7contact8PairMode(0, 4, 0);
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP315white_2dbear2337moonrbd7contact8PairModeEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGdEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP315white_2dbear2337moonrbd7contact8PairModeEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGdEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGdEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGdE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGRPC15error5ErrorE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGRPC15error5ErrorE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_2(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(self, obj) {
  const _p = { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger };
  _p.method_table.method_0(_p.self, obj);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGbE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGbE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGdEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRPB5ArrayGdEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGdE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS777(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS777((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS777((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos - 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      let _tmp;
      const _p = self.charCodeAt(pos);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(pos - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        return pos + 1 | 0;
      } else {
        return pos;
      }
    }
  }
}
function _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i) {
  if (i > seg) {
    const _bind = self.str;
    const _bind$2 = self.start;
    const _bind$3 = self.end;
    const _bind$4 = _M0MPC16string6String28unsafe__clamp__start__offset(_bind, _bind$2, _bind$3, seg);
    const _bind$5 = _M0MPC16string6String26unsafe__clamp__end__offset(_bind, _bind$2, _bind$4, _bind$3, i);
    logger.method_table.method_2(logger.self, new _M0TPC16string10StringView(_bind, _bind$4, _bind$5));
    return;
  } else {
    return;
  }
}
function _M0MPC16string10StringView18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
  }
  const len = self.end - self.start | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  _L: while (true) {
    const i = _tmp;
    const seg = _tmp$2;
    if (i >= len) {
      _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
      break;
    }
    const code = self.str.charCodeAt(self.start + i | 0);
    let c;
    _L$2: {
      switch (code) {
        case 34: {
          c = code;
          break _L$2;
        }
        case 92: {
          c = code;
          break _L$2;
        }
        case 10: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\n");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 13: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\r");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 8: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\b");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        case 9: {
          _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
          logger.method_table.method_0(logger.self, "\\t");
          _tmp = i + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue _L;
        }
        default: {
          if (code < 32) {
            _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
            logger.method_table.method_0(logger.self, "\\u{");
            logger.method_table.method_4(logger.self, { self: _M0MPC14byte4Byte7to__hex(code & 255), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
            logger.method_table.method_0(logger.self, "}");
            _tmp = i + 1 | 0;
            _tmp$2 = i + 1 | 0;
            continue _L;
          } else {
            _tmp = i + 1 | 0;
            continue _L;
          }
        }
      }
    }
    _M0MPC16string10StringView18escape__to_2einnerN14flush__segmentS795(self, logger, seg, i);
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, c);
    _tmp = i + 1 | 0;
    _tmp$2 = i + 1 | 0;
    continue;
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 34);
    return;
  } else {
    return;
  }
}
function _M0MPC16string6String14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC16string10StringView18escape__to_2einner(new _M0TPC16string10StringView(self, 0, self.length), { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS819);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS819);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS819));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(x, y) {
  return !_M0IPC16string10StringViewPB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGRPC15error5ErrorE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC15error5ErrorPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGbE(self, logger) {
  logger.method_table.method_0(logger.self, self ? "true" : "false");
}
function _M0IP016_24default__implPB4Show10to__stringGRPC14json10ParseErrorE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPC14json10ParseErrorPB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0IP016_24default__implPB4Show10to__stringGRPB7FailureE(self) {
  const logger = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB7FailurePB4Show6output(self, { self: logger, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
  return logger.val;
}
function _M0MPB4Iter4nextGUssEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS871GUssEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS870GUssEE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGdE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGuE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGOUddEE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGOUddERPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGcE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGcRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGiE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGiRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0FPB4failGbE(msg, loc) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPB13StringBuilder13write__objectGRPB9SourceLocE(_string_builder, loc);
  const _p = " FAILED: ";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC16string10StringViewE(_string_builder, msg);
  return new _M0DTPC16result6ResultGbRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_string_builder.val));
}
function _M0MPB4Iter4IterGUssEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS1017GUssEE;
  }
  return new _M0TPB4IterGUssEE(f, size_hint$2);
}
function _M0MPC16string10StringView11code__units(self) {
  const _p = self.str.length;
  let _bind;
  if (_p <= 0) {
    _bind = [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, self.str.charCodeAt(0));
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = self.str.charCodeAt(_p$3);
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _bind = _p$2;
  }
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      const _p = self.charCodeAt(pos);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (c1 >= 55296 && c1 <= 56319 && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC15array5Array13Array_2einnerGcE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGcE([], 0) : new _M0TPB5ArrayGcE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGsE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGsE([], 0) : new _M0TPB5ArrayGsE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRPB5ArrayGdEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGdE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGRPB5ArrayGdEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRPB5ArrayGdEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGdE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGdE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRPB5ArrayGdEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRPB5ArrayGdEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRPB5ArrayGdEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGdE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGdE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGdE(self, new_cap);
}
function _M0MPC15array5Array4pushGRPB5ArrayGdEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRPB5ArrayGdEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGdE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGdE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1662;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPB4Iter9to__arrayGsE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGsE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUssEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGRPB5ArrayGdEE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (c >= 55296 && c <= 56319) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return next >= 56320 && next <= 57343 ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return c >= 56320 && c <= 57343 ? -1 : c;
    }
  } else {
    return -1;
  }
}
function _M0MPC16string6String9to__array(self) {
  const chars = _M0MPC15array5Array13Array_2einnerGcE(self.length);
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = self.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      _M0MPC15array5Array4pushGcE(chars, _decoded_char);
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return chars;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGRP315white_2dbear2337moonrbd6parser4NodeE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGUssEE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGRP315white_2dbear2337moonrbd6parser4NodeE(self) {
  return _M0MPC15array9ArrayView4iterGRP315white_2dbear2337moonrbd6parser4NodeE(new _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd6parser4NodeE(self.buf, 0, self.len));
}
function _M0MPC15array10FixedArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(array) {
  const _p = array.end - array.start | 0;
  if (_p <= 0) {
    return [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, array.buf[array.start + 0 | 0]);
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = array.buf[array.start + _p$3 | 0];
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
  }
}
function _M0MPC15array10FixedArray11from__arrayGiE(array) {
  const _p = array.end - array.start | 0;
  if (_p <= 0) {
    return [];
  } else {
    const _p$2 = $make_array_len_and_init(_p, array.buf[array.start + 0 | 0]);
    let _tmp = 1;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        if (_p$3 >>> 0 < _p$2.length) {
          _p$2[_p$3] = array.buf[array.start + _p$3 | 0];
        } else {
          $oob();
        }
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p$2;
  }
}
function _M0MPC15array13ReadOnlyArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(array) {
  return _M0MPC15array10FixedArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(array);
}
function _M0MPC15array13ReadOnlyArray11from__arrayGiE(array) {
  return _M0MPC15array10FixedArray11from__arrayGiE(array);
}
function _M0MPC15array13ReadOnlyArray5makeiGRP315white_2dbear2337moonrbd5model13JointDynamicsE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const _p = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < length) {
        if (_p$2 >>> 0 < _p.length) {
          _p[_p$2] = value(_p$2);
        } else {
          $oob();
        }
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p;
  }
}
function _M0MPC15array13ReadOnlyArray5makeiGRP315white_2dbear2337moonrbd5model10JointLimitE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const _p = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const _p$2 = _tmp;
      if (_p$2 < length) {
        if (_p$2 >>> 0 < _p.length) {
          _p[_p$2] = value(_p$2);
        } else {
          $oob();
        }
        _tmp = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _p;
  }
}
function _M0MPC15array13ReadOnlyArray5makeiGRP315white_2dbear2337moonrbd5model5JointEHRPC15error5Error(length, value) {
  let _bind;
  let _p;
  _L: {
    _L$2: {
      let _tmp;
      if (length <= 0) {
        _tmp = [];
      } else {
        const _bind$2 = value(0);
        let _tmp$2;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _tmp$2 = _ok._0;
        } else {
          const _err = _bind$2;
          _p = _err._0;
          break _L$2;
        }
        const _p$2 = $make_array_len_and_init(length, _tmp$2);
        let _tmp$3 = 1;
        while (true) {
          const _p$3 = _tmp$3;
          if (_p$3 < length) {
            const _bind$3 = value(_p$3);
            let _tmp$4;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _tmp$4 = _ok._0;
            } else {
              const _err = _bind$3;
              _p = _err._0;
              break _L$2;
            }
            if (_p$3 >>> 0 < _p$2.length) {
              _p$2[_p$3] = _tmp$4;
            } else {
              $oob();
            }
            _tmp$3 = _p$3 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = _p$2;
      }
      _bind = new _M0DTPC16result6ResultGARP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok(_tmp);
      break _L;
    }
    _bind = new _M0DTPC16result6ResultGARP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE3Err(_p);
  }
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGNRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok(_tmp);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(len) {
  return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math7InertiaE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd7contact11ContactModeE(len) {
  return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGdE(len) {
  return new _M0TPB5ArrayGdE(new Array(len), len);
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGsE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP315white_2dbear2337moonrbd6parser4NodeE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP315white_2dbear2337moonrbd6parser4NodeE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP315white_2dbear2337moonrbd6parser4NodeE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB3MapGssEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB3MapGssEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB3MapGssEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsUddddEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsUddddEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsUddddEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser4NodeE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP315white_2dbear2337moonrbd6parser4NodeE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPB3MapGssEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB3MapGssEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsUddddEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsUddddEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP315white_2dbear2337moonrbd6parser4NodeE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser4NodeE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB3MapGssEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB3MapGssEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsUddddEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsUddddEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB3MapGssEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsUddddEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map2atGsRP315white_2dbear2337moonrbd6parser4NodeE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      $panic();
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i <= _entry.psl) {
        _tmp = i + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      } else {
        $panic();
      }
    }
    continue;
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser4NodeE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGssE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGssEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUssEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GssE(self) {
  return _M0MPB3Map4iterGssE(self);
}
function _M0MPB3Map4keysGsRP315white_2dbear2337moonrbd6parser4NodeE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRP315white_2dbear2337moonrbd6parser4NodeEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUssEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return _key;
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB4Iter6filterGsE(self, f) {
  return _M0MPB4Iter4IterGUssEE(() => {
    while (true) {
      const _bind = _M0MPB4Iter4nextGUssEE(self);
      if (_bind === undefined) {
        return undefined;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (f(_x)) {
          return _x;
        }
        continue;
      }
    }
  }, undefined);
}
function _M0MPB4Iter11find__firstGRP315white_2dbear2337moonrbd6parser4NodeE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGUssEE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB5Iter24nextGssE(self) {
  return _M0MPB4Iter4nextGUssEE(self);
}
function _M0MPC13int3Int8to__char(self) {
  _L: {
    if (self >= 0 && self <= 55295) {
      break _L;
    } else {
      if (self >= 57344 && self <= 1114111) {
        break _L;
      } else {
        return -1;
      }
    }
  }
  return self;
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, cu);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPB7FailurePB4Show6output(self, logger) {
  const _Failure = self;
  const _msg = _Failure._0;
  logger.method_table.method_0(logger.self, "Failure: ");
  logger.method_table.method_4(logger.self, { self: _msg, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
}
function _M0IPC15error5ErrorPB4Show10to__string(self) {
  return _M0FP15Error10to__string(self);
}
function _M0MPC16double6Double3min(_tmp, _tmp$2) {
  return Math.min(_tmp, _tmp$2);
}
function _M0MPC16double6Double3max(_tmp, _tmp$2) {
  return Math.max(_tmp, _tmp$2);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC14char4Char7to__hex(char) {
  const code = char;
  return code >= 0 && code <= 255 ? _M0MPC14byte4Byte7to__hex(code & 255) : code <= 65535 ? `${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}` : `${_M0MPC14byte4Byte7to__hex(code >> 16 & 255)}${_M0MPC14byte4Byte7to__hex(code >> 8 & 255)}${_M0MPC14byte4Byte7to__hex(code & 255)}`;
}
function _M0MPC14char4Char11is__control(self) {
  return self >= 0 && self <= 31 ? true : self >= 127 && self <= 159;
}
function _M0MPC14char4Char13is__printable(self) {
  if (_M0MPC14char4Char11is__control(self)) {
    return false;
  }
  const self$2 = self;
  _L: {
    _L$2: {
      if (self$2 >= 57344 && self$2 <= 63743) {
        break _L$2;
      } else {
        if (self$2 >= 983040 && self$2 <= 1048573) {
          break _L$2;
        } else {
          if (self$2 >= 1048576 && self$2 <= 1114109) {
            break _L$2;
          }
        }
      }
      break _L;
    }
    return false;
  }
  _L$2: {
    _L$3: {
      if (self$2 === 173) {
        break _L$3;
      } else {
        if (self$2 >= 1536 && self$2 <= 1541) {
          break _L$3;
        } else {
          if (self$2 === 1564) {
            break _L$3;
          } else {
            if (self$2 === 1757) {
              break _L$3;
            } else {
              if (self$2 === 1807) {
                break _L$3;
              } else {
                if (self$2 >= 2192 && self$2 <= 2193) {
                  break _L$3;
                } else {
                  if (self$2 === 2274) {
                    break _L$3;
                  } else {
                    if (self$2 === 6158) {
                      break _L$3;
                    } else {
                      if (self$2 >= 8203 && self$2 <= 8207) {
                        break _L$3;
                      } else {
                        if (self$2 >= 8234 && self$2 <= 8238) {
                          break _L$3;
                        } else {
                          if (self$2 >= 8288 && self$2 <= 8292) {
                            break _L$3;
                          } else {
                            if (self$2 >= 8294 && self$2 <= 8303) {
                              break _L$3;
                            } else {
                              if (self$2 === 65279) {
                                break _L$3;
                              } else {
                                if (self$2 >= 65529 && self$2 <= 65531) {
                                  break _L$3;
                                } else {
                                  if (self$2 === 69821) {
                                    break _L$3;
                                  } else {
                                    if (self$2 === 69837) {
                                      break _L$3;
                                    } else {
                                      if (self$2 >= 78896 && self$2 <= 78911) {
                                        break _L$3;
                                      } else {
                                        if (self$2 >= 113824 && self$2 <= 113827) {
                                          break _L$3;
                                        } else {
                                          if (self$2 >= 119155 && self$2 <= 119162) {
                                            break _L$3;
                                          } else {
                                            if (self$2 === 917505) {
                                              break _L$3;
                                            } else {
                                              if (self$2 >= 917536 && self$2 <= 917631) {
                                                break _L$3;
                                              }
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$2;
    }
    return false;
  }
  if (55296 <= self$2 && self$2 <= 57343) {
    return false;
  }
  if (self$2 === 8232 || self$2 === 8233) {
    return false;
  }
  _L$3: {
    _L$4: {
      if (self$2 >= 64976 && self$2 <= 65007) {
        break _L$4;
      } else {
        if (self$2 >= 65534 && self$2 <= 65535) {
          break _L$4;
        } else {
          if (self$2 >= 131070 && self$2 <= 131071) {
            break _L$4;
          } else {
            if (self$2 >= 196606 && self$2 <= 196607) {
              break _L$4;
            } else {
              if (self$2 >= 262142 && self$2 <= 262143) {
                break _L$4;
              } else {
                if (self$2 >= 327678 && self$2 <= 327679) {
                  break _L$4;
                } else {
                  if (self$2 >= 393214 && self$2 <= 393215) {
                    break _L$4;
                  } else {
                    if (self$2 >= 458750 && self$2 <= 458751) {
                      break _L$4;
                    } else {
                      if (self$2 >= 524286 && self$2 <= 524287) {
                        break _L$4;
                      } else {
                        if (self$2 >= 589822 && self$2 <= 589823) {
                          break _L$4;
                        } else {
                          if (self$2 >= 655358 && self$2 <= 655359) {
                            break _L$4;
                          } else {
                            if (self$2 >= 720894 && self$2 <= 720895) {
                              break _L$4;
                            } else {
                              if (self$2 >= 786430 && self$2 <= 786431) {
                                break _L$4;
                              } else {
                                if (self$2 >= 851966 && self$2 <= 851967) {
                                  break _L$4;
                                } else {
                                  if (self$2 >= 917502 && self$2 <= 917503) {
                                    break _L$4;
                                  } else {
                                    if (self$2 >= 983038 && self$2 <= 983039) {
                                      break _L$4;
                                    } else {
                                      if (self$2 >= 1048574 && self$2 <= 1048575) {
                                        break _L$4;
                                      } else {
                                        if (self$2 >= 1114110 && self$2 <= 1114111) {
                                          break _L$4;
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L$3;
    }
    return false;
  }
  return true;
}
function _M0MPC14char4Char18escape__to_2einner(self, logger, quote) {
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
  }
  _L: {
    _L$2: {
      if (self === 39) {
        break _L$2;
      } else {
        if (self === 92) {
          break _L$2;
        } else {
          if (self === 10) {
            logger.method_table.method_0(logger.self, "\\n");
          } else {
            if (self === 13) {
              logger.method_table.method_0(logger.self, "\\r");
            } else {
              if (self === 8) {
                logger.method_table.method_0(logger.self, "\\b");
              } else {
                if (self === 9) {
                  logger.method_table.method_0(logger.self, "\\t");
                } else {
                  if (self >= 32 && self <= 126) {
                    logger.method_table.method_3(logger.self, self);
                  } else {
                    if (!_M0MPC14char4Char13is__printable(self)) {
                      logger.method_table.method_0(logger.self, "\\u{");
                      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char7to__hex(self), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
                      logger.method_table.method_0(logger.self, "}");
                    } else {
                      logger.method_table.method_3(logger.self, self);
                    }
                  }
                }
              }
            }
          }
        }
      }
      break _L;
    }
    logger.method_table.method_3(logger.self, 92);
    logger.method_table.method_3(logger.self, self);
  }
  if (quote) {
    logger.method_table.method_3(logger.self, 39);
    return;
  } else {
    return;
  }
}
function _M0MPC14char4Char14escape_2einner(self, quote) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0MPC14char4Char18escape__to_2einner(self, { self: buf, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger }, quote);
  return buf.val;
}
function _M0MPC15array5Array6removeGUiiEE(self, index) {
  if (index >= 0 && index < self.len) {
    const value = self.buf[index];
    _M0MPB18UninitializedArray12unsafe__blitGRPB5ArrayGdEE(self.buf, index, self.buf, index + 1 | 0, (self.len - index | 0) - 1 | 0);
    const _p = self.len - 1 | 0;
    if (_p <= self.len) {
      self.len = _p;
    } else {
      $panic();
    }
    return value;
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "index out of bounds: the len is from 0 to ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.len);
    const _p$2 = " but the index is ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, index);
    return $panic(_string_builder.val);
  }
}
function _M0MPC15array5Array12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array12unsafe__blitGdE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGdEE(dst.buf, dst_offset, src.buf, src_offset, len);
}
function _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd7contact11ContactModeE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd7contact11ContactModeE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array4makeGdE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGiE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  _M0MPC15array5Array12unsafe__blitGiE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4copyGdE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGdE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGdE(len);
  _M0MPC15array5Array12unsafe__blitGdE(arr, 0, self, 0, len);
  return arr;
}
function _M0MPC15array5Array4lastGRP315white_2dbear2337moonrbd6parser4NodeE(self) {
  if (self.len === 0) {
    return undefined;
  } else {
    const _bind = self.len - 1 | 0;
    const _last = self.buf[_bind];
    return _last;
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS3001, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if ((s$2.end - s$2.start | 0) === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        n_digits = n_digits - ((ch - 46 | 0) / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS3129;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, 95)) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = table_index >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[table_index] : $oob();
  const _p = table_index + 1 | 0;
  const pow_lo = _p >>> 0 < _M0FPC28internal7strconv27eisel__lemire__pow10__table.length ? _M0FPC28internal7strconv27eisel__lemire__pow10__table[_p] : $oob();
  const pow_exp2 = 1 + (Math.imul(exponent$2, 108853) >> 15) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(top_bit + 9 & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      _tmp$3 = ((_tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob()) % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      const _p = i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob();
      _tmp = BigInt.asUintN(64, _tmp$3 + BigInt.asUintN(64, BigInt(_p)));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._0;
  const cheat_num = (s >>> 0 < _M0FPC28internal7strconv19left__shift__cheats.length ? _M0FPC28internal7strconv19left__shift__cheats[s] : $oob())._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const _p = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      const d = BigInt.asUintN(64, BigInt(_p));
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(d)));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = (Number(BigInt.asIntN(32, out)) | 0) & 255;
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      let n;
      if (self.decimal_point >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = self.decimal_point;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      let n;
      if ((-self.decimal_point | 0) >= _M0FPC28internal7strconv6powtab.length) {
        n = 60;
      } else {
        const _p = -self.decimal_point | 0;
        n = _p >>> 0 < _M0FPC28internal7strconv6powtab.length ? _M0FPC28internal7strconv6powtab[_p] : $oob();
      }
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC28internal7strconv5table.length ? _M0FPC28internal7strconv5table[_p] : $oob();
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _tmp = self.mantissa;
      const _p = Number(BigInt.asIntN(32, shift)) | 0;
      const _bind = _M0FPC28internal7strconv12checked__mul(_tmp, _p >>> 0 < _M0FPC28internal7strconv10int__pow10.length ? _M0FPC28internal7strconv10int__pow10[_p] : $oob());
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!((str.end - str.start | 0) === 0)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (fast !== fast) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0IPC14json10ParseErrorPB4Show6output(self, logger) {
  switch (self.$tag) {
    case 5: {
      const _InvalidChar = self;
      const _x = _InvalidChar._0;
      const _line = _x.line;
      const _column = _x.column;
      const _c = _InvalidChar._1;
      logger.method_table.method_0(logger.self, "Invalid character ");
      logger.method_table.method_4(logger.self, { self: _M0MPC14char4Char14escape_2einner(_c, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 4: {
      logger.method_table.method_0(logger.self, "Unexpected end of file");
      return;
    }
    case 1: {
      const _DuplicateKey = self;
      const _x$2 = _DuplicateKey._0;
      const _line$2 = _x$2.line;
      const _column$2 = _x$2.column;
      const _key = _DuplicateKey._1;
      logger.method_table.method_0(logger.self, "Duplicate key ");
      logger.method_table.method_4(logger.self, { self: _M0MPC16string6String14escape_2einner(_key, true), method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$2, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 3: {
      const _InvalidNumber = self;
      const _x$3 = _InvalidNumber._0;
      const _line$3 = _x$3.line;
      const _column$3 = _x$3.column;
      const _s = _InvalidNumber._1;
      logger.method_table.method_0(logger.self, "Invalid number ");
      logger.method_table.method_4(logger.self, { self: _s, method_table: _M0FP052String_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, " at line ");
      logger.method_table.method_4(logger.self, { self: _line$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$3, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    case 2: {
      const _InvalidIdentEscape = self;
      const _x$4 = _InvalidIdentEscape._0;
      const _line$4 = _x$4.line;
      const _column$4 = _x$4.column;
      logger.method_table.method_0(logger.self, "Invalid escape sequence in identifier at line ");
      logger.method_table.method_4(logger.self, { self: _line$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      logger.method_table.method_0(logger.self, ", column ");
      logger.method_table.method_4(logger.self, { self: _column$4, method_table: _M0FP049Int_24as_24_40moonbitlang_2fcore_2fbuiltin_2eShow });
      return;
    }
    default: {
      logger.method_table.method_0(logger.self, "Depth limit exceeded, please increase the max_nesting_depth parameter");
      return;
    }
  }
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS3423;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  const _p = exponent & 31;
  return _p >>> 0 < _M0FPC14json12pow10__table.length ? _M0FPC14json12pow10__table[_p] : $oob();
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _tmp = self.mantissa;
    const _p = Number(BigInt.asIntN(32, shift)) | 0;
    const _bind = _M0FPC14json12checked__mul(_tmp, _p >>> 0 < _M0FPC14json17int__pow10__table.length ? _M0FPC14json17int__pow10__table[_p] : $oob());
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!(fast !== fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!(fast$2 !== fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      const _p = _c;
      _tmp$2 = _p <= 65535 ? 1 : 2;
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = ctx.input;
          const _scanner_data_start_448 = _scanner_data_447.start;
          const _scan_cursor_453 = ctx.offset;
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _scanner_data_447.str.charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_scanner_data_447.str.charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              const _p = _match_end_450 - _scanner_data_start_448 | 0;
              ctx.offset = _p;
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$2 = _start_445 - _scanner_data_start_448 | 0;
              ctx.offset = _p$2;
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(escape);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const _p = end - run_start | 0;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_p < 32 ? _p : 32);
  const _p$2 = ctx.input;
  const base = _p$2.start;
  const _p$3 = ctx.input;
  const input = _p$3.str;
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(buf.val);
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const _p = ctx.input;
        const base = _p.start;
        const _p$2 = ctx.input;
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_p$2.str.substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = ctx.input;
  const _scanner_data_start_267 = _scanner_data_266.start;
  const _scan_cursor_301 = ctx.offset;
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _scanner_data_266.str.charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _scanner_data_266.str.charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _scanner_data_266.str.charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _scanner_data_266.str.charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _scanner_data_266.str.charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _scanner_data_266.str.charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_scanner_data_266.str.charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _scanner_data_266.str.charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _scanner_data_266.str.charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_scanner_data_266.str.charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_scanner_data_266.str.charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_scanner_data_266.str.charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_scanner_data_266.str.charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      const _p = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      const _p$2 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _p$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _p$3 = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6String(_p$3));
    }
    case 2: {
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      const _p$4 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$4;
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Number(_n, repr));
    }
    case 8: {
      const _p$5 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$5;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      const _p$6 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$6;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json4True__);
    }
    case 10: {
      const _p$7 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$7;
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0DTPC14json4Json5False__);
    }
    case 1: {
      const _p$8 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$8;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      const _p$9 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$9;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      const _p$10 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$10;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      const _p$11 = _match_end_269 - _scanner_data_start_267 | 0;
      ctx.offset = _p$11;
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$12 = _start_264 - _scanner_data_start_267 | 0;
      ctx.offset = _p$12;
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = ctx.input;
  const _scanner_data_start_627 = _scanner_data_626.start;
  const _scan_cursor_637 = ctx.offset;
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _scanner_data_626.str.charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _scanner_data_626.str.charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      const _p = _match_end_629 - _scanner_data_start_627 | 0;
      ctx.offset = _p;
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      const _p$2 = _start_624 - _scanner_data_start_627 | 0;
      ctx.offset = _p$2;
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = ctx.input;
  const _scanner_data_start_661 = _scanner_data_660.start;
  const _scan_cursor_671 = ctx.offset;
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _scanner_data_660.str.charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _scanner_data_660.str.charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      const _p$3 = _match_end_663 - _scanner_data_start_661 | 0;
      ctx.offset = _p$3;
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      const _p$4 = _start_658 - _scanner_data_start_661 | 0;
      ctx.offset = _p$4;
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = new _M0DTPC14json4Json6Object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = new _M0DTPC14json4Json5Array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(_vec, value$2);
          const _scanner_data_510 = ctx.input;
          const _scanner_data_start_511 = _scanner_data_510.start;
          const _scan_cursor_522 = ctx.offset;
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _scanner_data_510.str.charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _scanner_data_510.str.charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              const _p = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$2 = _match_end_513 - _scanner_data_start_511 | 0;
              ctx.offset = _p$2;
              _tmp$3 = new _M0DTPC14json4Json5Array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$3 = _start_508 - _scanner_data_start_511 | 0;
              ctx.offset = _p$3;
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = ctx.input;
          const _scanner_data_start_549 = _scanner_data_548.start;
          const _scan_cursor_560 = ctx.offset;
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _scanner_data_548.str.charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _scanner_data_548.str.charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              const _p$4 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$4;
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              const _p$5 = _match_end_551 - _scanner_data_start_549 | 0;
              ctx.offset = _p$5;
              _tmp$3 = new _M0DTPC14json4Json6Object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              const _p$6 = _start_546 - _scanner_data_start_549 | 0;
              ctx.offset = _p$6;
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json5Array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(vec, value);
    const _scanner_data_590 = ctx.input;
    const _scanner_data_start_591 = _scanner_data_590.start;
    const _scan_cursor_602 = ctx.offset;
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _scanner_data_590.str.charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _scanner_data_590.str.charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        const _p = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_593 - _scanner_data_start_591 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json5Array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_588 - _scanner_data_start_591 | 0;
        ctx.offset = _p$3;
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(new _M0DTPC14json4Json6Object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = ctx.input;
    const _scanner_data_start_700 = _scanner_data_699.start;
    const _scan_cursor_711 = ctx.offset;
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _scanner_data_699.str.charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _scanner_data_699.str.charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        const _p = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p;
        continue _L;
      }
      case 1: {
        const _p$2 = _match_end_702 - _scanner_data_start_700 | 0;
        ctx.offset = _p$2;
        _tmp = new _M0DTPC14json4Json6Object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        const _p$3 = _start_697 - _scanner_data_start_700 | 0;
        ctx.offset = _p$3;
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUssEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGssE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0FPC14math3sin(_tmp) {
  return Math.sin(_tmp);
}
function _M0FPC14math3cos(_tmp) {
  return Math.cos(_tmp);
}
function _M0FPC14math5atan2(_tmp, _tmp$2) {
  return Math.atan2(_tmp, _tmp$2);
}
function _M0FP315white_2dbear2337moonrbd4math3vec(x, y, z) {
  return new _M0TP315white_2dbear2337moonrbd4math4Vec3(x, y, z);
}
function _M0FP315white_2dbear2337moonrbd4math4zero() {
  return _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 0);
}
function _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a, b) {
  return _M0FP315white_2dbear2337moonrbd4math3vec(a.x + b.x, a.y + b.y, a.z + b.z);
}
function _M0MP315white_2dbear2337moonrbd4math4Vec35scale(a, k) {
  return _M0FP315white_2dbear2337moonrbd4math3vec(a.x * k, a.y * k, a.z * k);
}
function _M0MP315white_2dbear2337moonrbd4math4Vec35minus(a, b) {
  return _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(b, -1));
}
function _M0MP315white_2dbear2337moonrbd4math4Vec33neg(a) {
  return _M0FP315white_2dbear2337moonrbd4math3vec(-a.x, -a.y, -a.z);
}
function _M0MP315white_2dbear2337moonrbd4math4Vec35cross(a, b) {
  return _M0FP315white_2dbear2337moonrbd4math3vec(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);
}
function _M0MP315white_2dbear2337moonrbd4math4Vec34norm(a) {
  return Math.sqrt(a.x * a.x + a.y * a.y + a.z * a.z);
}
function _M0MP315white_2dbear2337moonrbd4math4Vec34unit(a) {
  const n = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(a);
  return n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value && n > 0 ? new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(a, 1 / n)) : _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Vec34unitN6recordS3938, "math/vec3.mbt:56:39-56:59@white-bear233/moonrbd");
}
function _M0FP315white_2dbear2337moonrbd4math8diagonal(x, y, z) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0FP315white_2dbear2337moonrbd4math3vec(x, 0, 0), _M0FP315white_2dbear2337moonrbd4math3vec(0, y, 0), _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, z));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat310from__rows(row0, row1, row2) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(row0, row1, row2);
}
function _M0MP315white_2dbear2337moonrbd4math4Mat310from__cols(c0, c1, c2) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0FP315white_2dbear2337moonrbd4math3vec(c0.x, c1.x, c2.x), _M0FP315white_2dbear2337moonrbd4math3vec(c0.y, c1.y, c2.y), _M0FP315white_2dbear2337moonrbd4math3vec(c0.z, c1.z, c2.z));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat35apply(self, v) {
  const _p = self.row0;
  const _tmp = _p.x * v.x + _p.y * v.y + _p.z * v.z;
  const _p$2 = self.row1;
  const _tmp$2 = _p$2.x * v.x + _p$2.y * v.y + _p$2.z * v.z;
  const _p$3 = self.row2;
  return _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, _tmp$2, _p$3.x * v.x + _p$3.y * v.y + _p$3.z * v.z);
}
function _M0MP315white_2dbear2337moonrbd4math4Mat39transpose(self) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0FP315white_2dbear2337moonrbd4math3vec(self.row0.x, self.row1.x, self.row2.x), _M0FP315white_2dbear2337moonrbd4math3vec(self.row0.y, self.row1.y, self.row2.y), _M0FP315white_2dbear2337moonrbd4math3vec(self.row0.z, self.row1.z, self.row2.z));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat33add(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.row0, b.row0), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.row1, b.row1), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.row2, b.row2));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat33sub(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(a.row0, b.row0), _M0MP315white_2dbear2337moonrbd4math4Vec35minus(a.row1, b.row1), _M0MP315white_2dbear2337moonrbd4math4Vec35minus(a.row2, b.row2));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat35scale(self, k) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(self.row0, k), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(self.row1, k), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(self.row2, k));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat33mul(a, b) {
  const bt = _M0MP315white_2dbear2337moonrbd4math4Mat39transpose(b);
  const _p = a.row0;
  const _p$2 = bt.row0;
  const _tmp = _p.x * _p$2.x + _p.y * _p$2.y + _p.z * _p$2.z;
  const _p$3 = a.row0;
  const _p$4 = bt.row1;
  const _tmp$2 = _p$3.x * _p$4.x + _p$3.y * _p$4.y + _p$3.z * _p$4.z;
  const _p$5 = a.row0;
  const _p$6 = bt.row2;
  const _tmp$3 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, _tmp$2, _p$5.x * _p$6.x + _p$5.y * _p$6.y + _p$5.z * _p$6.z);
  const _p$7 = a.row1;
  const _p$8 = bt.row0;
  const _tmp$4 = _p$7.x * _p$8.x + _p$7.y * _p$8.y + _p$7.z * _p$8.z;
  const _p$9 = a.row1;
  const _p$10 = bt.row1;
  const _tmp$5 = _p$9.x * _p$10.x + _p$9.y * _p$10.y + _p$9.z * _p$10.z;
  const _p$11 = a.row1;
  const _p$12 = bt.row2;
  const _tmp$6 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$4, _tmp$5, _p$11.x * _p$12.x + _p$11.y * _p$12.y + _p$11.z * _p$12.z);
  const _p$13 = a.row2;
  const _p$14 = bt.row0;
  const _tmp$7 = _p$13.x * _p$14.x + _p$13.y * _p$14.y + _p$13.z * _p$14.z;
  const _p$15 = a.row2;
  const _p$16 = bt.row1;
  const _tmp$8 = _p$15.x * _p$16.x + _p$15.y * _p$16.y + _p$15.z * _p$16.z;
  const _p$17 = a.row2;
  const _p$18 = bt.row2;
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_tmp$3, _tmp$6, _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$7, _tmp$8, _p$17.x * _p$18.x + _p$17.y * _p$18.y + _p$17.z * _p$18.z));
}
function _M0FP315white_2dbear2337moonrbd4math5outer(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math4Mat3(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(b, a.x), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(b, a.y), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(b, a.z));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvalues(self) {
  const a01 = self.row0.y;
  const a02 = self.row0.z;
  const a12 = self.row1.z;
  let _tmp;
  const _p = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(self.row0);
  if (_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value) {
    let _tmp$2;
    const _p$2 = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(self.row1);
    if (_p$2 >= _M0FPB18double__min__value && _p$2 <= _M0FPB18double__max__value) {
      const _p$3 = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(self.row2);
      _tmp$2 = _p$3 >= _M0FPB18double__min__value && _p$3 <= _M0FPB18double__max__value;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (Math.abs(a01 - self.row1.x) <= 1e-012 * (1 + Math.abs(a01)) && (Math.abs(a02 - self.row2.x) <= 1e-012 * (1 + Math.abs(a02)) && Math.abs(a12 - self.row2.y) <= 1e-012 * (1 + Math.abs(a12)))) {
      let a_buf = [self.row0.x, 0.5 * (a01 + self.row1.x), 0.5 * (a02 + self.row2.x), 0.5 * (a01 + self.row1.x), self.row1.y, 0.5 * (a12 + self.row2.y), 0.5 * (a02 + self.row2.x), 0.5 * (a12 + self.row2.y), self.row2.z];
      let a_len = 9;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < 24) {
          let max_off = 0;
          let p = 0;
          let q = 1;
          let _bind_buf = [_M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN5tupleS3964, _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN5tupleS3965, _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN5tupleS3966];
          let _bind_len = 3;
          const _bind = _bind_len;
          const _bind$2 = _bind_buf;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind) {
              const pair = _bind$2[_$2];
              const _bind$3 = (Math.imul(pair._0, 3) | 0) + pair._1 | 0;
              if (_bind$3 < 0 || _bind$3 >= a_len) {
                $panic();
              }
              const v = Math.abs(a_buf[_bind$3]);
              if (v > max_off) {
                max_off = v;
                p = pair._0;
                q = pair._1;
              }
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (max_off <= 1e-015) {
            break;
          }
          const _bind$3 = (Math.imul(p, 3) | 0) + p | 0;
          if (_bind$3 < 0 || _bind$3 >= a_len) {
            $panic();
          }
          const app = a_buf[_bind$3];
          const _bind$4 = (Math.imul(q, 3) | 0) + q | 0;
          if (_bind$4 < 0 || _bind$4 >= a_len) {
            $panic();
          }
          const aqq = a_buf[_bind$4];
          const _bind$5 = (Math.imul(p, 3) | 0) + q | 0;
          if (_bind$5 < 0 || _bind$5 >= a_len) {
            $panic();
          }
          const apq = a_buf[_bind$5];
          const tau = (aqq - app) / (2 * apq);
          const t = tau >= 0 ? 1 / (tau + Math.sqrt(1 + tau * tau)) : -1 / (-tau + Math.sqrt(1 + tau * tau));
          const c = 1 / Math.sqrt(1 + t * t);
          const s = t * c;
          const r = (3 - p | 0) - q | 0;
          const _bind$6 = (Math.imul(r, 3) | 0) + p | 0;
          if (_bind$6 < 0 || _bind$6 >= a_len) {
            $panic();
          }
          const arp = a_buf[_bind$6];
          const _bind$7 = (Math.imul(r, 3) | 0) + q | 0;
          if (_bind$7 < 0 || _bind$7 >= a_len) {
            $panic();
          }
          const arq = a_buf[_bind$7];
          const _bind$8 = (Math.imul(p, 3) | 0) + p | 0;
          const _bind$9 = app - t * apq;
          if (_bind$8 < 0 || _bind$8 >= a_len) {
            $panic();
          }
          a_buf[_bind$8] = _bind$9;
          const _bind$10 = (Math.imul(q, 3) | 0) + q | 0;
          const _bind$11 = aqq + t * apq;
          if (_bind$10 < 0 || _bind$10 >= a_len) {
            $panic();
          }
          a_buf[_bind$10] = _bind$11;
          const _bind$12 = (Math.imul(p, 3) | 0) + q | 0;
          if (_bind$12 < 0 || _bind$12 >= a_len) {
            $panic();
          }
          a_buf[_bind$12] = 0;
          const _bind$13 = (Math.imul(q, 3) | 0) + p | 0;
          if (_bind$13 < 0 || _bind$13 >= a_len) {
            $panic();
          }
          a_buf[_bind$13] = 0;
          const nrp = c * arp - s * arq;
          const nrq = s * arp + c * arq;
          const _bind$14 = (Math.imul(r, 3) | 0) + p | 0;
          if (_bind$14 < 0 || _bind$14 >= a_len) {
            $panic();
          }
          a_buf[_bind$14] = nrp;
          const _bind$15 = (Math.imul(p, 3) | 0) + r | 0;
          if (_bind$15 < 0 || _bind$15 >= a_len) {
            $panic();
          }
          a_buf[_bind$15] = nrp;
          const _bind$16 = (Math.imul(r, 3) | 0) + q | 0;
          if (_bind$16 < 0 || _bind$16 >= a_len) {
            $panic();
          }
          a_buf[_bind$16] = nrq;
          const _bind$17 = (Math.imul(q, 3) | 0) + r | 0;
          if (_bind$17 < 0 || _bind$17 >= a_len) {
            $panic();
          }
          a_buf[_bind$17] = nrq;
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (0 >= a_len) {
        $panic();
      }
      let e0 = a_buf[0];
      if (4 >= a_len) {
        $panic();
      }
      let e1 = a_buf[4];
      if (8 >= a_len) {
        $panic();
      }
      let e2 = a_buf[8];
      if (e0 > e1) {
        const tmp = e0;
        e0 = e1;
        e1 = tmp;
      }
      if (e1 > e2) {
        const tmp = e1;
        e1 = e2;
        e2 = tmp;
      }
      if (e0 > e1) {
        const tmp = e0;
        e0 = e1;
        e1 = tmp;
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math3vec(e0, e1, e2));
    } else {
      return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN6recordS3967, "math/vec3.mbt:182:5-182:42@white-bear233/moonrbd");
    }
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvaluesN6recordS3968, "math/vec3.mbt:177:5-177:34@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd4math4Quat10from__wxyz(w, x, y, z) {
  return new _M0TP315white_2dbear2337moonrbd4math4Quat(x, y, z, w);
}
function _M0MP315white_2dbear2337moonrbd4math4Quat4imag(q) {
  return _M0FP315white_2dbear2337moonrbd4math3vec(q.x, q.y, q.z);
}
function _M0FP315white_2dbear2337moonrbd4math10quaternion(v, w) {
  return new _M0TP315white_2dbear2337moonrbd4math4Quat(v.x, v.y, v.z, w);
}
function _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(q) {
  const _p = _M0MP315white_2dbear2337moonrbd4math4Quat4imag(q);
  const _p$2 = _M0MP315white_2dbear2337moonrbd4math4Quat4imag(q);
  const n = Math.sqrt(_p.x * _p$2.x + _p.y * _p$2.y + _p.z * _p$2.z + q.w * q.w);
  return n > 0 && (n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value) ? new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math10quaternion(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), 1 / n), q.w / n)) : _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Quat10normalizedN6recordS4030, "math/vec3.mbt:292:39-292:65@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd4math4Quat7compose(q, r) {
  const _tmp = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), r.w), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(r), q.w)), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), _M0MP315white_2dbear2337moonrbd4math4Quat4imag(r)));
  const _tmp$2 = q.w * r.w;
  const _p = _M0MP315white_2dbear2337moonrbd4math4Quat4imag(q);
  const _p$2 = _M0MP315white_2dbear2337moonrbd4math4Quat4imag(r);
  return _M0FP315white_2dbear2337moonrbd4math10quaternion(_tmp, _tmp$2 - (_p.x * _p$2.x + _p.y * _p$2.y + _p.z * _p$2.z));
}
function _M0MP315white_2dbear2337moonrbd4math4Quat7inverse(q) {
  return _M0FP315white_2dbear2337moonrbd4math10quaternion(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), -1), q.w);
}
function _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(q, v) {
  const t = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), v), 2);
  return _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(v, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(t, q.w)), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), t));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat310from__quat(q) {
  return _M0MP315white_2dbear2337moonrbd4math4Mat310from__cols(_M0MP315white_2dbear2337moonrbd4math4Quat6rotate(q, _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0)), _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(q, _M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0)), _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(q, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1)));
}
function _M0MP315white_2dbear2337moonrbd4math4Mat38to__quat(self) {
  const m00 = self.row0.x;
  const m01 = self.row0.y;
  const m02 = self.row0.z;
  const m10 = self.row1.x;
  const m11 = self.row1.y;
  const m12 = self.row1.z;
  const m20 = self.row2.x;
  const m21 = self.row2.y;
  const m22 = self.row2.z;
  const tr = m00 + m11 + m22;
  let q;
  if (tr > 0) {
    const s = Math.sqrt(tr + 1) * 2;
    const _bind = 0.25 * s;
    const _bind$2 = (m21 - m12) / s;
    const _bind$3 = (m02 - m20) / s;
    const _bind$4 = (m10 - m01) / s;
    q = new _M0TP315white_2dbear2337moonrbd4math4Quat(_bind$2, _bind$3, _bind$4, _bind);
  } else {
    if (m00 >= m11 && m00 >= m22) {
      const s = Math.sqrt(1 + m00 - m11 - m22) * 2;
      const _bind = (m21 - m12) / s;
      const _bind$2 = 0.25 * s;
      const _bind$3 = (m01 + m10) / s;
      const _bind$4 = (m02 + m20) / s;
      q = new _M0TP315white_2dbear2337moonrbd4math4Quat(_bind$2, _bind$3, _bind$4, _bind);
    } else {
      if (m11 >= m22) {
        const s = Math.sqrt(1 + m11 - m00 - m22) * 2;
        const _bind = (m02 - m20) / s;
        const _bind$2 = (m01 + m10) / s;
        const _bind$3 = 0.25 * s;
        const _bind$4 = (m12 + m21) / s;
        q = new _M0TP315white_2dbear2337moonrbd4math4Quat(_bind$2, _bind$3, _bind$4, _bind);
      } else {
        const s = Math.sqrt(1 + m22 - m00 - m11) * 2;
        const _bind = (m10 - m01) / s;
        const _bind$2 = (m02 + m20) / s;
        const _bind$3 = (m12 + m21) / s;
        const _bind$4 = 0.25 * s;
        q = new _M0TP315white_2dbear2337moonrbd4math4Quat(_bind$2, _bind$3, _bind$4, _bind);
      }
    }
  }
  return _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(q);
}
function _M0FP315white_2dbear2337moonrbd4math8so3__exp(v) {
  const t = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(v);
  const s = t < 1e-006 ? 0.5 - t * t / 48 : _M0FPC14math3sin(t / 2) / t;
  return _M0FP315white_2dbear2337moonrbd4math10quaternion(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(v, s), _M0FPC14math3cos(t / 2));
}
function _M0MP315white_2dbear2337moonrbd4math4Quat3log(q) {
  const n = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q));
  const sign = q.w < 0 ? -1 : 1;
  return n < 1e-012 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), 2 * sign) : _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Quat4imag(q), sign * 2 * _M0FPC14math5atan2(n, Math.abs(q.w)) / n);
}
function _M0MP315white_2dbear2337moonrbd4math4Quat17from__axis__angle(axis, angle) {
  if (angle >= _M0FPB18double__min__value && angle <= _M0FPB18double__max__value) {
    const _bind = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(axis);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_tmp, angle)));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Quat17from__axis__angleN6recordS4078, "math/vec3.mbt:373:34-373:58@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd4math4Quat11from__euler(seq, angles) {
  const chars = _M0MPC16string6String9to__array(seq);
  if (chars.len === 3) {
    let vals_buf = [angles.x, angles.y, angles.z];
    let vals_len = 3;
    let intrinsic = true;
    let seen_case = false;
    const rots = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4QuatE([], 0);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < 3) {
        if (i < 0 || i >= chars.len) {
          $panic();
        }
        const c = chars.buf[i];
        let _bind;
        switch (c) {
          case 120: {
            _bind = { _0: true, _1: _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0) };
            break;
          }
          case 121: {
            _bind = { _0: true, _1: _M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0) };
            break;
          }
          case 122: {
            _bind = { _0: true, _1: _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1) };
            break;
          }
          case 88: {
            _bind = { _0: false, _1: _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0) };
            break;
          }
          case 89: {
            _bind = { _0: false, _1: _M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0) };
            break;
          }
          case 90: {
            _bind = { _0: false, _1: _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1) };
            break;
          }
          default: {
            const _bind$2 = _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Quat11from__eulerN6recordS4081, "math/vec3.mbt:397:12-397:41@white-bear233/moonrbd");
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _bind = _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
        const _is_lower = _bind._0;
        const _axis = _bind._1;
        if (!seen_case) {
          intrinsic = _is_lower;
          seen_case = true;
        } else {
          const _p = intrinsic;
          if (!(_p === _is_lower)) {
            const _bind$3 = _M0FPB4failGuE(_M0MP315white_2dbear2337moonrbd4math4Quat11from__eulerN6recordS4082, "math/vec3.mbt:403:7-403:49@white-bear233/moonrbd");
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              _ok._0;
            } else {
              return _bind$3;
            }
          }
        }
        if (i < 0 || i >= vals_len) {
          $panic();
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(rots, _M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_axis, vals_buf[i])));
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let q;
    if (intrinsic) {
      if (0 >= rots.len) {
        $panic();
      }
      const _tmp$2 = rots.buf[0];
      if (1 >= rots.len) {
        $panic();
      }
      const _tmp$3 = _M0MP315white_2dbear2337moonrbd4math4Quat7compose(_tmp$2, rots.buf[1]);
      if (2 >= rots.len) {
        $panic();
      }
      q = _M0MP315white_2dbear2337moonrbd4math4Quat7compose(_tmp$3, rots.buf[2]);
    } else {
      if (2 >= rots.len) {
        $panic();
      }
      const _tmp$2 = rots.buf[2];
      if (1 >= rots.len) {
        $panic();
      }
      const _tmp$3 = _M0MP315white_2dbear2337moonrbd4math4Quat7compose(_tmp$2, rots.buf[1]);
      if (0 >= rots.len) {
        $panic();
      }
      q = _M0MP315white_2dbear2337moonrbd4math4Quat7compose(_tmp$3, rots.buf[0]);
    }
    return _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(q);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math4Quat11from__eulerN6recordS4083, "math/vec3.mbt:383:36-383:67@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd4math4Quat12from__xyaxes(x_axis, y_axis) {
  const _bind = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(x_axis);
  let x;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    x = _ok._0;
  } else {
    return _bind;
  }
  const y_proj = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(y_axis, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(x, x.x * y_axis.x + x.y * y_axis.y + x.z * y_axis.z));
  const _bind$2 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(y_proj);
  let y;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    y = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(x, y));
  let z;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    z = _ok._0;
  } else {
    return _bind$3;
  }
  return _M0MP315white_2dbear2337moonrbd4math4Mat38to__quat(_M0MP315white_2dbear2337moonrbd4math4Mat310from__cols(x, y, z));
}
function _M0MP315white_2dbear2337moonrbd4math4Quat11from__zaxis(z_axis) {
  const _bind = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(z_axis);
  let z;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    z = _ok._0;
  } else {
    return _bind;
  }
  const up = _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1);
  const c = up.x * z.x + up.y * z.y + up.z * z.z;
  if (c >= 0.999999999999) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022);
  }
  if (c <= -0.999999999999) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd4math4Quat11from__zaxisN6recordS4105);
  }
  const axis = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(up, z);
  const angle = _M0FPC14math5atan2(_M0MP315white_2dbear2337moonrbd4math4Vec34norm(axis), c);
  const _bind$2 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(axis);
  let _tmp;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp = _ok._0;
  } else {
    return _bind$2;
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4QuatRPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_tmp, angle)));
}
function _M0FP315white_2dbear2337moonrbd4math8identity() {
  return new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math10quaternion(_M0FP315white_2dbear2337moonrbd4math4zero(), 1));
}
function _M0MP315white_2dbear2337moonrbd4math3SE37compose(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.p, _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(a.r, b.p)), _M0MP315white_2dbear2337moonrbd4math4Quat7compose(a.r, b.r));
}
function _M0MP315white_2dbear2337moonrbd4math3SE37inverse(a) {
  const r = _M0MP315white_2dbear2337moonrbd4math4Quat7inverse(a.r);
  const _bind = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(r, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(a.p, -1));
  return new _M0TP315white_2dbear2337moonrbd4math3SE3(_bind, r);
}
function _M0MP315white_2dbear2337moonrbd4math3SE310act__point(a, pt) {
  return _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.p, _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(a.r, pt));
}
function _M0MP315white_2dbear2337moonrbd4math3SE315act__inv__point(a, pt) {
  return _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(_M0MP315white_2dbear2337moonrbd4math4Quat7inverse(a.r), _M0MP315white_2dbear2337moonrbd4math4Vec35minus(pt, a.p));
}
function _M0FP315white_2dbear2337moonrbd4math8se3__exp(v) {
  const w = v.angular;
  const t = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(w);
  const t2 = t * t;
  let a;
  let b;
  _L: {
    if (t < 0.001) {
      a = 0.5 - t2 / 24;
      b = 0.16666666666666666 - t2 / 120;
      break _L;
    } else {
      a = (1 - _M0FPC14math3cos(t)) / t2;
      b = (t - _M0FPC14math3sin(t)) / (t * t2);
      break _L;
    }
  }
  const k = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(w, v.linear);
  const _bind = _M0FP315white_2dbear2337moonrbd4math8so3__exp(w);
  const _bind$2 = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(v.linear, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(k, a)), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(w, k), b));
  return new _M0TP315white_2dbear2337moonrbd4math3SE3(_bind$2, _bind);
}
function _M0MP315white_2dbear2337moonrbd4math3SE33log(x) {
  const w = _M0MP315white_2dbear2337moonrbd4math4Quat3log(x.r);
  const t = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(w);
  const k = t < 0.001 ? 0.083333333333333329 + t * t / 720 : (1 - t * 0.5 * _M0FPC14math3cos(t / 2) / _M0FPC14math3sin(t / 2)) / (t * t);
  const c = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(w, x.p);
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(x.p, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(c, 0.5)), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(w, c), k)), w);
}
function _M0MP315white_2dbear2337moonrbd4math6Motion4plus(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.linear, b.linear), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.angular, b.angular));
}
function _M0MP315white_2dbear2337moonrbd4math6Motion5cross(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.angular, b.linear), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.linear, b.angular)), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.angular, b.angular));
}
function _M0MP315white_2dbear2337moonrbd4math6Motion12cross__force(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math5Force(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.angular, b.f), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.angular, b.tau), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.linear, b.f)));
}
function _M0MP315white_2dbear2337moonrbd4math5Force4zero() {
  return new _M0TP315white_2dbear2337moonrbd4math5Force(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math4zero());
}
function _M0MP315white_2dbear2337moonrbd4math5Force4plus(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math5Force(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.f, b.f), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.tau, b.tau));
}
function _M0MP315white_2dbear2337moonrbd4math5Force5minus(a, b) {
  return new _M0TP315white_2dbear2337moonrbd4math5Force(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(a.f, b.f), _M0MP315white_2dbear2337moonrbd4math4Vec35minus(a.tau, b.tau));
}
function _M0MP315white_2dbear2337moonrbd4math3SE311act__motion(x, v) {
  const w = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(x.r, v.angular);
  const _bind = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Quat6rotate(x.r, v.linear), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(x.p, w));
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_bind, w);
}
function _M0MP315white_2dbear2337moonrbd4math3SE316act__inv__motion(x, v) {
  const rt = _M0MP315white_2dbear2337moonrbd4math4Quat7inverse(x.r);
  const _bind = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(rt, v.angular);
  const _bind$2 = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(rt, _M0MP315white_2dbear2337moonrbd4math4Vec35minus(v.linear, _M0MP315white_2dbear2337moonrbd4math4Vec35cross(x.p, v.angular)));
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_bind$2, _bind);
}
function _M0MP315white_2dbear2337moonrbd4math3SE310act__force(x, v) {
  const f = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(x.r, v.f);
  return new _M0TP315white_2dbear2337moonrbd4math5Force(f, _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Quat6rotate(x.r, v.tau), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(x.p, f)));
}
function _M0FP315white_2dbear2337moonrbd4math6matrix(rows, cols, entry) {
  const _p = Math.imul(rows, cols) | 0;
  let _tmp;
  if (_p <= 0) {
    _tmp = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
    let _tmp$2 = 0;
    while (true) {
      const _p$3 = _tmp$2;
      if (_p$3 < _p) {
        const _p$4 = entry(_p$3 / cols | 0, _p$3 % cols | 0);
        _p$2.buf[_p$3] = _p$4;
        _tmp$2 = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp = _p$2;
  }
  return new _M0TP315white_2dbear2337moonrbd4math8DenseMat(rows, cols, _tmp);
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(m, i, j) {
  const _bind = m.entries;
  const _bind$2 = (Math.imul(i, m.cols) | 0) + j | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  return _bind.buf[_bind$2];
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(m) {
  return _M0FP315white_2dbear2337moonrbd4math6matrix(m.cols, m.rows, (i, j) => _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(m, j, i));
}
function _M0FP315white_2dbear2337moonrbd4math7inertia(mass, com, central) {
  let _tmp;
  if (mass > 0) {
    let _tmp$2;
    if (mass >= _M0FPB18double__min__value && mass <= _M0FPB18double__max__value) {
      const _p = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(com);
      _tmp$2 = _p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvalues(central);
    let eigs;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      eigs = _ok._0;
    } else {
      return _bind;
    }
    return eigs.x > 0 && (eigs.y > 0 && eigs.z > 0) ? (eigs.x + eigs.y >= eigs.z * 0.999999999 ? new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math7Inertia(mass, com, central)) : _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4math7inertiaN6recordS4170, "math/spatial.mbt:185:5-185:66@white-bear233/moonrbd")) : _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4math7inertiaN6recordS4171, "math/spatial.mbt:182:5-182:52@white-bear233/moonrbd");
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4math7inertiaN6recordS4172, "math/spatial.mbt:178:5-178:43@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd4math8massless() {
  return new _M0TP315white_2dbear2337moonrbd4math7Inertia(0, _M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math8diagonal(0, 0, 0));
}
function _M0MP315white_2dbear2337moonrbd4math7Inertia5apply(i, v) {
  const f = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(v.linear, _M0MP315white_2dbear2337moonrbd4math4Vec35cross(v.angular, i.com)), i.mass);
  return new _M0TP315white_2dbear2337moonrbd4math5Force(f, _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Mat35apply(i.central, v.angular), _M0MP315white_2dbear2337moonrbd4math4Vec35cross(i.com, f)));
}
function _M0MP315white_2dbear2337moonrbd4math3SE312act__inertia(x, i) {
  if (i.mass === 0) {
    return _M0FP315white_2dbear2337moonrbd4math8massless();
  }
  const rot = _M0MP315white_2dbear2337moonrbd4math4Mat310from__quat(x.r);
  return new _M0TP315white_2dbear2337moonrbd4math7Inertia(i.mass, _M0MP315white_2dbear2337moonrbd4math3SE310act__point(x, i.com), _M0MP315white_2dbear2337moonrbd4math4Mat33mul(_M0MP315white_2dbear2337moonrbd4math4Mat33mul(rot, i.central), _M0MP315white_2dbear2337moonrbd4math4Mat39transpose(rot)));
}
function _M0FP315white_2dbear2337moonrbd4math21parallel__axis__shift(mass, d) {
  const d2 = d.x * d.x + d.y * d.y + d.z * d.z;
  return _M0MP315white_2dbear2337moonrbd4math4Mat35scale(_M0MP315white_2dbear2337moonrbd4math4Mat33sub(_M0FP315white_2dbear2337moonrbd4math8diagonal(d2, d2, d2), _M0FP315white_2dbear2337moonrbd4math5outer(d, d)), mass);
}
function _M0MP315white_2dbear2337moonrbd4math7Inertia4plus(a, b) {
  if (a.mass === 0) {
    return b;
  }
  if (b.mass === 0) {
    return a;
  }
  const mass = a.mass + b.mass;
  const com = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(a.com, a.mass), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(b.com, b.mass)), 1 / mass);
  const da = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(a.com, com);
  const db = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.com, com);
  const central = _M0MP315white_2dbear2337moonrbd4math4Mat33add(_M0MP315white_2dbear2337moonrbd4math4Mat33add(_M0MP315white_2dbear2337moonrbd4math4Mat33add(a.central, _M0FP315white_2dbear2337moonrbd4math21parallel__axis__shift(a.mass, da)), b.central), _M0FP315white_2dbear2337moonrbd4math21parallel__axis__shift(b.mass, db));
  return new _M0TP315white_2dbear2337moonrbd4math7Inertia(mass, com, central);
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(rows, cols) {
  return new _M0TP315white_2dbear2337moonrbd4math8DenseMat(rows, cols, _M0MPC15array5Array4makeGdE(Math.imul(rows, cols) | 0, 0));
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat8identity(n) {
  return _M0FP315white_2dbear2337moonrbd4math6matrix(n, n, (i, j) => i === j ? 1 : 0);
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat4copy(m) {
  return new _M0TP315white_2dbear2337moonrbd4math8DenseMat(m.rows, m.cols, _M0MPC15array5Array4copyGdE(m.entries));
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(m, i, j, v) {
  const _bind = m.entries;
  const _bind$2 = (Math.imul(i, m.cols) | 0) + j | 0;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  _bind.buf[_bind$2] = v;
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(a, b) {
  return a.cols === b.rows ? _M0FP315white_2dbear2337moonrbd4math6matrix(a.rows, b.cols, (i, j) => {
    let s = 0;
    const _bind = a.cols;
    let _tmp = 0;
    while (true) {
      const k = _tmp;
      if (k < _bind) {
        s = s + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, i, k) * _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(b, k, j);
        _tmp = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return s;
  }) : $panic("incompatible matrix shapes");
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(a, x) {
  if (a.cols === x.len) {
    const _p = a.rows;
    if (_p <= 0) {
      return new _M0TPB5ArrayGdE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          let _p$4 = 0;
          const _p$5 = a.cols;
          let _tmp$2 = 0;
          while (true) {
            const _p$6 = _tmp$2;
            if (_p$6 < _p$5) {
              const _tmp$3 = _p$4;
              const _tmp$4 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, _p$3, _p$6);
              if (_p$6 < 0 || _p$6 >= x.len) {
                $panic();
              }
              _p$4 = _tmp$3 + _tmp$4 * x.buf[_p$6];
              _tmp$2 = _p$6 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _p$6 = _p$4;
          _p$2.buf[_p$3] = _p$6;
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _p$2;
    }
  } else {
    return $panic("incompatible vector length");
  }
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat8cholesky(a) {
  if (a.rows === a.cols) {
    const l = _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(a.rows, a.cols);
    const _bind = a.rows;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        let _tmp$2 = 0;
        let _tmp$3 = 0 <= i;
        while (true) {
          const j = _tmp$2;
          const _more = _tmp$3;
          if (_more) {
            let d = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, i, j);
            let _tmp$4;
            const _p = d;
            if (_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value) {
              let _tmp$5;
              const _p$2 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, j, i);
              if (_p$2 >= _M0FPB18double__min__value && _p$2 <= _M0FPB18double__max__value) {
                _tmp$5 = Math.abs(d - _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, j, i)) <= 1e-013 * (1 + Math.abs(d));
              } else {
                _tmp$5 = false;
              }
              _tmp$4 = _tmp$5;
            } else {
              _tmp$4 = false;
            }
            if (_tmp$4) {
              let _tmp$5 = 0;
              while (true) {
                const k = _tmp$5;
                if (k < j) {
                  d = d - _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, i, k) * _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, j, k);
                  _tmp$5 = k + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              if (i === j) {
                let _tmp$6;
                if (d > 0) {
                  const _p$2 = d;
                  _tmp$6 = _p$2 >= _M0FPB18double__min__value && _p$2 <= _M0FPB18double__max__value;
                } else {
                  _tmp$6 = false;
                }
                if (_tmp$6) {
                  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(l, i, j, Math.sqrt(d));
                } else {
                  const _bind$2 = _M0FPB4failGuE(_M0MP315white_2dbear2337moonrbd4math8DenseMat8choleskyN6recordS4220, "math/linalg.mbt:113:11-113:50@white-bear233/moonrbd");
                  if (_bind$2.$tag === 1) {
                    const _ok = _bind$2;
                    _ok._0;
                  } else {
                    return _bind$2;
                  }
                }
              } else {
                _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(l, i, j, d / _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, j, j));
              }
            } else {
              const _bind$2 = _M0FPB4failGuE(_M0MP315white_2dbear2337moonrbd4math8DenseMat8choleskyN6recordS4221, "math/linalg.mbt:106:9-106:49@white-bear233/moonrbd");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
            }
            _tmp$2 = j + 1 | 0;
            _tmp$3 = j < i;
            continue;
          } else {
            break;
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(l);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math8DenseMat8choleskyN6recordS4222, "math/linalg.mbt:98:33-98:63@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd4math8DenseMat13solve__factor(l, b) {
  const x = _M0MPC15array5Array4copyGdE(b);
  const _bind = l.rows;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = 0;
      while (true) {
        const k = _tmp$2;
        if (k < i) {
          if (i < 0 || i >= x.len) {
            $panic();
          }
          const _tmp$3 = x.buf[i];
          const _tmp$4 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, i, k);
          if (k < 0 || k >= x.len) {
            $panic();
          }
          const _bind$2 = _tmp$3 - _tmp$4 * x.buf[k];
          if (i < 0 || i >= x.len) {
            $panic();
          }
          x.buf[i] = _bind$2;
          _tmp$2 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (i < 0 || i >= x.len) {
        $panic();
      }
      const _bind$2 = x.buf[i] / _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, i, i);
      if (i < 0 || i >= x.len) {
        $panic();
      }
      x.buf[i] = _bind$2;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = l.rows;
  let _tmp$2 = 0;
  while (true) {
    const p = _tmp$2;
    if (p < _bind$2) {
      const i = (l.rows - 1 | 0) - p | 0;
      const _bind$3 = i + 1 | 0;
      const _bind$4 = l.rows;
      let _tmp$3 = _bind$3;
      while (true) {
        const k = _tmp$3;
        if (k < _bind$4) {
          if (i < 0 || i >= x.len) {
            $panic();
          }
          const _tmp$4 = x.buf[i];
          const _tmp$5 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, k, i);
          if (k < 0 || k >= x.len) {
            $panic();
          }
          const _bind$5 = _tmp$4 - _tmp$5 * x.buf[k];
          if (i < 0 || i >= x.len) {
            $panic();
          }
          x.buf[i] = _bind$5;
          _tmp$3 = k + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (i < 0 || i >= x.len) {
        $panic();
      }
      const _bind$5 = x.buf[i] / _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(l, i, i);
      if (i < 0 || i >= x.len) {
        $panic();
      }
      x.buf[i] = _bind$5;
      _tmp$2 = p + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return x;
}
function _M0FP315white_2dbear2337moonrbd4math14tree__cholesky(m, parents) {
  const n = m.rows;
  if (m.rows === m.cols && parents.len === n) {
    let _tmp = 0;
    while (true) {
      const k = _tmp;
      if (k < n) {
        if (k < 0 || k >= parents.len) {
          $panic();
        }
        const p = parents.buf[k];
        if (p >= -1 && p < k) {
        } else {
          const _bind = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4254, "math/linalg.mbt:168:35-168:68@white-bear233/moonrbd");
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        _tmp = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const a = _M0MP315white_2dbear2337moonrbd4math8DenseMat4copy(m);
    const l = _M0MP315white_2dbear2337moonrbd4math8DenseMat8identity(n);
    const d = _M0MPC15array5Array4makeGdE(n, 0);
    let _tmp$2 = 0;
    while (true) {
      const back = _tmp$2;
      if (back < n) {
        const k = (n - 1 | 0) - back | 0;
        const dk = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, k, k);
        if (dk > 0 && (dk >= _M0FPB18double__min__value && dk <= _M0FPB18double__max__value)) {
          if (k < 0 || k >= d.len) {
            $panic();
          }
          d.buf[k] = dk;
          if (k < 0 || k >= parents.len) {
            $panic();
          }
          let i = parents.buf[k];
          while (true) {
            if (i >= 0) {
              const aki = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, k, i);
              if (aki >= _M0FPB18double__min__value && aki <= _M0FPB18double__max__value) {
                const lki = aki / dk;
                _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(l, k, i, lki);
                let j = i;
                while (true) {
                  if (j >= 0) {
                    const lkj = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, k, j) / dk;
                    _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(a, i, j, _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(a, i, j) - aki * lkj);
                    const _bind = j;
                    if (_bind < 0 || _bind >= parents.len) {
                      $panic();
                    }
                    j = parents.buf[_bind];
                    continue;
                  } else {
                    break;
                  }
                }
                const _bind = i;
                if (_bind < 0 || _bind >= parents.len) {
                  $panic();
                }
                i = parents.buf[_bind];
              } else {
                const _bind = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4255, "math/linalg.mbt:183:36-183:67@white-bear233/moonrbd");
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
              continue;
            } else {
              break;
            }
          }
        } else {
          const _bind = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4256, "math/linalg.mbt:177:7-177:46@white-bear233/moonrbd");
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        _tmp$2 = back + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math12TreeCholeskyRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math12TreeCholesky(n, _M0MPC15array5Array4copyGiE(parents), l, d));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4math14tree__choleskyN6recordS4257, "math/linalg.mbt:164:5-164:50@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd4math12TreeCholesky5solve(self, b) {
  if (b.len === self.n) {
    const x = _M0MPC15array5Array4copyGdE(b);
    const _bind = self.n;
    let _tmp = 0;
    while (true) {
      const back = _tmp;
      if (back < _bind) {
        const k = (self.n - 1 | 0) - back | 0;
        if (k < 0 || k >= x.len) {
          $panic();
        }
        const yk = x.buf[k];
        const _bind$2 = self.parents;
        if (k < 0 || k >= _bind$2.len) {
          $panic();
        }
        let i = _bind$2.buf[k];
        while (true) {
          if (i >= 0) {
            const _bind$3 = i;
            const _bind$4 = i;
            if (_bind$4 < 0 || _bind$4 >= x.len) {
              $panic();
            }
            const _bind$5 = x.buf[_bind$4] - _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(self.l, k, i) * yk;
            if (_bind$3 < 0 || _bind$3 >= x.len) {
              $panic();
            }
            x.buf[_bind$3] = _bind$5;
            const _bind$6 = self.parents;
            const _bind$7 = i;
            if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
              $panic();
            }
            i = _bind$6.buf[_bind$7];
            continue;
          } else {
            break;
          }
        }
        _tmp = back + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$2 = self.n;
    let _tmp$2 = 0;
    while (true) {
      const k = _tmp$2;
      if (k < _bind$2) {
        if (k < 0 || k >= x.len) {
          $panic();
        }
        const _tmp$3 = x.buf[k];
        const _bind$3 = self.d;
        if (k < 0 || k >= _bind$3.len) {
          $panic();
        }
        const _bind$4 = _tmp$3 / _bind$3.buf[k];
        if (k < 0 || k >= x.len) {
          $panic();
        }
        x.buf[k] = _bind$4;
        _tmp$2 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$3 = self.n;
    let _tmp$3 = 0;
    while (true) {
      const k = _tmp$3;
      if (k < _bind$3) {
        if (k < 0 || k >= x.len) {
          $panic();
        }
        let s = x.buf[k];
        const _bind$4 = self.parents;
        if (k < 0 || k >= _bind$4.len) {
          $panic();
        }
        let i = _bind$4.buf[k];
        while (true) {
          if (i >= 0) {
            const _tmp$4 = s;
            const _tmp$5 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(self.l, k, i);
            const _bind$5 = i;
            if (_bind$5 < 0 || _bind$5 >= x.len) {
              $panic();
            }
            s = _tmp$4 - _tmp$5 * x.buf[_bind$5];
            const _bind$6 = self.parents;
            const _bind$7 = i;
            if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
              $panic();
            }
            i = _bind$6.buf[_bind$7];
            continue;
          } else {
            break;
          }
        }
        const _bind$5 = s;
        if (k < 0 || k >= x.len) {
          $panic();
        }
        x.buf[k] = _bind$5;
        _tmp$3 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(x);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd4math12TreeCholesky5solveN6recordS4280, "math/linalg.mbt:204:37-204:71@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd4math12TreeCholesky7inverse(self) {
  const inv = _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(self.n, self.n);
  const e = _M0MPC15array5Array4makeGdE(self.n, 0);
  const _bind = self.n;
  let _tmp = 0;
  while (true) {
    const col = _tmp;
    if (col < _bind) {
      if (col < 0 || col >= e.len) {
        $panic();
      }
      e.buf[col] = 1;
      const _bind$2 = _M0MP315white_2dbear2337moonrbd4math12TreeCholesky5solve(self, e);
      let x;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        x = _ok._0;
      } else {
        return _bind$2;
      }
      if (col < 0 || col >= e.len) {
        $panic();
      }
      e.buf[col] = 0;
      const _bind$3 = self.n;
      let _tmp$2 = 0;
      while (true) {
        const row = _tmp$2;
        if (row < _bind$3) {
          if (row < 0 || row >= x.len) {
            $panic();
          }
          _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(inv, row, col, x.buf[row]);
          _tmp$2 = row + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = col + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(inv);
}
function _M0MP315white_2dbear2337moonrbd5model5Model7neutral(m) {
  const q = _M0MPC15array5Array4makeGdE(m.nq, 0);
  const _bind = m.joints;
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const j = _bind[_];
      const _bind$3 = j.body.joint;
      switch (_bind$3.$tag) {
        case 3: {
          const _bind$4 = j.iq + 2 | 0;
          if (_bind$4 < 0 || _bind$4 >= q.len) {
            $panic();
          }
          q.buf[_bind$4] = 1;
          break;
        }
        case 4: {
          const _bind$5 = j.iq + 3 | 0;
          if (_bind$5 < 0 || _bind$5 >= q.len) {
            $panic();
          }
          q.buf[_bind$5] = 1;
          break;
        }
        case 5: {
          const _bind$6 = j.iq + 6 | 0;
          if (_bind$6 < 0 || _bind$6 >= q.len) {
            $panic();
          }
          q.buf[_bind$6] = 1;
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return q;
}
function _M0FP315white_2dbear2337moonrbd5model7triplet(a, i) {
  if (i < 0 || i >= a.len) {
    $panic();
  }
  const _tmp = a.buf[i];
  const _bind = i + 1 | 0;
  if (_bind < 0 || _bind >= a.len) {
    $panic();
  }
  const _tmp$2 = a.buf[_bind];
  const _bind$2 = i + 2 | 0;
  if (_bind$2 < 0 || _bind$2 >= a.len) {
    $panic();
  }
  return _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, _tmp$2, a.buf[_bind$2]);
}
function _M0FP315white_2dbear2337moonrbd5model8rotation(q, i) {
  if (i < 0 || i >= q.len) {
    $panic();
  }
  const _tmp = q.buf[i];
  const _bind = i + 1 | 0;
  if (_bind < 0 || _bind >= q.len) {
    $panic();
  }
  const _tmp$2 = q.buf[_bind];
  const _bind$2 = i + 2 | 0;
  if (_bind$2 < 0 || _bind$2 >= q.len) {
    $panic();
  }
  const _tmp$3 = q.buf[_bind$2];
  const _bind$3 = i + 3 | 0;
  if (_bind$3 < 0 || _bind$3 >= q.len) {
    $panic();
  }
  return new _M0TP315white_2dbear2337moonrbd4math4Quat(_tmp, _tmp$2, _tmp$3, q.buf[_bind$3]);
}
function _M0FP315white_2dbear2337moonrbd5model4save(q, i, r) {
  const _bind = r.x;
  if (i < 0 || i >= q.len) {
    $panic();
  }
  q.buf[i] = _bind;
  const _bind$2 = i + 1 | 0;
  const _bind$3 = r.y;
  if (_bind$2 < 0 || _bind$2 >= q.len) {
    $panic();
  }
  q.buf[_bind$2] = _bind$3;
  const _bind$4 = i + 2 | 0;
  const _bind$5 = r.z;
  if (_bind$4 < 0 || _bind$4 >= q.len) {
    $panic();
  }
  q.buf[_bind$4] = _bind$5;
  const _bind$6 = i + 3 | 0;
  const _bind$7 = r.w;
  if (_bind$6 < 0 || _bind$6 >= q.len) {
    $panic();
  }
  q.buf[_bind$6] = _bind$7;
}
function _M0FP315white_2dbear2337moonrbd5model13normalize__cs(c, s) {
  const n = Math.sqrt(c * c + s * s);
  return n > 0 && (n >= _M0FPB18double__min__value && n <= _M0FPB18double__max__value) ? new _M0DTPC16result6ResultGUddERPC15error5ErrorE2Ok({ _0: c / n, _1: s / n }) : _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd5model13normalize__csN6recordS4353, "model/manifold.mbt:36:39-36:73@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd5model5Model9normalize(m, q) {
  if (q.len === m.nq) {
    const out = _M0MPC15array5Array4copyGdE(q);
    const _bind = m.joints;
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const j = _bind[_];
        const _bind$3 = j.body.joint;
        switch (_bind$3.$tag) {
          case 3: {
            const _bind$4 = j.iq + 2 | 0;
            if (_bind$4 < 0 || _bind$4 >= q.len) {
              $panic();
            }
            const _tmp$2 = q.buf[_bind$4];
            const _bind$5 = j.iq + 3 | 0;
            if (_bind$5 < 0 || _bind$5 >= q.len) {
              $panic();
            }
            const _bind$6 = _M0FP315white_2dbear2337moonrbd5model13normalize__cs(_tmp$2, q.buf[_bind$5]);
            let _bind$7;
            if (_bind$6.$tag === 1) {
              const _ok = _bind$6;
              _bind$7 = _ok._0;
            } else {
              return _bind$6;
            }
            const _c = _bind$7._0;
            const _s = _bind$7._1;
            const _bind$8 = j.iq + 2 | 0;
            if (_bind$8 < 0 || _bind$8 >= out.len) {
              $panic();
            }
            out.buf[_bind$8] = _c;
            const _bind$9 = j.iq + 3 | 0;
            if (_bind$9 < 0 || _bind$9 >= out.len) {
              $panic();
            }
            out.buf[_bind$9] = _s;
            break;
          }
          case 4: {
            const _tmp$3 = j.iq;
            const _bind$10 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(_M0FP315white_2dbear2337moonrbd5model8rotation(q, j.iq));
            let _tmp$4;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$4 = _ok._0;
            } else {
              return _bind$10;
            }
            _M0FP315white_2dbear2337moonrbd5model4save(out, _tmp$3, _tmp$4);
            break;
          }
          case 5: {
            const _tmp$5 = j.iq + 3 | 0;
            const _bind$11 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(_M0FP315white_2dbear2337moonrbd5model8rotation(q, j.iq + 3 | 0));
            let _tmp$6;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              _tmp$6 = _ok._0;
            } else {
              return _bind$11;
            }
            _M0FP315white_2dbear2337moonrbd5model4save(out, _tmp$5, _tmp$6);
            break;
          }
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd5model5Model9normalizeN6recordS4357, "model/manifold.mbt:42:35-42:74@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, q) {
  const _bind = j.body.joint;
  switch (_bind.$tag) {
    case 0: {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math8identity());
    }
    case 1: {
      const _Revolute = _bind;
      const _axis = _Revolute._0;
      const _tmp = _M0FP315white_2dbear2337moonrbd4math4zero();
      const _bind$2 = j.iq;
      if (_bind$2 < 0 || _bind$2 >= q.len) {
        $panic();
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp, _M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_axis, q.buf[_bind$2]))));
    }
    case 2: {
      const _Prismatic = _bind;
      const _axis$2 = _Prismatic._0;
      const _bind$3 = j.iq;
      if (_bind$3 < 0 || _bind$3 >= q.len) {
        $panic();
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_axis$2, q.buf[_bind$3]), _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022));
    }
    case 3: {
      const _bind$4 = j.iq + 2 | 0;
      if (_bind$4 < 0 || _bind$4 >= q.len) {
        $panic();
      }
      const _tmp$2 = q.buf[_bind$4];
      const _bind$5 = j.iq + 3 | 0;
      if (_bind$5 < 0 || _bind$5 >= q.len) {
        $panic();
      }
      const _bind$6 = _M0FP315white_2dbear2337moonrbd5model13normalize__cs(_tmp$2, q.buf[_bind$5]);
      let _bind$7;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _bind$7 = _ok._0;
      } else {
        return _bind$6;
      }
      const _c = _bind$7._0;
      const _s = _bind$7._1;
      const theta = _M0FPC14math5atan2(_s, _c);
      const _bind$8 = j.iq;
      if (_bind$8 < 0 || _bind$8 >= q.len) {
        $panic();
      }
      const _tmp$3 = q.buf[_bind$8];
      const _bind$9 = j.iq + 1 | 0;
      if (_bind$9 < 0 || _bind$9 >= q.len) {
        $panic();
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0FP315white_2dbear2337moonrbd4math3vec(_tmp$3, q.buf[_bind$9], 0), _M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0FP315white_2dbear2337moonrbd4math3vec(0, 0, theta))));
    }
    case 4: {
      const _tmp$4 = _M0FP315white_2dbear2337moonrbd4math4zero();
      const _bind$10 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(_M0FP315white_2dbear2337moonrbd5model8rotation(q, j.iq));
      let _tmp$5;
      if (_bind$10.$tag === 1) {
        const _ok = _bind$10;
        _tmp$5 = _ok._0;
      } else {
        return _bind$10;
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp$4, _tmp$5));
    }
    default: {
      const _tmp$6 = _M0FP315white_2dbear2337moonrbd5model7triplet(q, j.iq);
      const _bind$11 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(_M0FP315white_2dbear2337moonrbd5model8rotation(q, j.iq + 3 | 0));
      let _tmp$7;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$7 = _ok._0;
      } else {
        return _bind$11;
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp$6, _tmp$7));
    }
  }
}
function _M0MP315white_2dbear2337moonrbd5model5Joint4pose(j, q) {
  const _tmp = j.body.placement;
  const _bind = _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, q);
  let _tmp$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp$2 = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd4math3SE37compose(_tmp, _tmp$2));
}
function _M0FP315white_2dbear2337moonrbd5model12zero__motion() {
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math4zero());
}
function _M0MP315white_2dbear2337moonrbd5model5Joint6motion(j, v) {
  const _bind = j.body.joint;
  switch (_bind.$tag) {
    case 0: {
      return _M0FP315white_2dbear2337moonrbd5model12zero__motion();
    }
    case 1: {
      const _Revolute = _bind;
      const _axis = _Revolute._0;
      const _tmp = _M0FP315white_2dbear2337moonrbd4math4zero();
      const _bind$2 = j.iv;
      if (_bind$2 < 0 || _bind$2 >= v.len) {
        $panic();
      }
      return new _M0TP315white_2dbear2337moonrbd4math6Motion(_tmp, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_axis, v.buf[_bind$2]));
    }
    case 2: {
      const _Prismatic = _bind;
      const _axis$2 = _Prismatic._0;
      const _bind$3 = j.iv;
      if (_bind$3 < 0 || _bind$3 >= v.len) {
        $panic();
      }
      return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_axis$2, v.buf[_bind$3]), _M0FP315white_2dbear2337moonrbd4math4zero());
    }
    case 3: {
      const _bind$4 = j.iv;
      if (_bind$4 < 0 || _bind$4 >= v.len) {
        $panic();
      }
      const _tmp$2 = v.buf[_bind$4];
      const _bind$5 = j.iv + 1 | 0;
      if (_bind$5 < 0 || _bind$5 >= v.len) {
        $panic();
      }
      const _tmp$3 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$2, v.buf[_bind$5], 0);
      const _bind$6 = j.iv + 2 | 0;
      if (_bind$6 < 0 || _bind$6 >= v.len) {
        $panic();
      }
      return new _M0TP315white_2dbear2337moonrbd4math6Motion(_tmp$3, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, v.buf[_bind$6]));
    }
    case 4: {
      return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd5model7triplet(v, j.iv));
    }
    default: {
      return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd5model7triplet(v, j.iv), _M0FP315white_2dbear2337moonrbd5model7triplet(v, j.iv + 3 | 0));
    }
  }
}
function _M0MP315white_2dbear2337moonrbd5model5Model9integrate(m, q, step) {
  if (step.len === m.nv) {
    const _bind = _M0MP315white_2dbear2337moonrbd5model5Model9normalize(m, q);
    let out;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      out = _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = m.joints;
    const _bind$3 = _bind$2.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$3) {
        const j = _bind$2[_];
        const i = j.iq;
        _L: {
          _L$2: {
            const _bind$4 = j.body.joint;
            switch (_bind$4.$tag) {
              case 0: {
                break;
              }
              case 1: {
                break _L$2;
              }
              case 2: {
                break _L$2;
              }
              case 3: {
                const _bind$5 = _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, out);
                let cur;
                if (_bind$5.$tag === 1) {
                  const _ok = _bind$5;
                  cur = _ok._0;
                } else {
                  return _bind$5;
                }
                const next = _M0MP315white_2dbear2337moonrbd4math3SE37compose(cur, _M0FP315white_2dbear2337moonrbd4math8se3__exp(_M0MP315white_2dbear2337moonrbd5model5Joint6motion(j, step)));
                const theta = _M0MP315white_2dbear2337moonrbd4math4Quat3log(next.r).z;
                const _bind$6 = next.p.x;
                if (i < 0 || i >= out.len) {
                  $panic();
                }
                out.buf[i] = _bind$6;
                const _bind$7 = i + 1 | 0;
                const _bind$8 = next.p.y;
                if (_bind$7 < 0 || _bind$7 >= out.len) {
                  $panic();
                }
                out.buf[_bind$7] = _bind$8;
                const _bind$9 = i + 2 | 0;
                const _bind$10 = _M0FPC14math3cos(theta);
                if (_bind$9 < 0 || _bind$9 >= out.len) {
                  $panic();
                }
                out.buf[_bind$9] = _bind$10;
                const _bind$11 = i + 3 | 0;
                const _bind$12 = _M0FPC14math3sin(theta);
                if (_bind$11 < 0 || _bind$11 >= out.len) {
                  $panic();
                }
                out.buf[_bind$11] = _bind$12;
                break;
              }
              case 4: {
                const _bind$13 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(_M0MP315white_2dbear2337moonrbd4math4Quat7compose(_M0FP315white_2dbear2337moonrbd5model8rotation(out, i), _M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0FP315white_2dbear2337moonrbd5model7triplet(step, j.iv))));
                let next_r;
                if (_bind$13.$tag === 1) {
                  const _ok = _bind$13;
                  next_r = _ok._0;
                } else {
                  return _bind$13;
                }
                _M0FP315white_2dbear2337moonrbd5model4save(out, i, next_r);
                break;
              }
              default: {
                const x = new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0FP315white_2dbear2337moonrbd5model7triplet(out, i), _M0FP315white_2dbear2337moonrbd5model8rotation(out, i + 3 | 0));
                const next$2 = _M0MP315white_2dbear2337moonrbd4math3SE37compose(x, _M0FP315white_2dbear2337moonrbd4math8se3__exp(_M0MP315white_2dbear2337moonrbd5model5Joint6motion(j, step)));
                const _bind$14 = next$2.p.x;
                if (i < 0 || i >= out.len) {
                  $panic();
                }
                out.buf[i] = _bind$14;
                const _bind$15 = i + 1 | 0;
                const _bind$16 = next$2.p.y;
                if (_bind$15 < 0 || _bind$15 >= out.len) {
                  $panic();
                }
                out.buf[_bind$15] = _bind$16;
                const _bind$17 = i + 2 | 0;
                const _bind$18 = next$2.p.z;
                if (_bind$17 < 0 || _bind$17 >= out.len) {
                  $panic();
                }
                out.buf[_bind$17] = _bind$18;
                const _tmp$2 = i + 3 | 0;
                const _bind$19 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(next$2.r);
                let _tmp$3;
                if (_bind$19.$tag === 1) {
                  const _ok = _bind$19;
                  _tmp$3 = _ok._0;
                } else {
                  return _bind$19;
                }
                _M0FP315white_2dbear2337moonrbd5model4save(out, _tmp$2, _tmp$3);
              }
            }
            break _L;
          }
          if (i < 0 || i >= out.len) {
            $panic();
          }
          const _tmp$2 = out.buf[i];
          const _bind$4 = j.iv;
          if (_bind$4 < 0 || _bind$4 >= step.len) {
            $panic();
          }
          const _bind$5 = _tmp$2 + step.buf[_bind$4];
          if (i < 0 || i >= out.len) {
            $panic();
          }
          out.buf[i] = _bind$5;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(out);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0MP315white_2dbear2337moonrbd5model5Model9integrateN6recordS4405, "model/manifold.mbt:107:38-107:71@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd5model5Model10difference(m, q1, q2) {
  const _bind = _M0MP315white_2dbear2337moonrbd5model5Model9normalize(m, q1);
  let n1;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    n1 = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0MP315white_2dbear2337moonrbd5model5Model9normalize(m, q2);
  let n2;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    n2 = _ok._0;
  } else {
    return _bind$2;
  }
  const v = _M0MPC15array5Array4makeGdE(m.nv, 0);
  const _bind$3 = m.joints;
  const _bind$4 = _bind$3.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const j = _bind$3[_];
      const i = j.iq;
      const iv = j.iv;
      _L: {
        _L$2: {
          const _bind$5 = j.body.joint;
          switch (_bind$5.$tag) {
            case 0: {
              break;
            }
            case 1: {
              break _L$2;
            }
            case 2: {
              break _L$2;
            }
            case 3: {
              const _bind$6 = _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, n1);
              let x1;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                x1 = _ok._0;
              } else {
                return _bind$6;
              }
              const _bind$7 = _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, n2);
              let x2;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                x2 = _ok._0;
              } else {
                return _bind$7;
              }
              const d = _M0MP315white_2dbear2337moonrbd4math3SE33log(_M0MP315white_2dbear2337moonrbd4math3SE37compose(_M0MP315white_2dbear2337moonrbd4math3SE37inverse(x1), x2));
              const _bind$8 = d.linear.x;
              if (iv < 0 || iv >= v.len) {
                $panic();
              }
              v.buf[iv] = _bind$8;
              const _bind$9 = iv + 1 | 0;
              const _bind$10 = d.linear.y;
              if (_bind$9 < 0 || _bind$9 >= v.len) {
                $panic();
              }
              v.buf[_bind$9] = _bind$10;
              const _bind$11 = iv + 2 | 0;
              const _bind$12 = d.angular.z;
              if (_bind$11 < 0 || _bind$11 >= v.len) {
                $panic();
              }
              v.buf[_bind$11] = _bind$12;
              break;
            }
            case 4: {
              const r1 = _M0FP315white_2dbear2337moonrbd5model8rotation(n1, i);
              const r2 = _M0FP315white_2dbear2337moonrbd5model8rotation(n2, i);
              const w = _M0MP315white_2dbear2337moonrbd4math4Quat3log(_M0MP315white_2dbear2337moonrbd4math4Quat7compose(_M0MP315white_2dbear2337moonrbd4math4Quat7inverse(r1), r2));
              const _bind$13 = w.x;
              if (iv < 0 || iv >= v.len) {
                $panic();
              }
              v.buf[iv] = _bind$13;
              const _bind$14 = iv + 1 | 0;
              const _bind$15 = w.y;
              if (_bind$14 < 0 || _bind$14 >= v.len) {
                $panic();
              }
              v.buf[_bind$14] = _bind$15;
              const _bind$16 = iv + 2 | 0;
              const _bind$17 = w.z;
              if (_bind$16 < 0 || _bind$16 >= v.len) {
                $panic();
              }
              v.buf[_bind$16] = _bind$17;
              break;
            }
            default: {
              const _bind$18 = _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, n1);
              let x1$2;
              if (_bind$18.$tag === 1) {
                const _ok = _bind$18;
                x1$2 = _ok._0;
              } else {
                return _bind$18;
              }
              const _bind$19 = _M0FP315white_2dbear2337moonrbd5model18joint__delta__pose(j, n2);
              let x2$2;
              if (_bind$19.$tag === 1) {
                const _ok = _bind$19;
                x2$2 = _ok._0;
              } else {
                return _bind$19;
              }
              const d$2 = _M0MP315white_2dbear2337moonrbd4math3SE33log(_M0MP315white_2dbear2337moonrbd4math3SE37compose(_M0MP315white_2dbear2337moonrbd4math3SE37inverse(x1$2), x2$2));
              const _bind$20 = d$2.linear.x;
              if (iv < 0 || iv >= v.len) {
                $panic();
              }
              v.buf[iv] = _bind$20;
              const _bind$21 = iv + 1 | 0;
              const _bind$22 = d$2.linear.y;
              if (_bind$21 < 0 || _bind$21 >= v.len) {
                $panic();
              }
              v.buf[_bind$21] = _bind$22;
              const _bind$23 = iv + 2 | 0;
              const _bind$24 = d$2.linear.z;
              if (_bind$23 < 0 || _bind$23 >= v.len) {
                $panic();
              }
              v.buf[_bind$23] = _bind$24;
              const _bind$25 = iv + 3 | 0;
              const _bind$26 = d$2.angular.x;
              if (_bind$25 < 0 || _bind$25 >= v.len) {
                $panic();
              }
              v.buf[_bind$25] = _bind$26;
              const _bind$27 = iv + 4 | 0;
              const _bind$28 = d$2.angular.y;
              if (_bind$27 < 0 || _bind$27 >= v.len) {
                $panic();
              }
              v.buf[_bind$27] = _bind$28;
              const _bind$29 = iv + 5 | 0;
              const _bind$30 = d$2.angular.z;
              if (_bind$29 < 0 || _bind$29 >= v.len) {
                $panic();
              }
              v.buf[_bind$29] = _bind$30;
            }
          }
          break _L;
        }
        if (i < 0 || i >= n2.len) {
          $panic();
        }
        const _tmp$2 = n2.buf[i];
        if (i < 0 || i >= n1.len) {
          $panic();
        }
        const _bind$5 = _tmp$2 - n1.buf[i];
        if (iv < 0 || iv >= v.len) {
          $panic();
        }
        v.buf[iv] = _bind$5;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(v);
}
function _M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded() {
  return new _M0TP315white_2dbear2337moonrbd5model10JointLimit(_M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__);
}
function _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7default() {
  return new _M0TP315white_2dbear2337moonrbd5model15ContactMaterial(_M0FP315white_2dbear2337moonrbd4math3vec(1, 0.005, 0.0001), 3, 1, 1, _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7defaultN5tupleS4485, _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7defaultN5tupleS4486);
}
function _M0FP315white_2dbear2337moonrbd5model11joint__dims(joint) {
  switch (joint.$tag) {
    case 0: {
      return _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4487;
    }
    case 1: {
      return _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4488;
    }
    case 2: {
      return _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4489;
    }
    case 3: {
      return _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4490;
    }
    case 4: {
      return _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4491;
    }
    default: {
      return _M0FP315white_2dbear2337moonrbd5model11joint__dimsN5tupleS4492;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd5model19build__full_2einner(bodies, frames, limits, dynamics, geoms, actuators, gravity, timestep) {
  let _tmp;
  const _p = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(gravity);
  if (_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value) {
    _tmp = timestep > 0 && (timestep >= _M0FPB18double__min__value && timestep <= _M0FPB18double__max__value);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const nq = new _M0TPB8MutLocalGiE(0);
    const nv = new _M0TPB8MutLocalGiE(0);
    const _bind = [];
    const names = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
    const last_dof = new _M0TPB5ArrayGiE([], 0);
    const dof_parents_arr = new _M0TPB5ArrayGiE([], 0);
    const _bind$2 = _M0MPC15array13ReadOnlyArray5makeiGRP315white_2dbear2337moonrbd5model5JointEHRPC15error5Error(bodies.len, (i) => {
      if (i < 0 || i >= bodies.len) {
        $panic();
      }
      const b = bodies.buf[i];
      if (b.parent >= -1 && (b.parent < i && !_M0MPB3Map8containsGsbE(names, b.name))) {
        _M0MPB3Map3setGsbE(names, b.name, true);
        const _bind$3 = b.joint;
        let joint;
        switch (_bind$3.$tag) {
          case 1: {
            const _Revolute = _bind$3;
            const _axis = _Revolute._0;
            const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(_axis);
            let _tmp$2;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp$2 = _ok._0;
            } else {
              return _bind$4;
            }
            joint = new _M0DTP315white_2dbear2337moonrbd5model9JointType8Revolute(_tmp$2);
            break;
          }
          case 2: {
            const _Prismatic = _bind$3;
            const _axis$2 = _Prismatic._0;
            const _bind$5 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(_axis$2);
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              return _bind$5;
            }
            joint = new _M0DTP315white_2dbear2337moonrbd5model9JointType9Prismatic(_tmp$3);
            break;
          }
          default: {
            joint = _bind$3;
          }
        }
        const _bind$6 = _M0FP315white_2dbear2337moonrbd5model11joint__dims(joint);
        const _q = _bind$6._0;
        const _v = _bind$6._1;
        const _tmp$4 = b.placement.p;
        const _bind$7 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(b.placement.r);
        let _tmp$5;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$5 = _ok._0;
        } else {
          return _bind$7;
        }
        const placement = new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp$4, _tmp$5);
        let ancestor_dof;
        if (b.parent < 0) {
          ancestor_dof = -1;
        } else {
          const _bind$8 = b.parent;
          if (_bind$8 < 0 || _bind$8 >= last_dof.len) {
            $panic();
          }
          ancestor_dof = last_dof.buf[_bind$8];
        }
        let _tmp$6 = 0;
        while (true) {
          const k = _tmp$6;
          if (k < _v) {
            const parent_dof = k === 0 ? ancestor_dof : (nv.val + k | 0) - 1 | 0;
            _M0MPC15array5Array4pushGiE(dof_parents_arr, parent_dof);
            _tmp$6 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGiE(last_dof, _v > 0 ? (nv.val + _v | 0) - 1 | 0 : ancestor_dof);
        const j = new _M0TP315white_2dbear2337moonrbd5model5Joint(new _M0TP315white_2dbear2337moonrbd5model4Body(b.name, b.parent, joint, placement, b.inertia), nq.val, nv.val, _v);
        nq.val = nq.val + _q | 0;
        nv.val = nv.val + _v | 0;
        return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5JointRPC15error5ErrorE2Ok(j);
      } else {
        const _bind$3 = `invalid parent or duplicate body: ${b.name}`;
        return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length), "model/joint.mbt:193:7-193:58@white-bear233/moonrbd");
      }
    });
    let joints;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      joints = _ok._0;
    } else {
      return _bind$2;
    }
    const n = joints.length;
    let resolved_limits;
    if (limits.len === 0) {
      resolved_limits = _M0MPC15array13ReadOnlyArray5makeiGRP315white_2dbear2337moonrbd5model10JointLimitE(n, (_discard_) => _M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded());
    } else {
      if (limits.len === n) {
        resolved_limits = _M0MPC15array13ReadOnlyArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model10JointLimitE(limits.buf, 0, limits.len));
      } else {
        const _bind$3 = _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd5model19build__full_2einnerN6recordS4494, "model/joint.mbt:221:39-221:69@white-bear233/moonrbd");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          resolved_limits = _ok._0;
        } else {
          return _bind$3;
        }
      }
    }
    let resolved_dynamics;
    if (dynamics.len === 0) {
      resolved_dynamics = _M0MPC15array13ReadOnlyArray5makeiGRP315white_2dbear2337moonrbd5model13JointDynamicsE(n, (_discard_) => _M0MP315white_2dbear2337moonrbd5model13JointDynamics4zeroN6recordS4484);
    } else {
      if (dynamics.len === n) {
        resolved_dynamics = _M0MPC15array13ReadOnlyArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model13JointDynamicsE(dynamics.buf, 0, dynamics.len));
      } else {
        const _bind$3 = _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd5model19build__full_2einnerN6recordS4495, "model/joint.mbt:227:41-227:73@white-bear233/moonrbd");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          resolved_dynamics = _ok._0;
        } else {
          return _bind$3;
        }
      }
    }
    const all_frames = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model5FrameE([], 0);
    const _bind$3 = [];
    const seen_frames = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
    if (frames.len === 0) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < n) {
          const _bind$4 = (i >>> 0 < joints.length ? joints[i] : $oob()).body.name;
          const _bind$5 = _M0FP315white_2dbear2337moonrbd4math8identity();
          const f = new _M0TP315white_2dbear2337moonrbd5model5Frame(_bind$4, i, _bind$5, 0);
          _M0MPB3Map3setGsbE(seen_frames, _bind$4, true);
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(all_frames, f);
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      const _bind$4 = frames.len;
      const _bind$5 = frames.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const f = _bind$5[_];
          if (f.parent_joint >= -1 && f.parent_joint < n) {
            const _bind$6 = f.name;
            const _bind$7 = f.parent_joint;
            const _tmp$3 = f.placement.p;
            const _bind$8 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(f.placement.r);
            let _tmp$4;
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$4 = _ok._0;
            } else {
              return _bind$8;
            }
            const _bind$9 = new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp$3, _tmp$4);
            const _bind$10 = f.kind;
            const norm_f = new _M0TP315white_2dbear2337moonrbd5model5Frame(_bind$6, _bind$7, _bind$9, _bind$10);
            _M0MPB3Map3setGsbE(seen_frames, _bind$6, true);
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(all_frames, norm_f);
          } else {
            const _bind$6 = `invalid frame parent_joint: ${f.name}`;
            const _bind$7 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length), "model/joint.mbt:246:9-246:54@white-bear233/moonrbd");
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _ok._0;
            } else {
              return _bind$7;
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < n) {
          const name = (i >>> 0 < joints.length ? joints[i] : $oob()).body.name;
          if (!_M0MPB3Map8containsGsbE(seen_frames, name)) {
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(all_frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(name, i, _M0FP315white_2dbear2337moonrbd4math8identity(), 0));
          }
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    const checked_geoms = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model14GeometryObjectE([], 0);
    const _bind$4 = geoms.len;
    const _bind$5 = geoms.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const g = _bind$5[_];
        if (g.parent_joint >= -1 && g.parent_joint < n) {
          const _tmp$3 = g.placement.p;
          const _bind$6 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(g.placement.r);
          let _tmp$4;
          if (_bind$6.$tag === 1) {
            const _ok = _bind$6;
            _tmp$4 = _ok._0;
          } else {
            return _bind$6;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(checked_geoms, new _M0TP315white_2dbear2337moonrbd5model14GeometryObject(g.name, g.parent_joint, new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp$3, _tmp$4), g.shape, g.role, g.material, g.rgba));
        } else {
          const _bind$6 = `invalid geometry parent_joint: ${g.name}`;
          const _bind$7 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length), "model/joint.mbt:270:7-270:55@white-bear233/moonrbd");
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = actuators.len;
    const _bind$7 = actuators.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$6) {
        const a = _bind$7[_];
        if (a.joint_index >= 0 && a.joint_index < n) {
        } else {
          const _bind$8 = `invalid actuator joint_index: ${a.name}`;
          const _bind$9 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$8, 0, _bind$8.length), "model/joint.mbt:279:7-279:54@white-bear233/moonrbd");
          if (_bind$9.$tag === 1) {
            const _ok = _bind$9;
            _ok._0;
          } else {
            return _bind$9;
          }
        }
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model5ModelRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd5model5Model(joints, nq.val, nv.val, _M0MPC15array13ReadOnlyArray11from__arrayGiE(new _M0TPB9ArrayViewGiE(dof_parents_arr.buf, 0, dof_parents_arr.len)), _M0MPC15array13ReadOnlyArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model5FrameE(all_frames.buf, 0, all_frames.len)), resolved_limits, resolved_dynamics, _M0MPC15array13ReadOnlyArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model14GeometryObjectE(checked_geoms.buf, 0, checked_geoms.len)), _M0MPC15array13ReadOnlyArray11from__arrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPB9ArrayViewGRP315white_2dbear2337moonrbd5model12ActuatorSpecE(actuators.buf, 0, actuators.len)), gravity, timestep));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd5model19build__full_2einnerN6recordS4496, "model/joint.mbt:183:5-183:40@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd5model11build__full(bodies, frames$46$opt, limits$46$opt, dynamics$46$opt, geoms$46$opt, actuators$46$opt, gravity$46$opt, timestep$46$opt) {
  let frames;
  if (frames$46$opt === undefined) {
    frames = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model5FrameE([], 0);
  } else {
    const _Some = frames$46$opt;
    frames = _Some;
  }
  let limits;
  if (limits$46$opt === undefined) {
    limits = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model10JointLimitE([], 0);
  } else {
    const _Some = limits$46$opt;
    limits = _Some;
  }
  let dynamics;
  if (dynamics$46$opt === undefined) {
    dynamics = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE([], 0);
  } else {
    const _Some = dynamics$46$opt;
    dynamics = _Some;
  }
  let geoms;
  if (geoms$46$opt === undefined) {
    geoms = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model14GeometryObjectE([], 0);
  } else {
    const _Some = geoms$46$opt;
    geoms = _Some;
  }
  let actuators;
  if (actuators$46$opt === undefined) {
    actuators = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model12ActuatorSpecE([], 0);
  } else {
    const _Some = actuators$46$opt;
    actuators = _Some;
  }
  let gravity;
  if (gravity$46$opt === undefined) {
    gravity = _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -9.81);
  } else {
    const _Some = gravity$46$opt;
    gravity = _Some;
  }
  let timestep;
  if (timestep$46$opt.$tag === 1) {
    const _Some = timestep$46$opt;
    timestep = _Some._0;
  } else {
    timestep = 0.002;
  }
  return _M0FP315white_2dbear2337moonrbd5model19build__full_2einner(bodies, frames, limits, dynamics, geoms, actuators, gravity, timestep);
}
function _M0MP315white_2dbear2337moonrbd5model5Model11find__frame(m, name) {
  const _p = m.frames;
  const _bind = _p.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const _p$2 = m.frames;
      if ((i >>> 0 < _p$2.length ? _p$2[i] : $oob()).name === name) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0MP315white_2dbear2337moonrbd5model5Model4data(m) {
  const _p = m.joints;
  const n = _p.length;
  const _p$2 = m.frames;
  const nf = _p$2.length;
  return new _M0TP315white_2dbear2337moonrbd5model4Data(_M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(n, _M0FP315white_2dbear2337moonrbd4math8identity()), _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(n, _M0FP315white_2dbear2337moonrbd4math8identity()), _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(n, _M0FP315white_2dbear2337moonrbd5model12zero__motion()), _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(n, _M0FP315white_2dbear2337moonrbd5model12zero__motion()), _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(nf, _M0FP315white_2dbear2337moonrbd4math8identity()), _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(n, _M0MP315white_2dbear2337moonrbd4math5Force4zero()), _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(n, _M0FP315white_2dbear2337moonrbd4math8massless()), _M0MPC15array5Array4makeGdE(m.nv, 0), _M0MPC15array5Array4makeGdE(m.nv, 0), _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(m.nv, m.nv), _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(6, m.nv));
}
function _M0FP315white_2dbear2337moonrbd4algo4flat(a, b) {
  return new _M0TPB5ArrayGdE([a.x, a.y, a.z, b.x, b.y, b.z], 6);
}
function _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, v, a) {
  const _p = m.joints;
  const n = _p.length;
  if (d.world.len === n && (d.relative.len === n && (d.velocity.len === n && d.acceleration.len === n))) {
    let _tmp;
    if (q.len === m.nq) {
      let _tmp$2;
      let _tmp$3;
      if (v === undefined) {
        _tmp$3 = a === undefined;
      } else {
        const _Some = v;
        const _x = _Some;
        _tmp$3 = _x.len === m.nv;
      }
      if (_tmp$3) {
        let _tmp$4;
        if (a === undefined) {
          _tmp$4 = true;
        } else {
          const _Some = a;
          const _x = _Some;
          _tmp$4 = _x.len === m.nv;
        }
        _tmp$2 = _tmp$4;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < n) {
          const _p$2 = m.joints;
          const j = i >>> 0 < _p$2.length ? _p$2[i] : $oob();
          const p = j.body.parent;
          const _bind = _M0MP315white_2dbear2337moonrbd5model5Joint4pose(j, q);
          let x;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            x = _ok._0;
          } else {
            return _bind;
          }
          const _bind$2 = d.relative;
          if (i < 0 || i >= _bind$2.len) {
            $panic();
          }
          _bind$2.buf[i] = x;
          const _bind$3 = d.world;
          let _bind$4;
          if (p < 0) {
            _bind$4 = x;
          } else {
            const _bind$5 = d.world;
            if (p < 0 || p >= _bind$5.len) {
              $panic();
            }
            _bind$4 = _M0MP315white_2dbear2337moonrbd4math3SE37compose(_bind$5.buf[p], x);
          }
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          _bind$3.buf[i] = _bind$4;
          let parent_v;
          if (p < 0) {
            parent_v = _M0FP315white_2dbear2337moonrbd5model12zero__motion();
          } else {
            const _tmp$3 = _M0MP315white_2dbear2337moonrbd4math3SE37inverse(x);
            const _bind$5 = d.velocity;
            if (p < 0 || p >= _bind$5.len) {
              $panic();
            }
            parent_v = _M0MP315white_2dbear2337moonrbd4math3SE311act__motion(_tmp$3, _bind$5.buf[p]);
          }
          let vj;
          if (v === undefined) {
            vj = _M0FP315white_2dbear2337moonrbd5model12zero__motion();
          } else {
            const _Some = v;
            const _s = _Some;
            vj = _M0MP315white_2dbear2337moonrbd5model5Joint6motion(j, _s);
          }
          const _bind$5 = d.velocity;
          const _bind$6 = _M0MP315white_2dbear2337moonrbd4math6Motion4plus(parent_v, vj);
          if (i < 0 || i >= _bind$5.len) {
            $panic();
          }
          _bind$5.buf[i] = _bind$6;
          let parent_a;
          if (p < 0) {
            parent_a = _M0FP315white_2dbear2337moonrbd5model12zero__motion();
          } else {
            const _tmp$3 = _M0MP315white_2dbear2337moonrbd4math3SE37inverse(x);
            const _bind$7 = d.acceleration;
            if (p < 0 || p >= _bind$7.len) {
              $panic();
            }
            parent_a = _M0MP315white_2dbear2337moonrbd4math3SE311act__motion(_tmp$3, _bind$7.buf[p]);
          }
          let aj;
          if (a === undefined) {
            aj = _M0FP315white_2dbear2337moonrbd5model12zero__motion();
          } else {
            const _Some = a;
            const _s = _Some;
            aj = _M0MP315white_2dbear2337moonrbd5model5Joint6motion(j, _s);
          }
          const _bind$7 = d.acceleration;
          const _bind$8 = d.velocity;
          if (i < 0 || i >= _bind$8.len) {
            $panic();
          }
          const _bind$9 = _M0MP315white_2dbear2337moonrbd4math6Motion4plus(_M0MP315white_2dbear2337moonrbd4math6Motion4plus(parent_a, _M0MP315white_2dbear2337moonrbd4math6Motion5cross(_bind$8.buf[i], vj)), aj);
          if (i < 0 || i >= _bind$7.len) {
            $panic();
          }
          _bind$7.buf[i] = _bind$9;
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
        }
      }
    } else {
      return _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4algo19forward__kinematicsN6recordS4603, "algo/kinematics.mbt:27:5-27:43@white-bear233/moonrbd");
    }
  } else {
    return _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4algo19forward__kinematicsN6recordS4604, "algo/kinematics.mbt:16:5-16:30@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd4algo7gravity() {
  return _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -9.81);
}
function _M0FP315white_2dbear2337moonrbd4algo12rnea_2einner(m, d, q, v, a, g, f_ext) {
  const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, v, a);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _p = m.joints;
  const n = _p.length;
  if (f_ext === undefined) {
  } else {
    const _Some = f_ext;
    const _ext = _Some;
    if (_ext.len === n) {
    } else {
      const _bind$2 = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4algo12rnea_2einnerN6recordS4639, "algo/rnea.mbt:17:36-17:64@white-bear233/moonrbd");
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  let forces;
  if (n <= 0) {
    forces = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math5ForceE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < n) {
        const _p$4 = m.joints;
        const _p$5 = (_p$3 >>> 0 < _p$4.length ? _p$4[_p$3] : $oob()).body.inertia;
        const _p$6 = d.acceleration;
        if (_p$3 < 0 || _p$3 >= _p$6.len) {
          $panic();
        }
        const _p$7 = _p$6.buf[_p$3];
        const _p$8 = d.acceleration;
        if (_p$3 < 0 || _p$3 >= _p$8.len) {
          $panic();
        }
        const _tmp$2 = _p$8.buf[_p$3].linear;
        const _p$9 = d.world;
        if (_p$3 < 0 || _p$3 >= _p$9.len) {
          $panic();
        }
        const _p$10 = new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(_tmp$2, _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(_M0MP315white_2dbear2337moonrbd4math4Quat7inverse(_p$9.buf[_p$3].r), g)), _p$7.angular);
        const _tmp$3 = _M0MP315white_2dbear2337moonrbd4math7Inertia5apply(_p$5, _p$10);
        const _p$11 = d.velocity;
        if (_p$3 < 0 || _p$3 >= _p$11.len) {
          $panic();
        }
        const _tmp$4 = _p$11.buf[_p$3];
        const _p$12 = d.velocity;
        if (_p$3 < 0 || _p$3 >= _p$12.len) {
          $panic();
        }
        const _p$13 = _M0MP315white_2dbear2337moonrbd4math5Force4plus(_tmp$3, _M0MP315white_2dbear2337moonrbd4math6Motion12cross__force(_tmp$4, _M0MP315white_2dbear2337moonrbd4math7Inertia5apply(_p$5, _p$12.buf[_p$3])));
        let _p$14;
        if (f_ext === undefined) {
          _p$14 = _p$13;
        } else {
          const _p$15 = f_ext;
          const _p$16 = _p$15;
          if (_p$3 < 0 || _p$3 >= _p$16.len) {
            $panic();
          }
          _p$14 = _M0MP315white_2dbear2337moonrbd4math5Force5minus(_p$13, _p$16.buf[_p$3]);
        }
        _p$2.buf[_p$3] = _p$14;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    forces = _p$2;
  }
  const tau = _M0MPC15array5Array4makeGdE(m.nv, 0);
  let _tmp = 0;
  while (true) {
    const back = _tmp;
    if (back < n) {
      const i = (n - 1 | 0) - back | 0;
      const _p$2 = m.joints;
      const j = i >>> 0 < _p$2.length ? _p$2[i] : $oob();
      if (i < 0 || i >= forces.len) {
        $panic();
      }
      const f = forces.buf[i];
      const _bind$2 = d.forces;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      _bind$2.buf[i] = f;
      const _bind$3 = j.body.joint;
      switch (_bind$3.$tag) {
        case 0: {
          break;
        }
        case 1: {
          const _Revolute = _bind$3;
          const _axis = _Revolute._0;
          const _bind$4 = j.iv;
          const _p$3 = f.tau;
          const _bind$5 = _axis.x * _p$3.x + _axis.y * _p$3.y + _axis.z * _p$3.z;
          if (_bind$4 < 0 || _bind$4 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$4] = _bind$5;
          break;
        }
        case 2: {
          const _Prismatic = _bind$3;
          const _axis$2 = _Prismatic._0;
          const _bind$6 = j.iv;
          const _p$4 = f.f;
          const _bind$7 = _axis$2.x * _p$4.x + _axis$2.y * _p$4.y + _axis$2.z * _p$4.z;
          if (_bind$6 < 0 || _bind$6 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$6] = _bind$7;
          break;
        }
        case 3: {
          const _bind$8 = j.iv;
          const _bind$9 = f.f.x;
          if (_bind$8 < 0 || _bind$8 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$8] = _bind$9;
          const _bind$10 = j.iv + 1 | 0;
          const _bind$11 = f.f.y;
          if (_bind$10 < 0 || _bind$10 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$10] = _bind$11;
          const _bind$12 = j.iv + 2 | 0;
          const _bind$13 = f.tau.z;
          if (_bind$12 < 0 || _bind$12 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$12] = _bind$13;
          break;
        }
        case 4: {
          const _bind$14 = j.iv;
          const _bind$15 = f.tau.x;
          if (_bind$14 < 0 || _bind$14 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$14] = _bind$15;
          const _bind$16 = j.iv + 1 | 0;
          const _bind$17 = f.tau.y;
          if (_bind$16 < 0 || _bind$16 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$16] = _bind$17;
          const _bind$18 = j.iv + 2 | 0;
          const _bind$19 = f.tau.z;
          if (_bind$18 < 0 || _bind$18 >= tau.len) {
            $panic();
          }
          tau.buf[_bind$18] = _bind$19;
          break;
        }
        default: {
          const wrench = _M0FP315white_2dbear2337moonrbd4algo4flat(f.f, f.tau);
          let _tmp$2 = 0;
          while (true) {
            const k = _tmp$2;
            if (k < 6) {
              const _bind$20 = j.iv + k | 0;
              if (k < 0 || k >= wrench.len) {
                $panic();
              }
              const _bind$21 = wrench.buf[k];
              if (_bind$20 < 0 || _bind$20 >= tau.len) {
                $panic();
              }
              tau.buf[_bind$20] = _bind$21;
              _tmp$2 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
      }
      const p = j.body.parent;
      if (p >= 0) {
        if (p < 0 || p >= forces.len) {
          $panic();
        }
        const _tmp$3 = forces.buf[p];
        const _bind$20 = d.relative;
        if (i < 0 || i >= _bind$20.len) {
          $panic();
        }
        const _bind$21 = _M0MP315white_2dbear2337moonrbd4math5Force4plus(_tmp$3, _M0MP315white_2dbear2337moonrbd4math3SE310act__force(_bind$20.buf[i], f));
        if (p < 0 || p >= forces.len) {
          $panic();
        }
        forces.buf[p] = _bind$21;
      }
      _tmp = back + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = m.nv;
  let _tmp$2 = 0;
  while (true) {
    const k = _tmp$2;
    if (k < _bind$2) {
      const _bind$3 = d.tau;
      if (k < 0 || k >= tau.len) {
        $panic();
      }
      const _bind$4 = tau.buf[k];
      if (k < 0 || k >= _bind$3.len) {
        $panic();
      }
      _bind$3.buf[k] = _bind$4;
      _tmp$2 = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(tau);
}
function _M0FP315white_2dbear2337moonrbd4algo7spatial(x) {
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd5model7triplet(x, 0), _M0FP315white_2dbear2337moonrbd5model7triplet(x, 3));
}
function _M0FP315white_2dbear2337moonrbd4algo5basis(k) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGdE(6);
  let _tmp = 0;
  while (true) {
    const _p$2 = _tmp;
    if (_p$2 < 6) {
      const _p$3 = _p$2 === k ? 1 : 0;
      _p.buf[_p$2] = _p$3;
      _tmp = _p$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP315white_2dbear2337moonrbd4algo7spatial(_p);
}
function _M0FP315white_2dbear2337moonrbd4algo9transform(pose) {
  const inv = _M0MP315white_2dbear2337moonrbd4math3SE37inverse(pose);
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(6);
  let _tmp = 0;
  while (true) {
    const _p$2 = _tmp;
    if (_p$2 < 6) {
      const _p$3 = _M0MP315white_2dbear2337moonrbd4math3SE311act__motion(inv, _M0FP315white_2dbear2337moonrbd4algo5basis(_p$2));
      const _p$4 = _M0FP315white_2dbear2337moonrbd4algo4flat(_p$3.linear, _p$3.angular);
      _p.buf[_p$2] = _p$4;
      _tmp = _p$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const cols = _p;
  return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 6, (i, j) => {
    if (j < 0 || j >= cols.len) {
      $panic();
    }
    const _bind = cols.buf[j];
    if (i < 0 || i >= _bind.len) {
      $panic();
    }
    return _bind.buf[i];
  });
}
function _M0FP315white_2dbear2337moonrbd4algo6tensor(body) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(6);
  let _tmp = 0;
  while (true) {
    const _p$2 = _tmp;
    if (_p$2 < 6) {
      const _p$3 = _M0MP315white_2dbear2337moonrbd4math7Inertia5apply(body, _M0FP315white_2dbear2337moonrbd4algo5basis(_p$2));
      const _p$4 = _M0FP315white_2dbear2337moonrbd4algo4flat(_p$3.f, _p$3.tau);
      _p.buf[_p$2] = _p$4;
      _tmp = _p$2 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const cols = _p;
  return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 6, (i, j) => {
    if (j < 0 || j >= cols.len) {
      $panic();
    }
    const _bind = cols.buf[j];
    if (i < 0 || i >= _bind.len) {
      $panic();
    }
    return _bind.buf[i];
  });
}
function _M0FP315white_2dbear2337moonrbd4algo8subspace(j) {
  const _bind = j.body.joint;
  switch (_bind.$tag) {
    case 0: {
      return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 0, (_discard_, _discard_$2) => 0);
    }
    case 1: {
      const _Revolute = _bind;
      const _w = _Revolute._0;
      const v = _M0FP315white_2dbear2337moonrbd4algo4flat(_M0FP315white_2dbear2337moonrbd4math4zero(), _w);
      return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 1, (i, _discard_) => {
        if (i < 0 || i >= v.len) {
          $panic();
        }
        return v.buf[i];
      });
    }
    case 2: {
      const _Prismatic = _bind;
      const _u = _Prismatic._0;
      const v$2 = _M0FP315white_2dbear2337moonrbd4algo4flat(_u, _M0FP315white_2dbear2337moonrbd4math4zero());
      return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 1, (i, _discard_) => {
        if (i < 0 || i >= v$2.len) {
          $panic();
        }
        return v$2.buf[i];
      });
    }
    case 3: {
      return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 3, (i, k) => i === 0 && k === 0 || (i === 1 && k === 1 || i === 5 && k === 2) ? 1 : 0);
    }
    case 4: {
      return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 3, (i, k) => i === (k + 3 | 0) ? 1 : 0);
    }
    default: {
      return _M0FP315white_2dbear2337moonrbd4math6matrix(6, 6, (i, k) => i === k ? 1 : 0);
    }
  }
}
function _M0FP315white_2dbear2337moonrbd4algo9add__into(dst, src) {
  const _bind = dst.rows;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const _bind$2 = dst.cols;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < _bind$2) {
          _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(dst, i, j, _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(dst, i, j) + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(src, i, j));
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd4algo25update__frame__placements(m, d) {
  let _tmp;
  const _tmp$2 = d.frame_world.len;
  const _p = m.frames;
  if (_tmp$2 === _p.length) {
    const _tmp$3 = d.world.len;
    const _p$2 = m.joints;
    _tmp = _tmp$3 === _p$2.length;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _p$2 = m.frames;
    const _bind = _p$2.length;
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < _bind) {
        const _p$3 = m.frames;
        const f = i >>> 0 < _p$3.length ? _p$3[i] : $oob();
        const _bind$2 = d.frame_world;
        let _bind$3;
        if (f.parent_joint < 0) {
          _bind$3 = f.placement;
        } else {
          const _bind$4 = d.world;
          const _bind$5 = f.parent_joint;
          if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
            $panic();
          }
          _bind$3 = _M0MP315white_2dbear2337moonrbd4math3SE37compose(_bind$4.buf[_bind$5], f.placement);
        }
        if (i < 0 || i >= _bind$2.len) {
          $panic();
        }
        _bind$2.buf[i] = _bind$3;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      }
    }
  } else {
    return _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4algo25update__frame__placementsN6recordS4750, "algo/jacobian.mbt:13:5-13:30@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd4algo24joint__subspace__motions(j) {
  const _bind = j.body.joint;
  switch (_bind.$tag) {
    case 0: {
      return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE([], 0);
    }
    case 1: {
      const _Revolute = _bind;
      const _w = _Revolute._0;
      return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE([new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _w)], 1);
    }
    case 2: {
      const _Prismatic = _bind;
      const _u = _Prismatic._0;
      return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE([new _M0TP315white_2dbear2337moonrbd4math6Motion(_u, _M0FP315white_2dbear2337moonrbd4math4zero())], 1);
    }
    case 3: {
      return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE([new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0), _M0FP315white_2dbear2337moonrbd4math4zero()), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0), _M0FP315white_2dbear2337moonrbd4math4zero()), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1))], 3);
    }
    case 4: {
      return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE([new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0)), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0)), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1))], 3);
    }
    default: {
      return new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math6MotionE([new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0), _M0FP315white_2dbear2337moonrbd4math4zero()), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0), _M0FP315white_2dbear2337moonrbd4math4zero()), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1), _M0FP315white_2dbear2337moonrbd4math4zero()), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0)), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0)), new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math4zero(), _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1))], 6);
    }
  }
}
function _M0FP315white_2dbear2337moonrbd4algo16put__motion__col(mat, col, m) {
  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mat, 0, col, m.linear.x);
  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mat, 1, col, m.linear.y);
  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mat, 2, col, m.linear.z);
  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mat, 3, col, m.angular.x);
  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mat, 4, col, m.angular.y);
  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mat, 5, col, m.angular.z);
}
function _M0FP315white_2dbear2337moonrbd4algo16get__motion__col(mat, col) {
  return new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0FP315white_2dbear2337moonrbd4math3vec(_M0MP315white_2dbear2337moonrbd4math8DenseMat2at(mat, 0, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(mat, 1, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(mat, 2, col)), _M0FP315white_2dbear2337moonrbd4math3vec(_M0MP315white_2dbear2337moonrbd4math8DenseMat2at(mat, 3, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(mat, 4, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(mat, 5, col)));
}
function _M0FP315white_2dbear2337moonrbd4algo25compute__joint__jacobians(m, d, q) {
  const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, undefined, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP315white_2dbear2337moonrbd4algo25update__frame__placements(m, d);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  if (d.jacobian.rows === 6 && d.jacobian.cols === m.nv) {
    let _tmp = 0;
    while (true) {
      const r = _tmp;
      if (r < 6) {
        const _bind$3 = m.nv;
        let _tmp$2 = 0;
        while (true) {
          const c = _tmp$2;
          if (c < _bind$3) {
            _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(d.jacobian, r, c, 0);
            _tmp$2 = c + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp = r + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p = m.joints;
    const _bind$3 = _p.length;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < _bind$3) {
        const _p$2 = m.joints;
        const j = i >>> 0 < _p$2.length ? _p$2[i] : $oob();
        const cols = _M0FP315white_2dbear2337moonrbd4algo24joint__subspace__motions(j);
        const _bind$4 = cols.len;
        let _tmp$3 = 0;
        while (true) {
          const k = _tmp$3;
          if (k < _bind$4) {
            const _bind$5 = d.world;
            if (i < 0 || i >= _bind$5.len) {
              $panic();
            }
            const _tmp$4 = _bind$5.buf[i];
            if (k < 0 || k >= cols.len) {
              $panic();
            }
            const world_col = _M0MP315white_2dbear2337moonrbd4math3SE311act__motion(_tmp$4, cols.buf[k]);
            _M0FP315white_2dbear2337moonrbd4algo16put__motion__col(d.jacobian, j.iv + k | 0, world_col);
            _tmp$3 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd4math8DenseMat4copy(d.jacobian));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4algo25compute__joint__jacobiansN6recordS4772, "algo/jacobian.mbt:84:5-84:39@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd4algo19jacobian__for__pose(m, d, parent_joint, pose, ref_frame) {
  let _tmp;
  if (parent_joint >= -1) {
    const _p = m.joints;
    _tmp = parent_joint < _p.length;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const out = _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(6, m.nv);
    if (parent_joint < 0) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(out);
    }
    const lwa = new _M0TP315white_2dbear2337moonrbd4math3SE3(pose.p, _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022);
    let idx = parent_joint;
    while (true) {
      if (idx >= 0) {
        const _p = m.joints;
        const _p$2 = idx;
        const j = _p$2 >>> 0 < _p.length ? _p[_p$2] : $oob();
        const _bind = j.width;
        let _tmp$2 = 0;
        while (true) {
          const k = _tmp$2;
          if (k < _bind) {
            const col = j.iv + k | 0;
            const wcol = _M0FP315white_2dbear2337moonrbd4algo16get__motion__col(d.jacobian, col);
            let mapped;
            switch (ref_frame) {
              case 1: {
                mapped = wcol;
                break;
              }
              case 0: {
                mapped = _M0MP315white_2dbear2337moonrbd4math3SE316act__inv__motion(pose, wcol);
                break;
              }
              default: {
                mapped = _M0MP315white_2dbear2337moonrbd4math3SE316act__inv__motion(lwa, wcol);
              }
            }
            _M0FP315white_2dbear2337moonrbd4algo16put__motion__col(out, col, mapped);
            _tmp$2 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        idx = j.body.parent;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(out);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4algo19jacobian__for__poseN6recordS4791, "algo/jacobian.mbt:111:5-111:39@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd4algo20get__frame__jacobian(m, d, frame_id, ref_frame) {
  let _tmp;
  if (frame_id >= 0) {
    const _p = m.frames;
    _tmp = frame_id < _p.length;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _p = m.frames;
    const f = frame_id >>> 0 < _p.length ? _p[frame_id] : $oob();
    const _tmp$2 = f.parent_joint;
    const _bind = d.frame_world;
    if (frame_id < 0 || frame_id >= _bind.len) {
      $panic();
    }
    return _M0FP315white_2dbear2337moonrbd4algo19jacobian__for__pose(m, d, _tmp$2, _bind.buf[frame_id], ref_frame);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4algo20get__frame__jacobianN6recordS4808, "algo/jacobian.mbt:161:5-161:32@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd4algo4crba(m, d, q) {
  const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, undefined, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  const _p = m.joints;
  const n = _p.length;
  let ic;
  if (n <= 0) {
    ic = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math8DenseMatE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < n) {
        const _p$4 = m.joints;
        const _p$5 = _M0FP315white_2dbear2337moonrbd4algo6tensor((_p$3 >>> 0 < _p$4.length ? _p$4[_p$3] : $oob()).body.inertia);
        _p$2.buf[_p$3] = _p$5;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    ic = _p$2;
  }
  const _p$2 = d.relative;
  const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$2.len);
  const _p$4 = _p$2.len;
  const _p$5 = _p$2.buf;
  let _tmp = 0;
  while (true) {
    const _p$6 = _tmp;
    if (_p$6 < _p$4) {
      const _p$7 = _p$5[_p$6];
      const _p$8 = _M0FP315white_2dbear2337moonrbd4algo9transform(_p$7);
      _p$3.buf[_p$6] = _p$8;
      _tmp = _p$6 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const x = _p$3;
  let s;
  if (n <= 0) {
    s = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math8DenseMatE([], 0);
  } else {
    const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
    let _tmp$2 = 0;
    while (true) {
      const _p$7 = _tmp$2;
      if (_p$7 < n) {
        const _p$8 = m.joints;
        const _p$9 = _M0FP315white_2dbear2337moonrbd4algo8subspace(_p$7 >>> 0 < _p$8.length ? _p$8[_p$7] : $oob());
        _p$6.buf[_p$7] = _p$9;
        _tmp$2 = _p$7 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    s = _p$6;
  }
  const mass = _M0FP315white_2dbear2337moonrbd4math6matrix(m.nv, m.nv, (_discard_, _discard_$2) => 0);
  let _tmp$2 = 0;
  while (true) {
    const back = _tmp$2;
    if (back < n) {
      const i = (n - 1 | 0) - back | 0;
      const _p$6 = m.joints;
      const j = i >>> 0 < _p$6.length ? _p$6[i] : $oob();
      if (i < 0 || i >= ic.len) {
        $panic();
      }
      const _tmp$3 = ic.buf[i];
      if (i < 0 || i >= s.len) {
        $panic();
      }
      let f = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_tmp$3, s.buf[i]);
      let k = i;
      while (true) {
        if (k >= 0) {
          const _p$7 = m.joints;
          const _p$8 = k;
          const ancestor = _p$8 >>> 0 < _p$7.length ? _p$7[_p$8] : $oob();
          const _bind$2 = k;
          if (_bind$2 < 0 || _bind$2 >= s.len) {
            $panic();
          }
          const block = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(s.buf[_bind$2]), f);
          const _bind$3 = ancestor.width;
          let _tmp$4 = 0;
          while (true) {
            const r = _tmp$4;
            if (r < _bind$3) {
              const _bind$4 = j.width;
              let _tmp$5 = 0;
              while (true) {
                const c = _tmp$5;
                if (c < _bind$4) {
                  const b = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(block, r, c);
                  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mass, ancestor.iv + r | 0, j.iv + c | 0, b);
                  _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(mass, j.iv + c | 0, ancestor.iv + r | 0, b);
                  _tmp$5 = c + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$4 = r + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (ancestor.body.parent >= 0) {
            const _bind$4 = k;
            if (_bind$4 < 0 || _bind$4 >= x.len) {
              $panic();
            }
            f = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(x.buf[_bind$4]), f);
          }
          k = ancestor.body.parent;
          continue;
        } else {
          break;
        }
      }
      const p = j.body.parent;
      if (p >= 0) {
        if (p < 0 || p >= ic.len) {
          $panic();
        }
        const _tmp$4 = ic.buf[p];
        if (i < 0 || i >= x.len) {
          $panic();
        }
        const _tmp$5 = _M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(x.buf[i]);
        if (i < 0 || i >= ic.len) {
          $panic();
        }
        const _tmp$6 = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_tmp$5, ic.buf[i]);
        if (i < 0 || i >= x.len) {
          $panic();
        }
        _M0FP315white_2dbear2337moonrbd4algo9add__into(_tmp$4, _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_tmp$6, x.buf[i]));
      }
      _tmp$2 = back + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math8DenseMatRPC15error5ErrorE2Ok(mass);
}
function _M0FP315white_2dbear2337moonrbd4algo17compute__minverse(m, d, q) {
  const _bind = _M0FP315white_2dbear2337moonrbd4algo4crba(m, d, q);
  let mass;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    mass = _ok._0;
  } else {
    return _bind;
  }
  const _p = m.nv;
  let parents;
  if (_p <= 0) {
    parents = new _M0TPB5ArrayGiE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGiE(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = m.dof_parents;
        const _p$5 = _p$3 >>> 0 < _p$4.length ? _p$4[_p$3] : $oob();
        _p$2.buf[_p$3] = _p$5;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    parents = _p$2;
  }
  const _bind$2 = _M0FP315white_2dbear2337moonrbd4math14tree__cholesky(mass, parents);
  let _tmp;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _tmp = _ok._0;
  } else {
    return _bind$2;
  }
  return _M0MP315white_2dbear2337moonrbd4math12TreeCholesky7inverse(_tmp);
}
function _M0FP315white_2dbear2337moonrbd4algo16is__world__fixed(m, idx) {
  let cur = idx;
  while (true) {
    if (cur >= 0) {
      const _p = m.joints;
      const _p$2 = cur;
      if ((_p$2 >>> 0 < _p.length ? _p[_p$2] : $oob()).width > 0) {
        return false;
      }
      const _p$3 = m.joints;
      const _p$4 = cur;
      cur = (_p$4 >>> 0 < _p$3.length ? _p$3[_p$4] : $oob()).body.parent;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP315white_2dbear2337moonrbd4algo16center__of__mass(m, d, q) {
  const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, undefined, undefined);
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _ok._0;
  } else {
    return _bind;
  }
  let total = 0;
  let weighted = _M0FP315white_2dbear2337moonrbd4math4zero();
  const _p = m.joints;
  const _bind$2 = _p.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      _L: {
        if (_M0FP315white_2dbear2337moonrbd4algo16is__world__fixed(m, i)) {
          break _L;
        }
        const _p$2 = m.joints;
        const bi = (i >>> 0 < _p$2.length ? _p$2[i] : $oob()).body.inertia;
        if (bi.mass > 0) {
          total = total + bi.mass;
          const _tmp$2 = weighted;
          const _bind$3 = d.world;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          weighted = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_tmp$2, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math3SE310act__point(_bind$3.buf[i], bi.com), bi.mass));
        }
        break _L;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGUdRP315white_2dbear2337moonrbd4math4Vec3ERPC15error5ErrorE2Ok(total === 0 ? { _0: 0, _1: _M0FP315white_2dbear2337moonrbd4math4zero() } : { _0: total, _1: _M0MP315white_2dbear2337moonrbd4math4Vec35scale(weighted, 1 / total) });
}
function _M0FP315white_2dbear2337moonrbd4algo11aba_2einner(m, d, q, v, tau, g, f_ext) {
  if (tau.len === m.nv) {
    const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, v, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const _p = m.joints;
    const n = _p.length;
    if (f_ext === undefined) {
    } else {
      const _Some = f_ext;
      const _ext = _Some;
      if (_ext.len === n) {
      } else {
        const _bind$2 = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd4algo11aba_2einnerN6recordS4867, "algo/aba.mbt:24:36-24:64@white-bear233/moonrbd");
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
      }
    }
    const _p$2 = d.relative;
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$2.len);
    const _p$4 = _p$2.len;
    const _p$5 = _p$2.buf;
    let _tmp = 0;
    while (true) {
      const _p$6 = _tmp;
      if (_p$6 < _p$4) {
        const _p$7 = _p$5[_p$6];
        const _p$8 = _M0FP315white_2dbear2337moonrbd4algo9transform(_p$7);
        _p$3.buf[_p$6] = _p$8;
        _tmp = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const x = _p$3;
    let ia;
    if (n <= 0) {
      ia = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math8DenseMatE([], 0);
    } else {
      const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
      let _tmp$2 = 0;
      while (true) {
        const _p$7 = _tmp$2;
        if (_p$7 < n) {
          const _p$8 = m.joints;
          const _p$9 = _M0FP315white_2dbear2337moonrbd4algo6tensor((_p$7 >>> 0 < _p$8.length ? _p$8[_p$7] : $oob()).body.inertia);
          _p$6.buf[_p$7] = _p$9;
          _tmp$2 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      ia = _p$6;
    }
    let pa;
    if (n <= 0) {
      pa = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
    } else {
      const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
      let _tmp$2 = 0;
      while (true) {
        const _p$7 = _tmp$2;
        if (_p$7 < n) {
          const _p$8 = d.velocity;
          if (_p$7 < 0 || _p$7 >= _p$8.len) {
            $panic();
          }
          const _p$9 = _p$8.buf[_p$7];
          const _p$10 = m.joints;
          const _p$11 = _M0MP315white_2dbear2337moonrbd4math6Motion12cross__force(_p$9, _M0MP315white_2dbear2337moonrbd4math7Inertia5apply((_p$7 >>> 0 < _p$10.length ? _p$10[_p$7] : $oob()).body.inertia, _p$9));
          let _p$12;
          if (f_ext === undefined) {
            _p$12 = _p$11;
          } else {
            const _p$13 = f_ext;
            const _p$14 = _p$13;
            if (_p$7 < 0 || _p$7 >= _p$14.len) {
              $panic();
            }
            _p$12 = _M0MP315white_2dbear2337moonrbd4math5Force5minus(_p$11, _p$14.buf[_p$7]);
          }
          const _p$13 = _M0FP315white_2dbear2337moonrbd4algo4flat(_p$12.f, _p$12.tau);
          _p$6.buf[_p$7] = _p$13;
          _tmp$2 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      pa = _p$6;
    }
    let bias;
    if (n <= 0) {
      bias = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
    } else {
      const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
      let _tmp$2 = 0;
      while (true) {
        const _p$7 = _tmp$2;
        if (_p$7 < n) {
          const _p$8 = d.velocity;
          if (_p$7 < 0 || _p$7 >= _p$8.len) {
            $panic();
          }
          const _tmp$3 = _p$8.buf[_p$7];
          const _p$9 = m.joints;
          const _p$10 = _M0MP315white_2dbear2337moonrbd4math6Motion5cross(_tmp$3, _M0MP315white_2dbear2337moonrbd5model5Joint6motion(_p$7 >>> 0 < _p$9.length ? _p$9[_p$7] : $oob(), v));
          const _p$11 = _M0FP315white_2dbear2337moonrbd4algo4flat(_p$10.linear, _p$10.angular);
          _p$6.buf[_p$7] = _p$11;
          _tmp$2 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      bias = _p$6;
    }
    let s;
    if (n <= 0) {
      s = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math8DenseMatE([], 0);
    } else {
      const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(n);
      let _tmp$2 = 0;
      while (true) {
        const _p$7 = _tmp$2;
        if (_p$7 < n) {
          const _p$8 = m.joints;
          const _p$9 = _M0FP315white_2dbear2337moonrbd4algo8subspace(_p$7 >>> 0 < _p$8.length ? _p$8[_p$7] : $oob());
          _p$6.buf[_p$7] = _p$9;
          _tmp$2 = _p$7 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      s = _p$6;
    }
    const blocks = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4algo11EliminationE([], 0);
    let _tmp$2 = 0;
    while (true) {
      const back = _tmp$2;
      if (back < n) {
        const i = (n - 1 | 0) - back | 0;
        const _p$6 = m.joints;
        const j = i >>> 0 < _p$6.length ? _p$6[i] : $oob();
        if (i < 0 || i >= ia.len) {
          $panic();
        }
        const _tmp$3 = ia.buf[i];
        if (i < 0 || i >= s.len) {
          $panic();
        }
        const u = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_tmp$3, s.buf[i]);
        if (i < 0 || i >= s.len) {
          $panic();
        }
        const st = _M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(s.buf[i]);
        const _bind$2 = _M0MP315white_2dbear2337moonrbd4math8DenseMat8cholesky(_M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(st, u));
        let factor;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          factor = _ok._0;
        } else {
          return _bind$2;
        }
        if (i < 0 || i >= pa.len) {
          $panic();
        }
        const projected = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(st, pa.buf[i]);
        const _p$7 = j.width;
        let effort;
        if (_p$7 <= 0) {
          effort = new _M0TPB5ArrayGdE([], 0);
        } else {
          const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$7);
          let _tmp$4 = 0;
          while (true) {
            const _p$9 = _tmp$4;
            if (_p$9 < _p$7) {
              const _p$10 = j.iv + _p$9 | 0;
              if (_p$10 < 0 || _p$10 >= tau.len) {
                $panic();
              }
              const _tmp$5 = tau.buf[_p$10];
              if (_p$9 < 0 || _p$9 >= projected.len) {
                $panic();
              }
              const _p$11 = _tmp$5 - projected.buf[_p$9];
              _p$8.buf[_p$9] = _p$11;
              _tmp$4 = _p$9 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          effort = _p$8;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(blocks, new _M0TP315white_2dbear2337moonrbd4algo11Elimination(u, factor, effort));
        const p = j.body.parent;
        if (p >= 0) {
          const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(6);
          let _tmp$4 = 0;
          while (true) {
            const _p$9 = _tmp$4;
            if (_p$9 < 6) {
              const _p$10 = j.width;
              let _tmp$5;
              if (_p$10 <= 0) {
                _tmp$5 = new _M0TPB5ArrayGdE([], 0);
              } else {
                const _p$11 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$10);
                let _tmp$6 = 0;
                while (true) {
                  const _p$12 = _tmp$6;
                  if (_p$12 < _p$10) {
                    const _p$13 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(u, _p$9, _p$12);
                    _p$11.buf[_p$12] = _p$13;
                    _tmp$6 = _p$12 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                _tmp$5 = _p$11;
              }
              const _p$11 = _M0MP315white_2dbear2337moonrbd4math8DenseMat13solve__factor(factor, _tmp$5);
              _p$8.buf[_p$9] = _p$11;
              _tmp$4 = _p$9 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const columns = _p$8;
          const reduction = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(u, _M0FP315white_2dbear2337moonrbd4math6matrix(j.width, 6, (r, c) => {
            if (c < 0 || c >= columns.len) {
              $panic();
            }
            const _bind$3 = columns.buf[c];
            if (r < 0 || r >= _bind$3.len) {
              $panic();
            }
            return _bind$3.buf[r];
          }));
          const reduced = _M0FP315white_2dbear2337moonrbd4math6matrix(6, 6, (r, c) => {
            if (i < 0 || i >= ia.len) {
              $panic();
            }
            return _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(ia.buf[i], r, c) - _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(reduction, r, c);
          });
          if (p < 0 || p >= ia.len) {
            $panic();
          }
          const _tmp$5 = ia.buf[p];
          if (i < 0 || i >= x.len) {
            $panic();
          }
          const _tmp$6 = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(x.buf[i]), reduced);
          if (i < 0 || i >= x.len) {
            $panic();
          }
          _M0FP315white_2dbear2337moonrbd4algo9add__into(_tmp$5, _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_tmp$6, x.buf[i]));
          if (i < 0 || i >= bias.len) {
            $panic();
          }
          const cterm = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(reduced, bias.buf[i]);
          const drive = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(u, _M0MP315white_2dbear2337moonrbd4math8DenseMat13solve__factor(factor, effort));
          if (i < 0 || i >= x.len) {
            $panic();
          }
          const _tmp$7 = _M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(x.buf[i]);
          const _p$9 = _M0MPC15array5Array20unsafe__make__uninitGdE(6);
          let _tmp$8 = 0;
          while (true) {
            const _p$10 = _tmp$8;
            if (_p$10 < 6) {
              if (i < 0 || i >= pa.len) {
                $panic();
              }
              const _p$11 = pa.buf[i];
              if (_p$10 < 0 || _p$10 >= _p$11.len) {
                $panic();
              }
              const _tmp$9 = _p$11.buf[_p$10];
              if (_p$10 < 0 || _p$10 >= cterm.len) {
                $panic();
              }
              const _tmp$10 = _tmp$9 + cterm.buf[_p$10];
              if (_p$10 < 0 || _p$10 >= drive.len) {
                $panic();
              }
              const _p$12 = _tmp$10 + drive.buf[_p$10];
              _p$9.buf[_p$10] = _p$12;
              _tmp$8 = _p$10 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const contribution = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(_tmp$7, _p$9);
          let _tmp$9 = 0;
          while (true) {
            const k = _tmp$9;
            if (k < 6) {
              if (p < 0 || p >= pa.len) {
                $panic();
              }
              const _array_1 = pa.buf[p];
              if (k < 0 || k >= _array_1.len) {
                $panic();
              }
              const _tmp$10 = _array_1.buf[k];
              if (k < 0 || k >= contribution.len) {
                $panic();
              }
              const _bind$3 = _tmp$10 + contribution.buf[k];
              if (k < 0 || k >= _array_1.len) {
                $panic();
              }
              _array_1.buf[k] = _bind$3;
              _tmp$9 = k + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        _tmp$2 = back + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const base = _M0FP315white_2dbear2337moonrbd4algo4flat(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(g, -1), _M0FP315white_2dbear2337moonrbd4math4zero());
    const propagated = new _M0TPB5ArrayGRPB5ArrayGdEE([], 0);
    const result = _M0MPC15array5Array4makeGdE(m.nv, 0);
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < n) {
        const _p$6 = m.joints;
        const j = i >>> 0 < _p$6.length ? _p$6[i] : $oob();
        const _bind$2 = (n - 1 | 0) - i | 0;
        if (_bind$2 < 0 || _bind$2 >= blocks.len) {
          $panic();
        }
        const b = blocks.buf[_bind$2];
        const p = j.body.parent;
        if (i < 0 || i >= x.len) {
          $panic();
        }
        const _tmp$4 = x.buf[i];
        let _tmp$5;
        if (p < 0) {
          _tmp$5 = base;
        } else {
          if (p < 0 || p >= propagated.len) {
            $panic();
          }
          _tmp$5 = propagated.buf[p];
        }
        const acc = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(_tmp$4, _tmp$5);
        let _tmp$6 = 0;
        while (true) {
          const k = _tmp$6;
          if (k < 6) {
            if (k < 0 || k >= acc.len) {
              $panic();
            }
            const _tmp$7 = acc.buf[k];
            if (i < 0 || i >= bias.len) {
              $panic();
            }
            const _bind$3 = bias.buf[i];
            if (k < 0 || k >= _bind$3.len) {
              $panic();
            }
            const _bind$4 = _tmp$7 + _bind$3.buf[k];
            if (k < 0 || k >= acc.len) {
              $panic();
            }
            acc.buf[k] = _bind$4;
            _tmp$6 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const reaction = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(_M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(b.u_matrix), acc);
        const _tmp$7 = b.factor;
        const _p$7 = j.width;
        let _tmp$8;
        if (_p$7 <= 0) {
          _tmp$8 = new _M0TPB5ArrayGdE([], 0);
        } else {
          const _p$8 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$7);
          let _tmp$9 = 0;
          while (true) {
            const _p$9 = _tmp$9;
            if (_p$9 < _p$7) {
              const _p$10 = b.effort;
              if (_p$9 < 0 || _p$9 >= _p$10.len) {
                $panic();
              }
              const _tmp$10 = _p$10.buf[_p$9];
              if (_p$9 < 0 || _p$9 >= reaction.len) {
                $panic();
              }
              const _p$11 = _tmp$10 - reaction.buf[_p$9];
              _p$8.buf[_p$9] = _p$11;
              _tmp$9 = _p$9 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$8 = _p$8;
        }
        const dd = _M0MP315white_2dbear2337moonrbd4math8DenseMat13solve__factor(_tmp$7, _tmp$8);
        if (i < 0 || i >= s.len) {
          $panic();
        }
        const joint_acc = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(s.buf[i], dd);
        let _tmp$9 = 0;
        while (true) {
          const k = _tmp$9;
          if (k < 6) {
            if (k < 0 || k >= acc.len) {
              $panic();
            }
            const _tmp$10 = acc.buf[k];
            if (k < 0 || k >= joint_acc.len) {
              $panic();
            }
            const _bind$3 = _tmp$10 + joint_acc.buf[k];
            if (k < 0 || k >= acc.len) {
              $panic();
            }
            acc.buf[k] = _bind$3;
            _tmp$9 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(propagated, acc);
        const _bind$3 = j.width;
        let _tmp$10 = 0;
        while (true) {
          const k = _tmp$10;
          if (k < _bind$3) {
            const _bind$4 = j.iv + k | 0;
            if (k < 0 || k >= dd.len) {
              $panic();
            }
            const _bind$5 = dd.buf[k];
            if (_bind$4 < 0 || _bind$4 >= result.len) {
              $panic();
            }
            result.buf[_bind$4] = _bind$5;
            _tmp$10 = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const a = _M0FP315white_2dbear2337moonrbd4algo7spatial(acc);
        const _bind$4 = d.acceleration;
        const _tmp$11 = a.linear;
        const _bind$5 = d.world;
        if (i < 0 || i >= _bind$5.len) {
          $panic();
        }
        const _bind$6 = new _M0TP315white_2dbear2337moonrbd4math6Motion(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_tmp$11, _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(_M0MP315white_2dbear2337moonrbd4math4Quat7inverse(_bind$5.buf[i].r), g)), a.angular);
        if (i < 0 || i >= _bind$4.len) {
          $panic();
        }
        _bind$4.buf[i] = _bind$6;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(result);
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd4algo11aba_2einnerN6recordS4868, "algo/aba.mbt:20:37-20:69@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd7contact20ContactModeEventKind5label(self) {
  switch (self) {
    case 0: {
      return "MakeContact";
    }
    case 1: {
      return "BreakContact";
    }
    case 2: {
      return "StickToSlip";
    }
    default: {
      return "SlipToStick";
    }
  }
}
function _M0MP315white_2dbear2337moonrbd7contact12SolverConfig15default_2einner(solver, max_iters, tol, rho, omega, warm_start) {
  return new _M0TP315white_2dbear2337moonrbd7contact12SolverConfig(solver, max_iters, tol, rho, omega, warm_start);
}
function _M0MP315white_2dbear2337moonrbd7contact12SolverConfig7default(solver$46$opt, max_iters$46$opt, tol$46$opt, rho$46$opt, omega$46$opt, warm_start$46$opt) {
  let solver;
  if (solver$46$opt === undefined) {
    solver = 1;
  } else {
    const _Some = solver$46$opt;
    solver = _Some;
  }
  let max_iters;
  if (max_iters$46$opt === undefined) {
    max_iters = 800;
  } else {
    const _Some = max_iters$46$opt;
    max_iters = _Some;
  }
  let tol;
  if (tol$46$opt.$tag === 1) {
    const _Some = tol$46$opt;
    tol = _Some._0;
  } else {
    tol = 1e-008;
  }
  let rho;
  if (rho$46$opt.$tag === 1) {
    const _Some = rho$46$opt;
    rho = _Some._0;
  } else {
    rho = 0;
  }
  let omega;
  if (omega$46$opt.$tag === 1) {
    const _Some = omega$46$opt;
    omega = _Some._0;
  } else {
    omega = 1;
  }
  let warm_start;
  if (warm_start$46$opt === undefined) {
    warm_start = new _M0TPB5ArrayGdE([], 0);
  } else {
    const _Some = warm_start$46$opt;
    warm_start = _Some;
  }
  return _M0MP315white_2dbear2337moonrbd7contact12SolverConfig15default_2einner(solver, max_iters, tol, rho, omega, warm_start);
}
function _M0MP315white_2dbear2337moonrbd7contact10StepConfig15default_2einner(solver, margin, baumgarte, compliance, gravity, clamp_limits) {
  return new _M0TP315white_2dbear2337moonrbd7contact10StepConfig(solver, margin, baumgarte, compliance, gravity, clamp_limits);
}
function _M0MP315white_2dbear2337moonrbd7contact10StepConfig7default(solver$46$opt, margin$46$opt, baumgarte$46$opt, compliance$46$opt, gravity$46$opt, clamp_limits$46$opt) {
  let solver;
  if (solver$46$opt === undefined) {
    solver = _M0MP315white_2dbear2337moonrbd7contact12SolverConfig7default(_M0MP315white_2dbear2337moonrbd7contact10StepConfig7defaultN6constrS4990, undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined);
  } else {
    const _Some = solver$46$opt;
    solver = _Some;
  }
  let margin;
  if (margin$46$opt.$tag === 1) {
    const _Some = margin$46$opt;
    margin = _Some._0;
  } else {
    margin = 0.002;
  }
  let baumgarte;
  if (baumgarte$46$opt.$tag === 1) {
    const _Some = baumgarte$46$opt;
    baumgarte = _Some._0;
  } else {
    baumgarte = 0.2;
  }
  let compliance;
  if (compliance$46$opt.$tag === 1) {
    const _Some = compliance$46$opt;
    compliance = _Some._0;
  } else {
    compliance = 1e-006;
  }
  let gravity;
  if (gravity$46$opt === undefined) {
    gravity = _M0FP315white_2dbear2337moonrbd4algo7gravity();
  } else {
    const _Some = gravity$46$opt;
    gravity = _Some;
  }
  const clamp_limits = clamp_limits$46$opt === -1 ? true : clamp_limits$46$opt;
  return _M0MP315white_2dbear2337moonrbd7contact10StepConfig15default_2einner(solver, margin, baumgarte, compliance, gravity, clamp_limits);
}
function _M0FP315white_2dbear2337moonrbd7contact10mode__rank(m) {
  switch (m) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd7contact16find__pair__mode(pairs, ga, gb) {
  const _bind = pairs.len;
  const _bind$2 = pairs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      if (p.geom_a === ga && p.geom_b === gb) {
        return p.mode;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP315white_2dbear2337moonrbd7contact22summarize__pair__modes(contacts, modes) {
  const out = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
  const _p = contacts.len;
  const _p$2 = modes.len;
  const n = _p < _p$2 ? _p : _p$2;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      if (i < 0 || i >= contacts.len) {
        $panic();
      }
      const c = contacts.buf[i];
      if (i < 0 || i >= modes.len) {
        $panic();
      }
      const m = modes.buf[i];
      let ga;
      let gb;
      _L: {
        if (c.geom_a <= c.geom_b) {
          ga = c.geom_a;
          gb = c.geom_b;
          break _L;
        } else {
          ga = c.geom_b;
          gb = c.geom_a;
          break _L;
        }
      }
      let found = false;
      const _bind = out.len;
      let _tmp$2 = 0;
      while (true) {
        const j = _tmp$2;
        if (j < _bind) {
          let _tmp$3;
          if (j < 0 || j >= out.len) {
            $panic();
          }
          if (out.buf[j].geom_a === ga) {
            if (j < 0 || j >= out.len) {
              $panic();
            }
            _tmp$3 = out.buf[j].geom_b === gb;
          } else {
            _tmp$3 = false;
          }
          if (_tmp$3) {
            const _tmp$4 = _M0FP315white_2dbear2337moonrbd7contact10mode__rank(m);
            if (j < 0 || j >= out.len) {
              $panic();
            }
            if (_tmp$4 > _M0FP315white_2dbear2337moonrbd7contact10mode__rank(out.buf[j].mode)) {
              const _bind$2 = new _M0TP315white_2dbear2337moonrbd7contact8PairMode(ga, gb, m);
              if (j < 0 || j >= out.len) {
                $panic();
              }
              out.buf[j] = _bind$2;
            }
            found = true;
            break;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (!found) {
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, new _M0TP315white_2dbear2337moonrbd7contact8PairMode(ga, gb, m));
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modesN9add__pairS5034(seen, ga, gb) {
  const _bind = seen.len;
  const _bind$2 = seen.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      if (p._0 === ga && p._1 === gb) {
        return undefined;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(seen, { _0: ga, _1: gb });
}
function _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modes(step, time, prev, curr) {
  const seen = new _M0TPB5ArrayGUiiEE([], 0);
  const _bind = prev.len;
  const _bind$2 = prev.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modesN9add__pairS5034(seen, p.geom_a, p.geom_b);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = curr.len;
  const _bind$4 = curr.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const p = _bind$4[_];
      _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modesN9add__pairS5034(seen, p.geom_a, p.geom_b);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const events = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact16ContactModeEventE([], 0);
  const _bind$5 = seen.len;
  const _bind$6 = seen.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$5) {
      const pair = _bind$6[_];
      const _ga = pair._0;
      const _gb = pair._1;
      const old_m = _M0FP315white_2dbear2337moonrbd7contact16find__pair__mode(prev, _ga, _gb);
      const new_m = _M0FP315white_2dbear2337moonrbd7contact16find__pair__mode(curr, _ga, _gb);
      if (_M0FP315white_2dbear2337moonrbd7contact10mode__rank(old_m) !== _M0FP315white_2dbear2337moonrbd7contact10mode__rank(new_m)) {
        let kind;
        _L: {
          _L$2: {
            _L$3: {
              _L$4: {
                _L$5: {
                  _L$6: {
                    switch (old_m) {
                      case 0: {
                        switch (new_m) {
                          case 1: {
                            break _L$6;
                          }
                          case 2: {
                            break _L$6;
                          }
                          default: {
                            break _L$2;
                          }
                        }
                      }
                      case 1: {
                        switch (new_m) {
                          case 0: {
                            break _L$4;
                          }
                          case 2: {
                            kind = 2;
                            break;
                          }
                          default: {
                            break _L$2;
                          }
                        }
                        break;
                      }
                      default: {
                        switch (new_m) {
                          case 0: {
                            break _L$4;
                          }
                          case 1: {
                            kind = 3;
                            break;
                          }
                          default: {
                            break _L$2;
                          }
                        }
                      }
                    }
                    break _L$5;
                  }
                  kind = 0;
                }
                break _L$3;
              }
              kind = 1;
            }
            break _L;
          }
          kind = 0;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(events, new _M0TP315white_2dbear2337moonrbd7contact16ContactModeEvent(step, time, _ga, _gb, kind, old_m, new_m));
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return events;
}
function _M0FP315white_2dbear2337moonrbd7contact17contact__jacobianN9add__bodyS5072(m, d, jc, c, row0, body_idx, sign) {
  let idx = body_idx;
  while (true) {
    if (idx >= 0) {
      const _p = m.joints;
      const _p$2 = idx;
      const j = _p$2 >>> 0 < _p.length ? _p[_p$2] : $oob();
      const _bind = j.width;
      let _tmp = 0;
      while (true) {
        const r = _tmp;
        if (r < _bind) {
          const col = j.iv + r | 0;
          const j_lin = _M0FP315white_2dbear2337moonrbd4math3vec(_M0MP315white_2dbear2337moonrbd4math8DenseMat2at(d.jacobian, 0, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(d.jacobian, 1, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(d.jacobian, 2, col));
          const j_ang = _M0FP315white_2dbear2337moonrbd4math3vec(_M0MP315white_2dbear2337moonrbd4math8DenseMat2at(d.jacobian, 3, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(d.jacobian, 4, col), _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(d.jacobian, 5, col));
          const vp = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(j_lin, _M0MP315white_2dbear2337moonrbd4math4Vec35cross(c.point, j_ang)), sign);
          const _tmp$2 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(jc, row0, col);
          const _p$3 = c.tangent1;
          _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(jc, row0, col, _tmp$2 + (_p$3.x * vp.x + _p$3.y * vp.y + _p$3.z * vp.z));
          const _tmp$3 = row0 + 1 | 0;
          const _tmp$4 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(jc, row0 + 1 | 0, col);
          const _p$4 = c.tangent2;
          _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(jc, _tmp$3, col, _tmp$4 + (_p$4.x * vp.x + _p$4.y * vp.y + _p$4.z * vp.z));
          const _tmp$5 = row0 + 2 | 0;
          const _tmp$6 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(jc, row0 + 2 | 0, col);
          const _p$5 = c.normal;
          _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(jc, _tmp$5, col, _tmp$6 + (_p$5.x * vp.x + _p$5.y * vp.y + _p$5.z * vp.z));
          _tmp = r + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      idx = j.body.parent;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd7contact17contact__jacobian(m, d, contacts) {
  const k = contacts.len;
  const jc = _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(Math.imul(3, k) | 0, m.nv);
  let _tmp = 0;
  while (true) {
    const ci = _tmp;
    if (ci < k) {
      if (ci < 0 || ci >= contacts.len) {
        $panic();
      }
      const c = contacts.buf[ci];
      const row0 = Math.imul(3, ci) | 0;
      if (c.body_b >= 0) {
        _M0FP315white_2dbear2337moonrbd7contact17contact__jacobianN9add__bodyS5072(m, d, jc, c, row0, c.body_b, 1);
      }
      if (c.body_a >= 0) {
        _M0FP315white_2dbear2337moonrbd7contact17contact__jacobianN9add__bodyS5072(m, d, jc, c, row0, c.body_a, -1);
      }
      _tmp = ci + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return jc;
}
function _M0FP315white_2dbear2337moonrbd7contact31build__contact__problem_2einner(m, d, q, v, tau, dt, contacts, baumgarte, compliance, g) {
  if (dt > 0 && (dt >= _M0FPB18double__min__value && dt <= _M0FPB18double__max__value)) {
    const _p = m.nv;
    let eff_tau;
    if (_p <= 0) {
      eff_tau = new _M0TPB5ArrayGdE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          if (_p$3 < 0 || _p$3 >= tau.len) {
            $panic();
          }
          const _p$4 = tau.buf[_p$3];
          _p$2.buf[_p$3] = _p$4;
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      eff_tau = _p$2;
    }
    const _p$2 = m.joints;
    const _bind = _p$2.length;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const _p$3 = m.joints;
        const j = i >>> 0 < _p$3.length ? _p$3[i] : $oob();
        const _p$4 = m.dynamics;
        const damp = (i >>> 0 < _p$4.length ? _p$4[i] : $oob()).damping;
        if (damp > 0) {
          const _bind$2 = j.width;
          let _tmp$2 = 0;
          while (true) {
            const r = _tmp$2;
            if (r < _bind$2) {
              const _index_2 = j.iv + r | 0;
              if (_index_2 < 0 || _index_2 >= eff_tau.len) {
                $panic();
              }
              const _tmp$3 = eff_tau.buf[_index_2];
              const _bind$3 = j.iv + r | 0;
              if (_bind$3 < 0 || _bind$3 >= v.len) {
                $panic();
              }
              const _bind$4 = _tmp$3 - damp * v.buf[_bind$3];
              if (_index_2 < 0 || _index_2 >= eff_tau.len) {
                $panic();
              }
              eff_tau.buf[_index_2] = _bind$4;
              _tmp$2 = r + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$2 = _M0FP315white_2dbear2337moonrbd4algo11aba_2einner(m, d, q, v, eff_tau, g, undefined);
    let a_free;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      a_free = _ok._0;
    } else {
      return _bind$2;
    }
    const _p$3 = m.nv;
    let v_free_gen;
    if (_p$3 <= 0) {
      v_free_gen = new _M0TPB5ArrayGdE([], 0);
    } else {
      const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$3);
      let _tmp$2 = 0;
      while (true) {
        const _p$5 = _tmp$2;
        if (_p$5 < _p$3) {
          if (_p$5 < 0 || _p$5 >= v.len) {
            $panic();
          }
          const _tmp$3 = v.buf[_p$5];
          if (_p$5 < 0 || _p$5 >= a_free.len) {
            $panic();
          }
          const _p$6 = _tmp$3 + dt * a_free.buf[_p$5];
          _p$4.buf[_p$5] = _p$6;
          _tmp$2 = _p$5 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      v_free_gen = _p$4;
    }
    const _bind$3 = _M0FP315white_2dbear2337moonrbd4algo17compute__minverse(m, d, q);
    let minv;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      minv = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0FP315white_2dbear2337moonrbd4algo25compute__joint__jacobians(m, d, q);
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _ok._0;
    } else {
      return _bind$4;
    }
    const jc = _M0FP315white_2dbear2337moonrbd7contact17contact__jacobian(m, d, contacts);
    const k = contacts.len;
    let delassus;
    if (k === 0) {
      delassus = _M0MP315white_2dbear2337moonrbd4math8DenseMat4zero(0, 0);
    } else {
      const gm = _M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(_M0MP315white_2dbear2337moonrbd4math8DenseMat3mul(jc, minv), _M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(jc));
      let _tmp$2 = 0;
      while (true) {
        const ci = _tmp$2;
        if (ci < k) {
          if (ci < 0 || ci >= contacts.len) {
            $panic();
          }
          const reg = _M0MPC16double6Double3max(compliance, contacts.buf[ci].compliance);
          let _tmp$3 = 0;
          while (true) {
            const r = _tmp$3;
            if (r < 3) {
              const idx = (Math.imul(3, ci) | 0) + r | 0;
              _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(gm, idx, idx, _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(gm, idx, idx) + reg);
              _tmp$3 = r + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = ci + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      delassus = gm;
    }
    const v_free = k === 0 ? new _M0TPB5ArrayGdE([], 0) : _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(jc, v_free_gen);
    let _tmp$2 = 0;
    while (true) {
      const ci = _tmp$2;
      if (ci < k) {
        if (ci < 0 || ci >= contacts.len) {
          $panic();
        }
        const phi = contacts.buf[ci].signed_distance;
        const n_idx = (Math.imul(3, ci) | 0) + 2 | 0;
        if (phi < 0) {
          if (n_idx < 0 || n_idx >= v_free.len) {
            $panic();
          }
          const _bind$5 = v_free.buf[n_idx] + baumgarte * phi / dt;
          if (n_idx < 0 || n_idx >= v_free.len) {
            $panic();
          }
          v_free.buf[n_idx] = _bind$5;
        } else {
          if (phi > 0) {
            if (n_idx < 0 || n_idx >= v_free.len) {
              $panic();
            }
            const _bind$5 = v_free.buf[n_idx] + phi / dt;
            if (n_idx < 0 || n_idx >= v_free.len) {
              $panic();
            }
            v_free.buf[n_idx] = _bind$5;
          }
        }
        _tmp$2 = ci + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact14ContactProblemRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd7contact14ContactProblem(contacts, jc, delassus, v_free, v_free_gen, minv));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd7contact31build__contact__problem_2einnerN6recordS5099, "contact/delassus.mbt:76:41-76:65@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd7contact12can__collide(m, a, b) {
  _L: {
    _L$2: {
      const _bind = a.role;
      if (_bind === 1) {
        break _L$2;
      } else {
        const _bind$2 = b.role;
        if (_bind$2 === 1) {
          break _L$2;
        }
      }
      break _L;
    }
    return false;
  }
  if (a.parent_joint === b.parent_joint) {
    return false;
  }
  if (a.parent_joint >= 0 && b.parent_joint >= 0) {
    let _tmp;
    const _p = m.joints;
    const _p$2 = a.parent_joint;
    if ((_p$2 >>> 0 < _p.length ? _p[_p$2] : $oob()).body.parent === b.parent_joint) {
      _tmp = true;
    } else {
      const _p$3 = m.joints;
      const _p$4 = b.parent_joint;
      _tmp = (_p$4 >>> 0 < _p$3.length ? _p$3[_p$4] : $oob()).body.parent === a.parent_joint;
    }
    if (_tmp) {
      return false;
    }
  }
  const mask_ab = (a.material.contype & b.material.conaffinity) !== 0;
  const mask_ba = (b.material.contype & a.material.conaffinity) !== 0;
  return mask_ab || mask_ba;
}
function _M0FP315white_2dbear2337moonrbd7contact16collision__shape(s) {
  if (s.$tag === 6) {
    const _Mesh = s;
    const _scale = _Mesh._1;
    return new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape3Box(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_scale, 0.05));
  } else {
    return s;
  }
}
function _M0FP315white_2dbear2337moonrbd7contact17combine__friction(a, b) {
  return _M0MPC16double6Double3max(a.friction.x, b.friction.x);
}
function _M0FP315white_2dbear2337moonrbd7contact30closest__point__on__box__local(p_local, half) {
  const _p = p_local.x;
  const _p$2 = -half.x;
  const _p$3 = half.x;
  const _tmp = _p < _p$2 ? _p$2 : _p > _p$3 ? _p$3 : _p;
  const _p$4 = p_local.y;
  const _p$5 = -half.y;
  const _p$6 = half.y;
  const _tmp$2 = _p$4 < _p$5 ? _p$5 : _p$4 > _p$6 ? _p$6 : _p$4;
  const _p$7 = p_local.z;
  const _p$8 = -half.z;
  const _p$9 = half.z;
  return _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, _tmp$2, _p$7 < _p$8 ? _p$8 : _p$7 > _p$9 ? _p$9 : _p$7);
}
function _M0FP315white_2dbear2337moonrbd7contact14tangent__basis(n) {
  const ref_v = Math.abs(n.x) < 0.9 ? _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0) : _M0FP315white_2dbear2337moonrbd4math3vec(0, 1, 0);
  const t1_raw = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(ref_v, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, ref_v.x * n.x + ref_v.y * n.y + ref_v.z * n.z));
  const t1_len = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(t1_raw);
  const t1 = t1_len > 0 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(t1_raw, 1 / t1_len) : _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0);
  const t2 = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(n, t1);
  return { _0: t1, _1: t2 };
}
function _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, point, normal_a_to_b, signed_distance, mu) {
  const n_len = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(normal_a_to_b);
  const n = n_len > 0 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(normal_a_to_b, 1 / n_len) : _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1);
  const _bind = _M0FP315white_2dbear2337moonrbd7contact14tangent__basis(n);
  const _t1 = _bind._0;
  const _t2 = _bind._1;
  return new _M0TP315white_2dbear2337moonrbd7contact12ContactPoint(ga, gb, ba, bb, point, n, _t1, _t2, signed_distance, mu, 1e-006);
}
function _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(ga, gb, ba, bb, box_pose, half, sphere_center, radius, margin, mu, out) {
  const pl = _M0MP315white_2dbear2337moonrbd4math3SE315act__inv__point(box_pose, sphere_center);
  const cl = _M0FP315white_2dbear2337moonrbd7contact30closest__point__on__box__local(pl, half);
  const diff = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(pl, cl);
  const dist = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(diff);
  if (dist > 1e-012) {
    const phi = dist - radius;
    if (phi <= margin) {
      const n_local = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(diff, 1 / dist);
      const n_world = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(box_pose.r, n_local);
      const pt_box = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(box_pose, cl);
      const pt_sph = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(sphere_center, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n_world, radius));
      _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(pt_box, pt_sph), 0.5), n_world, phi, mu));
      return;
    } else {
      return;
    }
  } else {
    const dx = half.x - Math.abs(pl.x);
    const dy = half.y - Math.abs(pl.y);
    const dz = half.z - Math.abs(pl.z);
    let n_local;
    let depth;
    _L: {
      if (dx <= dy && dx <= dz) {
        const s = pl.x >= 0 ? 1 : -1;
        n_local = _M0FP315white_2dbear2337moonrbd4math3vec(s, 0, 0);
        depth = dx;
        break _L;
      } else {
        if (dy <= dz) {
          const s = pl.y >= 0 ? 1 : -1;
          n_local = _M0FP315white_2dbear2337moonrbd4math3vec(0, s, 0);
          depth = dy;
          break _L;
        } else {
          const s = pl.z >= 0 ? 1 : -1;
          n_local = _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, s);
          depth = dz;
          break _L;
        }
      }
    }
    const n_world = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(box_pose.r, n_local);
    const phi = -(depth + radius);
    if (phi <= margin) {
      _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, _M0MP315white_2dbear2337moonrbd4math4Vec35minus(sphere_center, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n_world, radius + 0.5 * phi)), n_world, phi, mu));
      return;
    } else {
      return;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd7contact25closest__points__segments(p1, q1, p2, q2) {
  const d1 = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(q1, p1);
  const d2 = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(q2, p2);
  const r = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(p1, p2);
  const a = d1.x * d1.x + d1.y * d1.y + d1.z * d1.z;
  const e = d2.x * d2.x + d2.y * d2.y + d2.z * d2.z;
  const f = d2.x * r.x + d2.y * r.y + d2.z * r.z;
  let s = 0;
  let t = 0;
  if (a <= 1e-012 && e <= 1e-012) {
    return { _0: p1, _1: p2 };
  }
  if (a <= 1e-012) {
    const _p = f / e;
    t = _p < 0 ? 0 : _p > 1 ? 1 : _p;
  } else {
    const c = d1.x * r.x + d1.y * r.y + d1.z * r.z;
    if (e <= 1e-012) {
      const _p = -c / a;
      s = _p < 0 ? 0 : _p > 1 ? 1 : _p;
    } else {
      const b = d1.x * d2.x + d1.y * d2.y + d1.z * d2.z;
      const denom = a * e - b * b;
      if (denom !== 0) {
        const _p = (b * f - c * e) / denom;
        s = _p < 0 ? 0 : _p > 1 ? 1 : _p;
      }
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        const _p = -c / a;
        s = _p < 0 ? 0 : _p > 1 ? 1 : _p;
      } else {
        if (t > 1) {
          t = 1;
          const _p = (b - c) / a;
          s = _p < 0 ? 0 : _p > 1 ? 1 : _p;
        }
      }
    }
  }
  return { _0: _M0MP315white_2dbear2337moonrbd4math4Vec34plus(p1, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(d1, s)), _1: _M0MP315white_2dbear2337moonrbd4math4Vec34plus(p2, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(d2, t)) };
}
function _M0FP315white_2dbear2337moonrbd7contact14blend__witness(a, b, t) {
  return new _M0TP315white_2dbear2337moonrbd7contact7Witness(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.delta, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.delta, a.delta), t)), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.mid, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.mid, a.mid), t)));
}
function _M0FP315white_2dbear2337moonrbd7contact13nearest__edge(a, b) {
  const e = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.delta, a.delta);
  const _p = a.delta;
  const _p$2 = -(_p.x * e.x + _p.y * e.y + _p.z * e.z) / (e.x * e.x + e.y * e.y + e.z * e.z);
  return _M0FP315white_2dbear2337moonrbd7contact14blend__witness(a, b, _p$2 < 0 ? 0 : _p$2 > 1 ? 1 : _p$2);
}
function _M0FP315white_2dbear2337moonrbd7contact17nearest__triangle(a, b, c, cross) {
  const u = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.delta, a.delta);
  const v = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(c.delta, a.delta);
  const area2 = cross.x * cross.x + cross.y * cross.y + cross.z * cross.z;
  const _p = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(v, a.delta);
  const s = (_p.x * cross.x + _p.y * cross.y + _p.z * cross.z) / area2;
  const _p$2 = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(a.delta, u);
  const t = (_p$2.x * cross.x + _p$2.y * cross.y + _p$2.z * cross.z) / area2;
  if (s >= 0 && (t >= 0 && s + t <= 1)) {
    return new _M0TP315white_2dbear2337moonrbd7contact7Witness(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.delta, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(u, s)), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(v, t)), _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a.mid, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.mid, a.mid), s)), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(c.mid, a.mid), t)));
  }
  let best = _M0FP315white_2dbear2337moonrbd7contact13nearest__edge(a, b);
  let _bind_buf = [_M0FP315white_2dbear2337moonrbd7contact13nearest__edge(b, c), _M0FP315white_2dbear2337moonrbd7contact13nearest__edge(c, a)];
  let _bind_len = 2;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const other = _bind$2[_];
      if (_M0MP315white_2dbear2337moonrbd4math4Vec34norm(other.delta) < _M0MP315white_2dbear2337moonrbd4math4Vec34norm(best.delta)) {
        best = other;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return best;
}
function _M0FP315white_2dbear2337moonrbd7contact8unit__or(v, fallback) {
  const len = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(v);
  return len > 1e-015 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(v, 1 / len) : fallback;
}
function _M0FP315white_2dbear2337moonrbd7contact14shape__support(s, p, n) {
  const d = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(_M0MP315white_2dbear2337moonrbd4math4Quat7inverse(p.r), n);
  let pt;
  _L: {
    _L$2: {
      switch (s.$tag) {
        case 1: {
          const _Sphere = s;
          const _r = _Sphere._0;
          pt = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(d, _r);
          break;
        }
        case 3: {
          const _Capsule = s;
          const _r$2 = _Capsule._0;
          const _h = _Capsule._1;
          const _tmp = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(d, _r$2);
          const _p = d.z;
          pt = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_tmp, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _p < 0 ? -_h : _h));
          break;
        }
        case 4: {
          const _Cylinder = s;
          const _r$3 = _Cylinder._0;
          const _h$2 = _Cylinder._1;
          const axis = _M0FP315white_2dbear2337moonrbd7contact8unit__or(_M0FP315white_2dbear2337moonrbd4math3vec(d.x, d.y, 0), _M0FP315white_2dbear2337moonrbd4math4zero());
          const _tmp$2 = axis.x * _r$3;
          const _tmp$3 = axis.y * _r$3;
          const _p$2 = d.z;
          pt = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$2, _tmp$3, _p$2 < 0 ? -_h$2 : _h$2);
          break;
        }
        case 2: {
          const _Box = s;
          const _h$3 = _Box._0;
          const _p$3 = d.x;
          const _p$4 = _h$3.x;
          const _tmp$4 = _p$3 < 0 ? -_p$4 : _p$4;
          const _p$5 = d.y;
          const _p$6 = _h$3.y;
          const _tmp$5 = _p$5 < 0 ? -_p$6 : _p$6;
          const _p$7 = d.z;
          const _p$8 = _h$3.z;
          pt = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$4, _tmp$5, _p$7 < 0 ? -_p$8 : _p$8);
          break;
        }
        case 5: {
          const _Ellipsoid = s;
          const _h$4 = _Ellipsoid._0;
          const v = _M0FP315white_2dbear2337moonrbd7contact8unit__or(_M0FP315white_2dbear2337moonrbd4math3vec(_h$4.x * d.x, _h$4.y * d.y, _h$4.z * d.z), _M0FP315white_2dbear2337moonrbd4math4zero());
          pt = _M0FP315white_2dbear2337moonrbd4math3vec(_h$4.x * v.x, _h$4.y * v.y, _h$4.z * v.z);
          break;
        }
        case 0: {
          break _L$2;
        }
        default: {
          break _L$2;
        }
      }
      break _L;
    }
    pt = _M0FP315white_2dbear2337moonrbd4math4zero();
  }
  return _M0MP315white_2dbear2337moonrbd4math3SE310act__point(p, pt);
}
function _M0FP315white_2dbear2337moonrbd7contact12convex__pairN7supportS5276(sa, pa, sb, pb, dir) {
  const a = _M0FP315white_2dbear2337moonrbd7contact14shape__support(sa, pa, dir);
  const b = _M0FP315white_2dbear2337moonrbd7contact14shape__support(sb, pb, _M0MP315white_2dbear2337moonrbd4math4Vec33neg(dir));
  return new _M0TP315white_2dbear2337moonrbd7contact7Witness(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(a, b), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(a, b), 0.5));
}
function _M0FP315white_2dbear2337moonrbd7contact12convex__pairN9add__faceS5277(verts, inside, faces, i, j, k) {
  if (i < 0 || i >= verts.len) {
    $panic();
  }
  const a = verts.buf[i];
  if (j < 0 || j >= verts.len) {
    $panic();
  }
  const b = verts.buf[j];
  if (k < 0 || k >= verts.len) {
    $panic();
  }
  const c = verts.buf[k];
  const cross = _M0MP315white_2dbear2337moonrbd4math4Vec35cross(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(b.delta, a.delta), _M0MP315white_2dbear2337moonrbd4math4Vec35minus(c.delta, a.delta));
  const len = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(cross);
  if (len <= 1e-022) {
    return undefined;
  }
  const _p = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(inside, a.delta);
  const flipped = _p.x * cross.x + _p.y * cross.y + _p.z * cross.z > 0;
  const normal = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(cross, (flipped ? -1 : 1) / len);
  const _tmp = faces.val;
  const _tmp$2 = flipped ? k : j;
  const _tmp$3 = flipped ? j : k;
  const _p$2 = a.delta;
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(_tmp, new _M0TP315white_2dbear2337moonrbd7contact4Face(i, _tmp$2, _tmp$3, normal, normal.x * _p$2.x + normal.y * _p$2.y + normal.z * _p$2.z, _M0FP315white_2dbear2337moonrbd7contact17nearest__triangle(a, b, c, cross)));
}
function _M0FP315white_2dbear2337moonrbd7contact12convex__pairN4edgeS5278(rim, i, j) {
  const _bind = rim.len;
  let _tmp = 0;
  while (true) {
    const idx = _tmp;
    if (idx < _bind) {
      if (idx < 0 || idx >= rim.len) {
        $panic();
      }
      const _p = rim.buf[idx];
      const _p$2 = { _0: j, _1: i };
      if (_p._0 === _p$2._0 && _p._1 === _p$2._1) {
        _M0MPC15array5Array6removeGUiiEE(rim, idx);
        return undefined;
      }
      _tmp = idx + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(rim, { _0: i, _1: j });
}
function _M0FP315white_2dbear2337moonrbd7contact12convex__pair(ga, gb, ba, bb, sa, pa, sb, pb, margin, mu, out) {
  const n = _M0FP315white_2dbear2337moonrbd7contact8unit__or(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(pb.p, pa.p), _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0));
  const first = _M0FP315white_2dbear2337moonrbd7contact12convex__pairN7supportS5276(sa, pa, sb, pb, n);
  const _p = first.delta;
  if (_p.x * n.x + _p.y * n.y + _p.z * n.z < -margin) {
    return undefined;
  }
  const second = _M0FP315white_2dbear2337moonrbd7contact12convex__pairN7supportS5276(sa, pa, sb, pb, _M0MP315white_2dbear2337moonrbd4math4Vec33neg(n));
  const line = _M0FP315white_2dbear2337moonrbd7contact8unit__or(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(first.delta, second.delta), n);
  const _bind = _M0FP315white_2dbear2337moonrbd7contact14tangent__basis(line);
  const _t1 = _bind._0;
  const _t2 = _bind._1;
  const third = _M0FP315white_2dbear2337moonrbd7contact12convex__pairN7supportS5276(sa, pa, sb, pb, _t1);
  const perp = _M0FP315white_2dbear2337moonrbd7contact8unit__or(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(line, _M0MP315white_2dbear2337moonrbd4math4Vec35minus(third.delta, first.delta)), _t2);
  const fourth = _M0FP315white_2dbear2337moonrbd7contact12convex__pairN7supportS5276(sa, pa, sb, pb, perp);
  const verts = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact7WitnessE([first, second, third, fourth], 4);
  const inside = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(first.delta, second.delta), third.delta), fourth.delta), 0.25);
  const faces = new _M0TPB8MutLocalGRPB5ArrayGRP315white_2dbear2337moonrbd7contact4FaceEE(new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact4FaceE([], 0));
  _M0FP315white_2dbear2337moonrbd7contact12convex__pairN9add__faceS5277(verts, inside, faces, 0, 1, 2);
  _M0FP315white_2dbear2337moonrbd7contact12convex__pairN9add__faceS5277(verts, inside, faces, 0, 2, 3);
  _M0FP315white_2dbear2337moonrbd7contact12convex__pairN9add__faceS5277(verts, inside, faces, 0, 3, 1);
  _M0FP315white_2dbear2337moonrbd7contact12convex__pairN9add__faceS5277(verts, inside, faces, 1, 3, 2);
  let _tmp = 0;
  while (true) {
    const iteration = _tmp;
    if (iteration < 80) {
      const _p$2 = faces.val;
      if (_p$2.len === 0) {
        return undefined;
      }
      const _bind$2 = faces.val;
      if (0 >= _bind$2.len) {
        $panic();
      }
      let face = _bind$2.buf[0];
      let outside = false;
      const _bind$3 = faces.val;
      const _bind$4 = _bind$3.len;
      const _bind$5 = _bind$3.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$4) {
          const f = _bind$5[_];
          if (f.height < -1e-012) {
            outside = true;
          }
          const _p$3 = f.nearest.delta;
          const _p$4 = f.nearest.delta;
          const _tmp$3 = _p$3.x * _p$4.x + _p$3.y * _p$4.y + _p$3.z * _p$4.z;
          const _p$5 = face.nearest.delta;
          const _p$6 = face.nearest.delta;
          if (_tmp$3 < _p$5.x * _p$6.x + _p$5.y * _p$6.y + _p$5.z * _p$6.z) {
            face = f;
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const dist = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(face.nearest.delta);
      const normal = outside ? _M0FP315white_2dbear2337moonrbd7contact8unit__or(_M0MP315white_2dbear2337moonrbd4math4Vec33neg(face.nearest.delta), face.normal) : face.normal;
      const next = _M0FP315white_2dbear2337moonrbd7contact12convex__pairN7supportS5276(sa, pa, sb, pb, normal);
      const _p$3 = next.delta;
      const h = _p$3.x * normal.x + _p$3.y * normal.y + _p$3.z * normal.z;
      if (h < -margin - 1e-012) {
        return undefined;
      }
      const phi = outside ? dist : -dist;
      if (h + phi <= 1e-009 || (iteration === 79 || faces.val.len > ((Math.imul(2, verts.len) | 0) - 4 | 0))) {
        if (phi <= margin + 1e-009) {
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, face.nearest.mid, normal, phi, mu));
        }
        return undefined;
      }
      const rim = new _M0TPB5ArrayGUiiEE([], 0);
      const kept = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact4FaceE([], 0);
      const _bind$6 = faces.val;
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$3 = 0;
      while (true) {
        const _ = _tmp$3;
        if (_ < _bind$7) {
          const f = _bind$8[_];
          const _p$4 = next.delta;
          const _p$5 = f.normal;
          if (_p$4.x * _p$5.x + _p$4.y * _p$5.y + _p$4.z * _p$5.z > f.height + 1e-013) {
            _M0FP315white_2dbear2337moonrbd7contact12convex__pairN4edgeS5278(rim, f.i, f.j);
            _M0FP315white_2dbear2337moonrbd7contact12convex__pairN4edgeS5278(rim, f.j, f.k);
            _M0FP315white_2dbear2337moonrbd7contact12convex__pairN4edgeS5278(rim, f.k, f.i);
          } else {
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(kept, f);
          }
          _tmp$3 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (rim.len === 0) {
        return undefined;
      }
      faces.val = kept;
      const idx = verts.len;
      _M0MPC15array5Array4pushGRPB5ArrayGdEE(verts, next);
      const _bind$9 = rim.len;
      const _bind$10 = rim.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$9) {
          const pair = _bind$10[_];
          _M0FP315white_2dbear2337moonrbd7contact12convex__pairN9add__faceS5277(verts, inside, faces, pair._0, pair._1, idx);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = iteration + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd7contact16cylinder__sphere(ga, gb, ba, bb, pose, r, h, center, radius, margin, mu, out) {
  const p = _M0MP315white_2dbear2337moonrbd4math3SE315act__inv__point(pose, center);
  const xy = _M0FP315white_2dbear2337moonrbd4math3vec(p.x, p.y, 0);
  const side = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(xy) - r;
  const cap = Math.abs(p.z) - h;
  const radial = _M0FP315white_2dbear2337moonrbd7contact8unit__or(xy, _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0));
  const axial = _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, p.z < 0 ? -1 : 1);
  let normal;
  let distance;
  _L: {
    if (side > 0 && cap > 0) {
      const diff = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(radial, side), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(axial, cap));
      normal = _M0FP315white_2dbear2337moonrbd7contact8unit__or(diff, axial);
      distance = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(diff);
      break _L;
    } else {
      if (side > cap) {
        normal = radial;
        distance = side;
        break _L;
      } else {
        normal = axial;
        distance = cap;
        break _L;
      }
    }
  }
  const phi = distance - radius;
  if (phi <= margin) {
    const n = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(pose.r, normal);
    const mid = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(center, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, radius + phi * 0.5));
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, mid, n, phi, mu));
    return;
  } else {
    return;
  }
}
function _M0FP315white_2dbear2337moonrbd7contact13flip__contact(c) {
  const n = _M0MP315white_2dbear2337moonrbd4math4Vec33neg(c.normal);
  const _bind = _M0FP315white_2dbear2337moonrbd7contact14tangent__basis(n);
  const _t1 = _bind._0;
  const _t2 = _bind._1;
  return new _M0TP315white_2dbear2337moonrbd7contact12ContactPoint(c.geom_b, c.geom_a, c.body_b, c.body_a, c.point, n, _t1, _t2, c.signed_distance, c.mu, c.compliance);
}
function _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, p_world, radius) {
  const nw = _env._8;
  const out = _env._7;
  const mu = _env._6;
  const margin = _env._5;
  const plane_pose = _env._4;
  const bb = _env._3;
  const ba = _env._2;
  const gb = _env._1;
  const ga = _env._0;
  const _p = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(p_world, plane_pose.p);
  const phi = _p.x * nw.x + _p.y * nw.y + _p.z * nw.z - radius;
  if (phi <= margin) {
    const pt = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(p_world, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(nw, radius + 0.5 * phi));
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, pt, nw, phi, mu));
    return;
  } else {
    return;
  }
}
function _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shape(ga, gb, ba, bb, plane_pose, plane_normal_local, shape_b, pose_b, margin, mu, out) {
  const n = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(plane_pose.r, plane_normal_local);
  const n_len = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(n);
  if (n_len <= 0) {
    return undefined;
  }
  const nw = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, 1 / n_len);
  const _env = { _0: ga, _1: gb, _2: ba, _3: bb, _4: plane_pose, _5: margin, _6: mu, _7: out, _8: nw };
  switch (shape_b.$tag) {
    case 1: {
      const _Sphere = shape_b;
      const _r = _Sphere._0;
      _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, pose_b.p, _r);
      return;
    }
    case 2: {
      const _Box = shape_b;
      const _h = _Box._0;
      let _bind_buf = [-1, 1];
      let _bind_len = 2;
      const _bind = _bind_len;
      const _bind$2 = _bind_buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const sx = _bind$2[_];
          let _bind_buf$2 = [-1, 1];
          let _bind_len$2 = 2;
          const _bind$3 = _bind_len$2;
          const _bind$4 = _bind_buf$2;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$3) {
              const sy = _bind$4[_$2];
              let _bind_buf$3 = [-1, 1];
              let _bind_len$3 = 2;
              const _bind$5 = _bind_len$3;
              const _bind$6 = _bind_buf$3;
              let _tmp$3 = 0;
              while (true) {
                const _$3 = _tmp$3;
                if (_$3 < _bind$5) {
                  const sz = _bind$6[_$3];
                  const corner = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pose_b, _M0FP315white_2dbear2337moonrbd4math3vec(sx * _h.x, sy * _h.y, sz * _h.z));
                  _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, corner, 0);
                  _tmp$3 = _$3 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    }
    case 3: {
      const _Capsule = shape_b;
      const _r$2 = _Capsule._0;
      const _hl = _Capsule._1;
      _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pose_b, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _hl)), _r$2);
      _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pose_b, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -_hl)), _r$2);
      return;
    }
    case 4: {
      const _Cylinder = shape_b;
      const _r$3 = _Cylinder._0;
      const _hl$2 = _Cylinder._1;
      const local_normal = _M0MP315white_2dbear2337moonrbd4math4Quat6rotate(_M0MP315white_2dbear2337moonrbd4math4Quat7inverse(pose_b.r), nw);
      if (Math.abs(local_normal.x) > 1e-010 && Math.abs(local_normal.y) > 1e-010) {
        _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, _M0FP315white_2dbear2337moonrbd7contact14shape__support(shape_b, pose_b, _M0MP315white_2dbear2337moonrbd4math4Vec33neg(nw)), 0);
      }
      let _bind_buf$2 = [-_hl$2, _hl$2];
      let _bind_len$2 = 2;
      const _bind$3 = _bind_len$2;
      const _bind$4 = _bind_buf$2;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$3) {
          const sz = _bind$4[_];
          let _bind_buf$3 = [_M0FP315white_2dbear2337moonrbd4math3vec(_r$3, 0, sz), _M0FP315white_2dbear2337moonrbd4math3vec(-_r$3, 0, sz), _M0FP315white_2dbear2337moonrbd4math3vec(0, _r$3, sz), _M0FP315white_2dbear2337moonrbd4math3vec(0, -_r$3, sz)];
          let _bind_len$3 = 4;
          const _bind$5 = _bind_len$3;
          const _bind$6 = _bind_buf$3;
          let _tmp$3 = 0;
          while (true) {
            const _$2 = _tmp$3;
            if (_$2 < _bind$5) {
              const dir = _bind$6[_$2];
              _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pose_b, dir), 0);
              _tmp$3 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    }
    case 5: {
      _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shapeN8emit__ptS5389(_env, _M0FP315white_2dbear2337moonrbd7contact14shape__support(shape_b, pose_b, _M0MP315white_2dbear2337moonrbd4math4Vec33neg(nw)), 0);
      return;
    }
    case 0: {
      return;
    }
    default: {
      return;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd7contact12detect__pair(ga, gb, ba, bb, sa, pa, sb, pb, margin, mu, out) {
  const before = out.len;
  _L: {
    _L$2: {
      if (sa.$tag === 0) {
        const _Plane = sa;
        const _na = _Plane._0;
        _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shape(ga, gb, ba, bb, pa, _na, sb, pb, margin, mu, out);
      } else {
        if (sb.$tag === 0) {
          const _Plane = sb;
          const _nb = _Plane._0;
          const tmp = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE([], 0);
          _M0FP315white_2dbear2337moonrbd7contact16plane__vs__shape(gb, ga, bb, ba, pb, _nb, sa, pa, margin, mu, tmp);
          const _bind = tmp.len;
          const _bind$2 = tmp.buf;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < _bind) {
              const c = _bind$2[_];
              _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13flip__contact(c));
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        } else {
          switch (sa.$tag) {
            case 1: {
              const _Sphere = sa;
              const _ra = _Sphere._0;
              switch (sb.$tag) {
                case 1: {
                  const _Sphere$2 = sb;
                  const _rb = _Sphere$2._0;
                  const diff = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(pb.p, pa.p);
                  const dist = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(diff);
                  const phi = dist - (_ra + _rb);
                  if (phi <= margin) {
                    const n = dist > 1e-012 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(diff, 1 / dist) : _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1);
                    const pt = _M0MP315white_2dbear2337moonrbd4math4Vec34plus(pa.p, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, _ra + 0.5 * phi));
                    _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, pt, n, phi, mu));
                  }
                  break;
                }
                case 2: {
                  const _Box = sb;
                  const _hb = _Box._0;
                  const tmp = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE([], 0);
                  _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(gb, ga, bb, ba, pb, _hb, pa.p, _ra, margin, mu, tmp);
                  const _bind = tmp.len;
                  const _bind$2 = tmp.buf;
                  let _tmp = 0;
                  while (true) {
                    const _ = _tmp;
                    if (_ < _bind) {
                      const c = _bind$2[_];
                      _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13flip__contact(c));
                      _tmp = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case 4: {
                  const _Cylinder = sb;
                  const _r = _Cylinder._0;
                  const _h = _Cylinder._1;
                  const tmp$2 = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE([], 0);
                  _M0FP315white_2dbear2337moonrbd7contact16cylinder__sphere(gb, ga, bb, ba, pb, _r, _h, pa.p, _ra, margin, mu, tmp$2);
                  const _bind$3 = tmp$2.len;
                  const _bind$4 = tmp$2.buf;
                  let _tmp$2 = 0;
                  while (true) {
                    const _ = _tmp$2;
                    if (_ < _bind$3) {
                      const c = _bind$4[_];
                      _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13flip__contact(c));
                      _tmp$2 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case 3: {
                  const _Capsule = sb;
                  const _rb$2 = _Capsule._0;
                  const _hlb = _Capsule._1;
                  const p2 = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pb, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -_hlb));
                  const q2 = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pb, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _hlb));
                  const _bind$5 = _M0FP315white_2dbear2337moonrbd7contact25closest__points__segments(pa.p, pa.p, p2, q2);
                  const _cb = _bind$5._1;
                  const diff$2 = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(_cb, pa.p);
                  const dist$2 = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(diff$2);
                  const phi$2 = dist$2 - (_ra + _rb$2);
                  if (phi$2 <= margin) {
                    const n = dist$2 > 1e-012 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(diff$2, 1 / dist$2) : _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1);
                    _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, _M0MP315white_2dbear2337moonrbd4math4Vec34plus(pa.p, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, _ra + 0.5 * phi$2)), n, phi$2, mu));
                  }
                  break;
                }
                default: {
                  break _L$2;
                }
              }
              break;
            }
            case 2: {
              const _Box$2 = sa;
              const _ha = _Box$2._0;
              switch (sb.$tag) {
                case 1: {
                  const _Sphere$3 = sb;
                  const _rb$3 = _Sphere$3._0;
                  _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(ga, gb, ba, bb, pa, _ha, pb.p, _rb$3, margin, mu, out);
                  break;
                }
                case 3: {
                  const _Capsule$2 = sb;
                  const _rb$4 = _Capsule$2._0;
                  const _hlb$2 = _Capsule$2._1;
                  let _bind_buf = [-_hlb$2, 0, _hlb$2];
                  let _bind_len = 3;
                  const _bind$6 = _bind_len;
                  const _bind$7 = _bind_buf;
                  let _tmp$3 = 0;
                  while (true) {
                    const _ = _tmp$3;
                    if (_ < _bind$6) {
                      const s = _bind$7[_];
                      const center = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pb, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, s));
                      _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(ga, gb, ba, bb, pa, _ha, center, _rb$4, margin, mu, out);
                      _tmp$3 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case 2: {
                  const _Box$3 = sb;
                  const _hb$2 = _Box$3._0;
                  let _bind_buf$2 = [-1, 1];
                  let _bind_len$2 = 2;
                  const _bind$8 = _bind_len$2;
                  const _bind$9 = _bind_buf$2;
                  let _tmp$4 = 0;
                  while (true) {
                    const _ = _tmp$4;
                    if (_ < _bind$8) {
                      const sx = _bind$9[_];
                      let _bind_buf$3 = [-1, 1];
                      let _bind_len$3 = 2;
                      const _bind$10 = _bind_len$3;
                      const _bind$11 = _bind_buf$3;
                      let _tmp$5 = 0;
                      while (true) {
                        const _$2 = _tmp$5;
                        if (_$2 < _bind$10) {
                          const sy = _bind$11[_$2];
                          let _bind_buf$4 = [-1, 1];
                          let _bind_len$4 = 2;
                          const _bind$12 = _bind_len$4;
                          const _bind$13 = _bind_buf$4;
                          let _tmp$6 = 0;
                          while (true) {
                            const _$3 = _tmp$6;
                            if (_$3 < _bind$12) {
                              const sz = _bind$13[_$3];
                              const cb_w = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pb, _M0FP315white_2dbear2337moonrbd4math3vec(sx * _hb$2.x, sy * _hb$2.y, sz * _hb$2.z));
                              _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(ga, gb, ba, bb, pa, _ha, cb_w, 0, margin, mu, out);
                              const ca_w = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pa, _M0FP315white_2dbear2337moonrbd4math3vec(sx * _ha.x, sy * _ha.y, sz * _ha.z));
                              const tmp$3 = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE([], 0);
                              _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(gb, ga, bb, ba, pb, _hb$2, ca_w, 0, margin, mu, tmp$3);
                              const _bind$14 = tmp$3.len;
                              const _bind$15 = tmp$3.buf;
                              let _tmp$7 = 0;
                              while (true) {
                                const _$4 = _tmp$7;
                                if (_$4 < _bind$14) {
                                  const c = _bind$15[_$4];
                                  _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13flip__contact(c));
                                  _tmp$7 = _$4 + 1 | 0;
                                  continue;
                                } else {
                                  break;
                                }
                              }
                              _tmp$6 = _$3 + 1 | 0;
                              continue;
                            } else {
                              break;
                            }
                          }
                          _tmp$5 = _$2 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      _tmp$4 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                default: {
                  break _L$2;
                }
              }
              break;
            }
            case 3: {
              const _Capsule$3 = sa;
              const _ra$2 = _Capsule$3._0;
              const _hla = _Capsule$3._1;
              switch (sb.$tag) {
                case 2: {
                  const _Box$4 = sb;
                  const _hb$3 = _Box$4._0;
                  const tmp$3 = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE([], 0);
                  let _bind_buf$3 = [-_hla, 0, _hla];
                  let _bind_len$3 = 3;
                  const _bind$10 = _bind_len$3;
                  const _bind$11 = _bind_buf$3;
                  let _tmp$5 = 0;
                  while (true) {
                    const _ = _tmp$5;
                    if (_ < _bind$10) {
                      const s = _bind$11[_];
                      const center = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pa, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, s));
                      _M0FP315white_2dbear2337moonrbd7contact22box__vs__sphere__point(gb, ga, bb, ba, pb, _hb$3, center, _ra$2, margin, mu, tmp$3);
                      _tmp$5 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  const _bind$12 = tmp$3.len;
                  const _bind$13 = tmp$3.buf;
                  let _tmp$6 = 0;
                  while (true) {
                    const _ = _tmp$6;
                    if (_ < _bind$12) {
                      const c = _bind$13[_];
                      _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13flip__contact(c));
                      _tmp$6 = _ + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  break;
                }
                case 1: {
                  const _Sphere$4 = sb;
                  const _rb$5 = _Sphere$4._0;
                  const p1 = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pa, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -_hla));
                  const q1 = _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pa, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _hla));
                  const _bind$14 = _M0FP315white_2dbear2337moonrbd7contact25closest__points__segments(p1, q1, pb.p, pb.p);
                  const _ca = _bind$14._0;
                  const diff$3 = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(pb.p, _ca);
                  const dist$3 = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(diff$3);
                  const phi$3 = dist$3 - (_ra$2 + _rb$5);
                  if (phi$3 <= margin) {
                    const n = dist$3 > 1e-012 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(diff$3, 1 / dist$3) : _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1);
                    _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_ca, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, _ra$2 + 0.5 * phi$3)), n, phi$3, mu));
                  }
                  break;
                }
                case 3: {
                  const _Capsule$4 = sb;
                  const _rb$6 = _Capsule$4._0;
                  const _hlb$3 = _Capsule$4._1;
                  const _bind$15 = _M0FP315white_2dbear2337moonrbd7contact25closest__points__segments(_M0MP315white_2dbear2337moonrbd4math3SE310act__point(pa, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -_hla)), _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pa, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _hla)), _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pb, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -_hlb$3)), _M0MP315white_2dbear2337moonrbd4math3SE310act__point(pb, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _hlb$3)));
                  const _ca$2 = _bind$15._0;
                  const _cb$2 = _bind$15._1;
                  const diff$4 = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(_cb$2, _ca$2);
                  const dist$4 = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(diff$4);
                  const phi$4 = dist$4 - (_ra$2 + _rb$6);
                  if (phi$4 <= margin) {
                    const n = dist$4 > 1e-012 ? _M0MP315white_2dbear2337moonrbd4math4Vec35scale(diff$4, 1 / dist$4) : _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1);
                    _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, _M0FP315white_2dbear2337moonrbd7contact13make__contact(ga, gb, ba, bb, _M0MP315white_2dbear2337moonrbd4math4Vec34plus(_ca$2, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(n, _ra$2 + 0.5 * phi$4)), n, phi$4, mu));
                  }
                  break;
                }
                default: {
                  break _L$2;
                }
              }
              break;
            }
            case 4: {
              const _Cylinder$2 = sa;
              const _r$2 = _Cylinder$2._0;
              const _h$2 = _Cylinder$2._1;
              if (sb.$tag === 1) {
                const _Sphere$5 = sb;
                const _rad = _Sphere$5._0;
                _M0FP315white_2dbear2337moonrbd7contact16cylinder__sphere(ga, gb, ba, bb, pa, _r$2, _h$2, pb.p, _rad, margin, mu, out);
              } else {
                break _L$2;
              }
              break;
            }
            default: {
              break _L$2;
            }
          }
        }
      }
      break _L;
    }
    _M0FP315white_2dbear2337moonrbd7contact12convex__pair(ga, gb, ba, bb, sa, pa, sb, pb, margin, mu, out);
  }
  if (out.len === before) {
    _L$2: {
      switch (sa.$tag) {
        case 2: {
          switch (sb.$tag) {
            case 2: {
              break _L$2;
            }
            case 3: {
              break _L$2;
            }
            default: {
              return;
            }
          }
        }
        case 3: {
          if (sb.$tag === 2) {
            break _L$2;
          } else {
            return;
          }
        }
        default: {
          return;
        }
      }
    }
    _M0FP315white_2dbear2337moonrbd7contact12convex__pair(ga, gb, ba, bb, sa, pa, sb, pb, margin, mu, out);
    return;
  } else {
    return;
  }
}
function _M0FP315white_2dbear2337moonrbd7contact17geom__world__pose(g, d) {
  if (g.parent_joint < 0) {
    return g.placement;
  } else {
    const _bind = d.world;
    const _bind$2 = g.parent_joint;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _M0MP315white_2dbear2337moonrbd4math3SE37compose(_bind.buf[_bind$2], g.placement);
  }
}
function _M0FP315white_2dbear2337moonrbd7contact24detect__contacts_2einner(m, d, margin) {
  const out = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact12ContactPointE([], 0);
  const _p = m.geoms;
  const ng = _p.length;
  let poses;
  if (ng <= 0) {
    poses = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math3SE3E([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(ng);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < ng) {
        const _p$4 = m.geoms;
        const _p$5 = _M0FP315white_2dbear2337moonrbd7contact17geom__world__pose(_p$3 >>> 0 < _p$4.length ? _p$4[_p$3] : $oob(), d);
        _p$2.buf[_p$3] = _p$5;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    poses = _p$2;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < ng) {
      const _p$2 = m.geoms;
      const ga = i >>> 0 < _p$2.length ? _p$2[i] : $oob();
      const _bind = i + 1 | 0;
      let _tmp$2 = _bind;
      while (true) {
        const j = _tmp$2;
        if (j < ng) {
          _L: {
            const _p$3 = m.geoms;
            const gb = j >>> 0 < _p$3.length ? _p$3[j] : $oob();
            if (!_M0FP315white_2dbear2337moonrbd7contact12can__collide(m, ga, gb)) {
              break _L;
            }
            const mu = _M0FP315white_2dbear2337moonrbd7contact17combine__friction(ga.material, gb.material);
            const _tmp$3 = ga.parent_joint;
            const _tmp$4 = gb.parent_joint;
            const _tmp$5 = _M0FP315white_2dbear2337moonrbd7contact16collision__shape(ga.shape);
            if (i < 0 || i >= poses.len) {
              $panic();
            }
            const _tmp$6 = poses.buf[i];
            const _tmp$7 = _M0FP315white_2dbear2337moonrbd7contact16collision__shape(gb.shape);
            if (j < 0 || j >= poses.len) {
              $panic();
            }
            _M0FP315white_2dbear2337moonrbd7contact12detect__pair(i, j, _tmp$3, _tmp$4, _tmp$5, _tmp$6, _tmp$7, poses.buf[j], margin, mu, out);
            break _L;
          }
          _tmp$2 = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return out;
}
function _M0FP315white_2dbear2337moonrbd7contact15empty__solution() {
  return new _M0TP315white_2dbear2337moonrbd7contact20MultiContactSolution(new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0), new _M0TPB5ArrayGdE([], 0), new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0), new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeE([], 0), 0, 0, 0, 0, true);
}
function _M0FP315white_2dbear2337moonrbd7contact13project__cone(y, mu) {
  let _tmp;
  if (mu >= 0) {
    let _tmp$2;
    if (mu >= _M0FPB18double__min__value && mu <= _M0FPB18double__max__value) {
      const _p = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(y);
      _tmp$2 = _p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const r = Math.sqrt(y.x * y.x + y.y * y.y);
    if (mu === 0) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math3vec(0, 0, _M0MPC16double6Double3max(y.z, 0)));
    }
    if (y.z >= 0 && r <= mu * y.z) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(y);
    }
    if (y.z <= -mu * r) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math4zero());
    }
    let t;
    let n;
    _L: {
      if (mu <= 1) {
        const h = Math.sqrt(1 + mu * mu);
        t = mu / h;
        n = 1 / h;
        break _L;
      } else {
        const inv = 1 / mu;
        const h = Math.sqrt(1 + inv * inv);
        t = 1 / h;
        n = inv / h;
        break _L;
      }
    }
    const length = t * r + n * y.z;
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math3vec(y.x / r * t * length, y.y / r * t * length, n * length));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd7contact13project__coneN6recordS5640, "contact/friction_cone.mbt:5:5-5:31@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd7contact21evaluate__kkt_2einner(prob, lam, mode_tol) {
  const k = prob.contacts.len;
  const dim = Math.imul(3, k) | 0;
  if (lam.len === dim) {
    if (k === 0) {
      return new _M0DTPC16result6ResultGURPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3ERPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeEdERPC15error5ErrorE2Ok({ _0: new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0), _1: new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeE([], 0), _2: 0 });
    }
    const gl = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(prob.delassus, lam);
    const vels = _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd4math7InertiaE(k, _M0FP315white_2dbear2337moonrbd4math4zero());
    const modes = _M0MPC15array5Array4makeGRP315white_2dbear2337moonrbd7contact11ContactModeE(k, 0);
    let kkt = 0;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < k) {
        const base = Math.imul(3, i) | 0;
        const _bind = prob.contacts;
        if (i < 0 || i >= _bind.len) {
          $panic();
        }
        const mu = _bind.buf[i].mu;
        if (base < 0 || base >= lam.len) {
          $panic();
        }
        const _tmp$2 = lam.buf[base];
        const _bind$2 = base + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= lam.len) {
          $panic();
        }
        const _tmp$3 = lam.buf[_bind$2];
        const _bind$3 = base + 2 | 0;
        if (_bind$3 < 0 || _bind$3 >= lam.len) {
          $panic();
        }
        const li = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$2, _tmp$3, lam.buf[_bind$3]);
        if (base < 0 || base >= gl.len) {
          $panic();
        }
        const _tmp$4 = gl.buf[base];
        const _bind$4 = prob.v_free;
        if (base < 0 || base >= _bind$4.len) {
          $panic();
        }
        const _tmp$5 = _tmp$4 + _bind$4.buf[base];
        const _bind$5 = base + 1 | 0;
        if (_bind$5 < 0 || _bind$5 >= gl.len) {
          $panic();
        }
        const _tmp$6 = gl.buf[_bind$5];
        const _bind$6 = prob.v_free;
        const _bind$7 = base + 1 | 0;
        if (_bind$7 < 0 || _bind$7 >= _bind$6.len) {
          $panic();
        }
        const _tmp$7 = _tmp$6 + _bind$6.buf[_bind$7];
        const _bind$8 = base + 2 | 0;
        if (_bind$8 < 0 || _bind$8 >= gl.len) {
          $panic();
        }
        const _tmp$8 = gl.buf[_bind$8];
        const _bind$9 = prob.v_free;
        const _bind$10 = base + 2 | 0;
        if (_bind$10 < 0 || _bind$10 >= _bind$9.len) {
          $panic();
        }
        const ui = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$5, _tmp$7, _tmp$8 + _bind$9.buf[_bind$10]);
        if (i < 0 || i >= vels.len) {
          $panic();
        }
        vels.buf[i] = ui;
        const slip = Math.sqrt(ui.x * ui.x + ui.y * ui.y);
        const _p = li.z;
        const _bind$11 = _p <= mode_tol ? 0 : slip <= mode_tol ? 1 : 2;
        if (i < 0 || i >= modes.len) {
          $panic();
        }
        modes.buf[i] = _bind$11;
        const dual = _M0FP315white_2dbear2337moonrbd4math3vec(ui.x, ui.y, ui.z + mu * slip);
        const g_scale = (_M0MP315white_2dbear2337moonrbd4math8DenseMat2at(prob.delassus, base, base) + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(prob.delassus, base + 1 | 0, base + 1 | 0) + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(prob.delassus, base + 2 | 0, base + 2 | 0)) / 3;
        const alpha = g_scale > 1e-009 ? 1 / g_scale : 1;
        const _bind$12 = _M0FP315white_2dbear2337moonrbd7contact13project__cone(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(li, _M0MP315white_2dbear2337moonrbd4math4Vec35scale(dual, alpha)), mu);
        let proj;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          proj = _ok._0;
        } else {
          return _bind$12;
        }
        const nat = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(li, proj));
        const comp = Math.abs(li.x * dual.x + li.y * dual.y + li.z * dual.z);
        const pen = _M0MPC16double6Double3max(-ui.z, 0);
        kkt = _M0MPC16double6Double3max(_M0MPC16double6Double3max(_M0MPC16double6Double3max(kkt, nat), comp), pen);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGURPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3ERPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeEdERPC15error5ErrorE2Ok({ _0: vels, _1: modes, _2: kkt });
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd7contact21evaluate__kkt_2einnerN6recordS5651, "contact/multi_solver.mbt:67:36-67:74@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd7contact15factor__shifted(g, rho) {
  const n = g.rows;
  const shifted = _M0MP315white_2dbear2337moonrbd4math8DenseMat4copy(g);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < n) {
      _M0MP315white_2dbear2337moonrbd4math8DenseMat3put(shifted, i, i, _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(shifted, i, i) + rho);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP315white_2dbear2337moonrbd4math8DenseMat8cholesky(shifted);
}
function _M0FP315white_2dbear2337moonrbd7contact19solve__admm_2einner(prob, config) {
  const k = prob.contacts.len;
  if (k === 0) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd7contact15empty__solution());
  }
  const dim = Math.imul(3, k) | 0;
  const g = prob.delassus;
  const c = prob.v_free;
  let rho;
  let _tmp;
  if (config.rho > 0) {
    const _p = config.rho;
    _tmp = _p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    rho = config.rho;
  } else {
    let tr = 0;
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < dim) {
        tr = tr + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, i, i);
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const avg = tr / (dim + 0);
    rho = _M0MPC16double6Double3max(avg * 0.25, 0.001);
  }
  const _bind = _M0FP315white_2dbear2337moonrbd7contact15factor__shifted(g, rho);
  let chol;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    chol = _ok._0;
  } else {
    return _bind;
  }
  const z = _M0MPC15array5Array4makeGdE(dim, 0);
  const y = _M0MPC15array5Array4makeGdE(dim, 0);
  const d_shift = _M0MPC15array5Array4makeGdE(dim, 0);
  if (config.warm_start.len === dim) {
    let _tmp$2 = 0;
    while (true) {
      const i = _tmp$2;
      if (i < k) {
        const base = Math.imul(3, i) | 0;
        const _bind$2 = config.warm_start;
        if (base < 0 || base >= _bind$2.len) {
          $panic();
        }
        const _tmp$3 = _bind$2.buf[base];
        const _bind$3 = config.warm_start;
        const _bind$4 = base + 1 | 0;
        if (_bind$4 < 0 || _bind$4 >= _bind$3.len) {
          $panic();
        }
        const _tmp$4 = _bind$3.buf[_bind$4];
        const _bind$5 = config.warm_start;
        const _bind$6 = base + 2 | 0;
        if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
          $panic();
        }
        const _tmp$5 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$3, _tmp$4, _bind$5.buf[_bind$6]);
        const _bind$7 = prob.contacts;
        if (i < 0 || i >= _bind$7.len) {
          $panic();
        }
        const _bind$8 = _M0FP315white_2dbear2337moonrbd7contact13project__cone(_tmp$5, _bind$7.buf[i].mu);
        let p;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          p = _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = p.x;
        if (base < 0 || base >= z.len) {
          $panic();
        }
        z.buf[base] = _bind$9;
        const _bind$10 = base + 1 | 0;
        const _bind$11 = p.y;
        if (_bind$10 < 0 || _bind$10 >= z.len) {
          $panic();
        }
        z.buf[_bind$10] = _bind$11;
        const _bind$12 = base + 2 | 0;
        const _bind$13 = p.z;
        if (_bind$12 < 0 || _bind$12 >= z.len) {
          $panic();
        }
        z.buf[_bind$12] = _bind$13;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const gz = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(g, z);
    let _tmp$3 = 0;
    while (true) {
      const i = _tmp$3;
      if (i < k) {
        const base = Math.imul(3, i) | 0;
        if (base < 0 || base >= gz.len) {
          $panic();
        }
        const _tmp$4 = gz.buf[base];
        if (base < 0 || base >= c.len) {
          $panic();
        }
        const u0 = _tmp$4 + c.buf[base];
        const _bind$2 = base + 1 | 0;
        if (_bind$2 < 0 || _bind$2 >= gz.len) {
          $panic();
        }
        const _tmp$5 = gz.buf[_bind$2];
        const _bind$3 = base + 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= c.len) {
          $panic();
        }
        const u1 = _tmp$5 + c.buf[_bind$3];
        const _bind$4 = base + 2 | 0;
        if (_bind$4 < 0 || _bind$4 >= gz.len) {
          $panic();
        }
        const _tmp$6 = gz.buf[_bind$4];
        const _bind$5 = base + 2 | 0;
        if (_bind$5 < 0 || _bind$5 >= c.len) {
          $panic();
        }
        const u2 = _tmp$6 + c.buf[_bind$5];
        const slip = Math.sqrt(u0 * u0 + u1 * u1);
        const _bind$6 = prob.contacts;
        if (i < 0 || i >= _bind$6.len) {
          $panic();
        }
        const mu = _bind$6.buf[i].mu;
        const _bind$7 = base + 2 | 0;
        const _bind$8 = mu * slip;
        if (_bind$7 < 0 || _bind$7 >= d_shift.len) {
          $panic();
        }
        d_shift.buf[_bind$7] = _bind$8;
        if (base < 0 || base >= y.len) {
          $panic();
        }
        y.buf[base] = u0;
        const _bind$9 = base + 1 | 0;
        if (_bind$9 < 0 || _bind$9 >= y.len) {
          $panic();
        }
        y.buf[_bind$9] = u1;
        const _bind$10 = base + 2 | 0;
        const _bind$11 = _M0MPC16double6Double3max(u2 + mu * slip, 0);
        if (_bind$10 < 0 || _bind$10 >= y.len) {
          $panic();
        }
        y.buf[_bind$10] = _bind$11;
        _tmp$3 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const alpha = config.omega >= 1 && config.omega <= 1.8 ? config.omega : 1.5;
  const rhs = _M0MPC15array5Array4makeGdE(dim, 0);
  let iters = 0;
  let primal_res = 0;
  let dual_res = 0;
  let last_kkt = 1000000000;
  let converged = false;
  let refactors = 0;
  let last_vels = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0);
  let last_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeE([], 0);
  const _bind$2 = config.max_iters;
  let _tmp$2 = 1;
  let _tmp$3 = 1 <= _bind$2;
  while (true) {
    const iter = _tmp$2;
    const _more = _tmp$3;
    if (_more) {
      iters = iter;
      let _tmp$4 = 0;
      while (true) {
        const i = _tmp$4;
        if (i < dim) {
          const _tmp$5 = rho;
          if (i < 0 || i >= z.len) {
            $panic();
          }
          const _tmp$6 = _tmp$5 * z.buf[i];
          if (i < 0 || i >= y.len) {
            $panic();
          }
          const _tmp$7 = _tmp$6 + y.buf[i];
          if (i < 0 || i >= c.len) {
            $panic();
          }
          const _tmp$8 = _tmp$7 - c.buf[i];
          if (i < 0 || i >= d_shift.len) {
            $panic();
          }
          const _bind$3 = _tmp$8 - d_shift.buf[i];
          if (i < 0 || i >= rhs.len) {
            $panic();
          }
          rhs.buf[i] = _bind$3;
          _tmp$4 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const lam = _M0MP315white_2dbear2337moonrbd4math8DenseMat13solve__factor(chol, rhs);
      primal_res = 0;
      dual_res = 0;
      let _tmp$5 = 0;
      while (true) {
        const i = _tmp$5;
        if (i < k) {
          const base = Math.imul(3, i) | 0;
          const _bind$3 = prob.contacts;
          if (i < 0 || i >= _bind$3.len) {
            $panic();
          }
          const mu = _bind$3.buf[i].mu;
          if (base < 0 || base >= lam.len) {
            $panic();
          }
          const _tmp$6 = alpha * lam.buf[base];
          const _tmp$7 = 1 - alpha;
          if (base < 0 || base >= z.len) {
            $panic();
          }
          const h0 = _tmp$6 + _tmp$7 * z.buf[base];
          const _bind$4 = base + 1 | 0;
          if (_bind$4 < 0 || _bind$4 >= lam.len) {
            $panic();
          }
          const _tmp$8 = alpha * lam.buf[_bind$4];
          const _tmp$9 = 1 - alpha;
          const _bind$5 = base + 1 | 0;
          if (_bind$5 < 0 || _bind$5 >= z.len) {
            $panic();
          }
          const h1 = _tmp$8 + _tmp$9 * z.buf[_bind$5];
          const _bind$6 = base + 2 | 0;
          if (_bind$6 < 0 || _bind$6 >= lam.len) {
            $panic();
          }
          const _tmp$10 = alpha * lam.buf[_bind$6];
          const _tmp$11 = 1 - alpha;
          const _bind$7 = base + 2 | 0;
          if (_bind$7 < 0 || _bind$7 >= z.len) {
            $panic();
          }
          const h2 = _tmp$10 + _tmp$11 * z.buf[_bind$7];
          if (base < 0 || base >= y.len) {
            $panic();
          }
          const _tmp$12 = h0 - y.buf[base] / rho;
          const _bind$8 = base + 1 | 0;
          if (_bind$8 < 0 || _bind$8 >= y.len) {
            $panic();
          }
          const _tmp$13 = h1 - y.buf[_bind$8] / rho;
          const _bind$9 = base + 2 | 0;
          if (_bind$9 < 0 || _bind$9 >= y.len) {
            $panic();
          }
          const cand = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$12, _tmp$13, h2 - y.buf[_bind$9] / rho);
          const _bind$10 = _M0FP315white_2dbear2337moonrbd7contact13project__cone(cand, mu);
          let zp;
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            zp = _ok._0;
          } else {
            return _bind$10;
          }
          const _tmp$14 = zp.x;
          if (base < 0 || base >= z.len) {
            $panic();
          }
          const dz0 = Math.abs(_tmp$14 - z.buf[base]);
          const _tmp$15 = zp.y;
          const _bind$11 = base + 1 | 0;
          if (_bind$11 < 0 || _bind$11 >= z.len) {
            $panic();
          }
          const dz1 = Math.abs(_tmp$15 - z.buf[_bind$11]);
          const _tmp$16 = zp.z;
          const _bind$12 = base + 2 | 0;
          if (_bind$12 < 0 || _bind$12 >= z.len) {
            $panic();
          }
          const dz2 = Math.abs(_tmp$16 - z.buf[_bind$12]);
          dual_res = _M0MPC16double6Double3max(dual_res, rho * _M0MPC16double6Double3max(_M0MPC16double6Double3max(dz0, dz1), dz2));
          if (base < 0 || base >= lam.len) {
            $panic();
          }
          const p0 = Math.abs(lam.buf[base] - zp.x);
          const _bind$13 = base + 1 | 0;
          if (_bind$13 < 0 || _bind$13 >= lam.len) {
            $panic();
          }
          const p1 = Math.abs(lam.buf[_bind$13] - zp.y);
          const _bind$14 = base + 2 | 0;
          if (_bind$14 < 0 || _bind$14 >= lam.len) {
            $panic();
          }
          const p2 = Math.abs(lam.buf[_bind$14] - zp.z);
          primal_res = _M0MPC16double6Double3max(primal_res, _M0MPC16double6Double3max(_M0MPC16double6Double3max(p0, p1), p2));
          const _bind$15 = zp.x;
          if (base < 0 || base >= z.len) {
            $panic();
          }
          z.buf[base] = _bind$15;
          const _bind$16 = base + 1 | 0;
          const _bind$17 = zp.y;
          if (_bind$16 < 0 || _bind$16 >= z.len) {
            $panic();
          }
          z.buf[_bind$16] = _bind$17;
          const _bind$18 = base + 2 | 0;
          const _bind$19 = zp.z;
          if (_bind$18 < 0 || _bind$18 >= z.len) {
            $panic();
          }
          z.buf[_bind$18] = _bind$19;
          if (base < 0 || base >= y.len) {
            $panic();
          }
          const _bind$20 = y.buf[base] + rho * (zp.x - h0);
          if (base < 0 || base >= y.len) {
            $panic();
          }
          y.buf[base] = _bind$20;
          const _bind$21 = base + 1 | 0;
          const _bind$22 = base + 1 | 0;
          if (_bind$22 < 0 || _bind$22 >= y.len) {
            $panic();
          }
          const _bind$23 = y.buf[_bind$22] + rho * (zp.y - h1);
          if (_bind$21 < 0 || _bind$21 >= y.len) {
            $panic();
          }
          y.buf[_bind$21] = _bind$23;
          const _bind$24 = base + 2 | 0;
          const _bind$25 = base + 2 | 0;
          if (_bind$25 < 0 || _bind$25 >= y.len) {
            $panic();
          }
          const _bind$26 = y.buf[_bind$25] + rho * (zp.z - h2);
          if (_bind$24 < 0 || _bind$24 >= y.len) {
            $panic();
          }
          y.buf[_bind$24] = _bind$26;
          if (base < 0 || base >= y.len) {
            $panic();
          }
          const _tmp$17 = y.buf[base];
          if (base < 0 || base >= y.len) {
            $panic();
          }
          const _tmp$18 = _tmp$17 * y.buf[base];
          const _bind$27 = base + 1 | 0;
          if (_bind$27 < 0 || _bind$27 >= y.len) {
            $panic();
          }
          const _tmp$19 = y.buf[_bind$27];
          const _bind$28 = base + 1 | 0;
          if (_bind$28 < 0 || _bind$28 >= y.len) {
            $panic();
          }
          const slip_y = Math.sqrt(_tmp$18 + _tmp$19 * y.buf[_bind$28]);
          const _bind$29 = base + 2 | 0;
          const _bind$30 = mu * slip_y;
          if (_bind$29 < 0 || _bind$29 >= d_shift.len) {
            $panic();
          }
          d_shift.buf[_bind$29] = _bind$30;
          _tmp$5 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (primal_res <= config.tol && dual_res <= config.tol || ((iter % 20 | 0) === 0 || iter === config.max_iters)) {
        const _bind$3 = _M0FP315white_2dbear2337moonrbd7contact21evaluate__kkt_2einner(prob, z, 1e-006);
        let _bind$4;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _bind$4 = _ok._0;
        } else {
          return _bind$3;
        }
        const _vels = _bind$4._0;
        const _modes = _bind$4._1;
        const _kkt = _bind$4._2;
        last_vels = _vels;
        last_modes = _modes;
        last_kkt = _kkt;
        if (_kkt <= config.tol) {
          converged = true;
          break;
        }
        if (config.rho <= 0 && (refactors < 6 && (iter % 20 | 0) === 0)) {
          if (primal_res > 10 * dual_res && rho < 1000000) {
            rho = rho * 2;
            const _bind$5 = _M0FP315white_2dbear2337moonrbd7contact15factor__shifted(g, rho);
            let _tmp$6;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$6 = _ok._0;
            } else {
              return _bind$5;
            }
            chol = _tmp$6;
            refactors = refactors + 1 | 0;
          } else {
            if (dual_res > 10 * primal_res && rho > 1e-006) {
              rho = rho * 0.5;
              const _bind$5 = _M0FP315white_2dbear2337moonrbd7contact15factor__shifted(g, rho);
              let _tmp$6;
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _tmp$6 = _ok._0;
              } else {
                return _bind$5;
              }
              chol = _tmp$6;
              refactors = refactors + 1 | 0;
            }
          }
        }
      }
      _tmp$2 = iter + 1 | 0;
      _tmp$3 = iter < _bind$2;
      continue;
    } else {
      break;
    }
  }
  let impulses;
  if (k <= 0) {
    impulses = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(k);
    let _tmp$4 = 0;
    while (true) {
      const _p$2 = _tmp$4;
      if (_p$2 < k) {
        const _p$3 = Math.imul(3, _p$2) | 0;
        if (_p$3 < 0 || _p$3 >= z.len) {
          $panic();
        }
        const _tmp$5 = z.buf[_p$3];
        const _p$4 = (Math.imul(3, _p$2) | 0) + 1 | 0;
        if (_p$4 < 0 || _p$4 >= z.len) {
          $panic();
        }
        const _tmp$6 = z.buf[_p$4];
        const _p$5 = (Math.imul(3, _p$2) | 0) + 2 | 0;
        if (_p$5 < 0 || _p$5 >= z.len) {
          $panic();
        }
        const _p$6 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$5, _tmp$6, z.buf[_p$5]);
        _p.buf[_p$2] = _p$6;
        _tmp$4 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    impulses = _p;
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd7contact20MultiContactSolution(impulses, z, last_vels, last_modes, iters, primal_res, dual_res, last_kkt, converged));
}
function _M0FP315white_2dbear2337moonrbd7contact16solve__disk__qp2(a, b, d, r0, r1, radius) {
  if (radius <= 1e-015) {
    return _M0FP315white_2dbear2337moonrbd7contact16solve__disk__qp2N5tupleS5811;
  }
  const det0 = a * d - b * b;
  if (det0 <= 1e-018) {
    const rn = Math.sqrt(r0 * r0 + r1 * r1);
    if (rn <= 1e-015) {
      return _M0FP315white_2dbear2337moonrbd7contact16solve__disk__qp2N5tupleS5812;
    }
    return { _0: -r0 / rn * radius, _1: -r1 / rn * radius };
  }
  const x0 = -(d * r0 - b * r1) / det0;
  const x1 = -(-b * r0 + a * r1) / det0;
  const n0 = Math.sqrt(x0 * x0 + x1 * x1);
  if (n0 <= radius) {
    return { _0: x0, _1: x1 };
  }
  let gamma = 0;
  let sx0 = x0;
  let sx1 = x1;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < 24) {
      const ag = a + gamma;
      const dg = d + gamma;
      const det = ag * dg - b * b;
      sx0 = -(dg * r0 - b * r1) / det;
      sx1 = -(-b * r0 + ag * r1) / det;
      const n = Math.sqrt(sx0 * sx0 + sx1 * sx1);
      if (Math.abs(n - radius) <= 1e-013 * (1 + radius)) {
        break;
      }
      const y0 = (dg * sx0 - b * sx1) / det;
      const y1 = (-b * sx0 + ag * sx1) / det;
      const xty = sx0 * y0 + sx1 * y1;
      if (xty <= 1e-030) {
        break;
      }
      const step = n * n * (n - radius) / (radius * xty);
      const next_gamma = _M0MPC16double6Double3max(gamma + step, 0);
      if (Math.abs(next_gamma - gamma) <= 1e-014 * (1 + gamma)) {
        gamma = next_gamma;
        break;
      }
      gamma = next_gamma;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const nf = Math.sqrt(sx0 * sx0 + sx1 * sx1);
  if (nf > radius) {
    const s = radius / nf;
    return { _0: sx0 * s, _1: sx1 * s };
  } else {
    return { _0: sx0, _1: sx1 };
  }
}
function _M0FP315white_2dbear2337moonrbd7contact18solve__pgs_2einner(prob, config) {
  const k = prob.contacts.len;
  if (k === 0) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd7contact15empty__solution());
  }
  const dim = Math.imul(3, k) | 0;
  const g = prob.delassus;
  const c = prob.v_free;
  const omega = config.omega > 0 && config.omega < 2 ? config.omega : 1;
  const lam = _M0MPC15array5Array4makeGdE(dim, 0);
  if (config.warm_start.len === dim) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < k) {
        const base = Math.imul(3, i) | 0;
        const _bind = config.warm_start;
        if (base < 0 || base >= _bind.len) {
          $panic();
        }
        const _tmp$2 = _bind.buf[base];
        const _bind$2 = config.warm_start;
        const _bind$3 = base + 1 | 0;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        const _tmp$3 = _bind$2.buf[_bind$3];
        const _bind$4 = config.warm_start;
        const _bind$5 = base + 2 | 0;
        if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
          $panic();
        }
        const _tmp$4 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$2, _tmp$3, _bind$4.buf[_bind$5]);
        const _bind$6 = prob.contacts;
        if (i < 0 || i >= _bind$6.len) {
          $panic();
        }
        const _bind$7 = _M0FP315white_2dbear2337moonrbd7contact13project__cone(_tmp$4, _bind$6.buf[i].mu);
        let p;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          p = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = p.x;
        if (base < 0 || base >= lam.len) {
          $panic();
        }
        lam.buf[base] = _bind$8;
        const _bind$9 = base + 1 | 0;
        const _bind$10 = p.y;
        if (_bind$9 < 0 || _bind$9 >= lam.len) {
          $panic();
        }
        lam.buf[_bind$9] = _bind$10;
        const _bind$11 = base + 2 | 0;
        const _bind$12 = p.z;
        if (_bind$11 < 0 || _bind$11 >= lam.len) {
          $panic();
        }
        lam.buf[_bind$11] = _bind$12;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  let iters = 0;
  let max_delta = 0;
  let converged = false;
  let last_kkt = 1000000000;
  let last_vels = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0);
  let last_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact11ContactModeE([], 0);
  const _bind = config.max_iters;
  let _tmp = 1;
  let _tmp$2 = 1 <= _bind;
  while (true) {
    const iter = _tmp;
    const _more = _tmp$2;
    if (_more) {
      iters = iter;
      max_delta = 0;
      let _tmp$3 = 0;
      while (true) {
        const i = _tmp$3;
        if (i < k) {
          const base = Math.imul(3, i) | 0;
          const _bind$2 = prob.contacts;
          if (i < 0 || i >= _bind$2.len) {
            $panic();
          }
          const mu = _bind$2.buf[i].mu;
          if (base < 0 || base >= c.len) {
            $panic();
          }
          let b0 = c.buf[base];
          const _bind$3 = base + 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= c.len) {
            $panic();
          }
          let b1 = c.buf[_bind$3];
          const _bind$4 = base + 2 | 0;
          if (_bind$4 < 0 || _bind$4 >= c.len) {
            $panic();
          }
          let b2 = c.buf[_bind$4];
          let _tmp$4 = 0;
          while (true) {
            const col = _tmp$4;
            if (col < dim) {
              if (col < base || col >= (base + 3 | 0)) {
                if (col < 0 || col >= lam.len) {
                  $panic();
                }
                const lj = lam.buf[col];
                if (lj !== 0) {
                  b0 = b0 + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base, col) * lj;
                  b1 = b1 + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base + 1 | 0, col) * lj;
                  b2 = b2 + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base + 2 | 0, col) * lj;
                }
              }
              _tmp$4 = col + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const g00 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base, base);
          const g01 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base, base + 1 | 0);
          const g02 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base, base + 2 | 0);
          const g11 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base + 1 | 0, base + 1 | 0);
          const g12 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base + 1 | 0, base + 2 | 0);
          const g22 = _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(g, base + 2 | 0, base + 2 | 0);
          if (base < 0 || base >= lam.len) {
            $panic();
          }
          const old0 = lam.buf[base];
          const _bind$5 = base + 1 | 0;
          if (_bind$5 < 0 || _bind$5 >= lam.len) {
            $panic();
          }
          const old1 = lam.buf[_bind$5];
          const _bind$6 = base + 2 | 0;
          if (_bind$6 < 0 || _bind$6 >= lam.len) {
            $panic();
          }
          const old2 = lam.buf[_bind$6];
          const rn = b2 + g02 * old0 + g12 * old1;
          const raw_n = g22 > 1e-015 ? _M0MPC16double6Double3max(-rn / g22, 0) : 0;
          const new_n = _M0MPC16double6Double3max((1 - omega) * old2 + omega * raw_n, 0);
          let new0;
          let new1;
          _L: {
            if (new_n <= 0 || mu <= 0) {
              new0 = 0;
              new1 = 0;
              break _L;
            } else {
              const rt0 = b0 + g02 * new_n;
              const rt1 = b1 + g12 * new_n;
              const _bind$7 = _M0FP315white_2dbear2337moonrbd7contact16solve__disk__qp2(g00, g01, g11, rt0, rt1, mu * new_n);
              const _tx0 = _bind$7._0;
              const _tx1 = _bind$7._1;
              const rx0 = (1 - omega) * old0 + omega * _tx0;
              const rx1 = (1 - omega) * old1 + omega * _tx1;
              const rnrm = Math.sqrt(rx0 * rx0 + rx1 * rx1);
              const lim = mu * new_n;
              if (rnrm > lim && rnrm > 0) {
                new0 = rx0 * (lim / rnrm);
                new1 = rx1 * (lim / rnrm);
                break _L;
              } else {
                new0 = rx0;
                new1 = rx1;
                break _L;
              }
            }
          }
          if (base < 0 || base >= lam.len) {
            $panic();
          }
          lam.buf[base] = new0;
          const _bind$7 = base + 1 | 0;
          if (_bind$7 < 0 || _bind$7 >= lam.len) {
            $panic();
          }
          lam.buf[_bind$7] = new1;
          const _bind$8 = base + 2 | 0;
          if (_bind$8 < 0 || _bind$8 >= lam.len) {
            $panic();
          }
          lam.buf[_bind$8] = new_n;
          const d0 = Math.abs(new0 - old0);
          const d1 = Math.abs(new1 - old1);
          const d2 = Math.abs(new_n - old2);
          max_delta = _M0MPC16double6Double3max(_M0MPC16double6Double3max(_M0MPC16double6Double3max(max_delta, d0), d1), d2);
          _tmp$3 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (max_delta <= config.tol || ((iter % 10 | 0) === 0 || iter === config.max_iters)) {
        const _bind$2 = _M0FP315white_2dbear2337moonrbd7contact21evaluate__kkt_2einner(prob, lam, 1e-006);
        let _bind$3;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _bind$3 = _ok._0;
        } else {
          return _bind$2;
        }
        const _vels = _bind$3._0;
        const _modes = _bind$3._1;
        const _kkt = _bind$3._2;
        last_vels = _vels;
        last_modes = _modes;
        last_kkt = _kkt;
        if (_kkt <= config.tol) {
          converged = true;
          break;
        }
      }
      _tmp = iter + 1 | 0;
      _tmp$2 = iter < _bind;
      continue;
    } else {
      break;
    }
  }
  let impulses;
  if (k <= 0) {
    impulses = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd4math4Vec3E([], 0);
  } else {
    const _p = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(k);
    let _tmp$3 = 0;
    while (true) {
      const _p$2 = _tmp$3;
      if (_p$2 < k) {
        const _p$3 = Math.imul(3, _p$2) | 0;
        if (_p$3 < 0 || _p$3 >= lam.len) {
          $panic();
        }
        const _tmp$4 = lam.buf[_p$3];
        const _p$4 = (Math.imul(3, _p$2) | 0) + 1 | 0;
        if (_p$4 < 0 || _p$4 >= lam.len) {
          $panic();
        }
        const _tmp$5 = lam.buf[_p$4];
        const _p$5 = (Math.imul(3, _p$2) | 0) + 2 | 0;
        if (_p$5 < 0 || _p$5 >= lam.len) {
          $panic();
        }
        const _p$6 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$4, _tmp$5, lam.buf[_p$5]);
        _p.buf[_p$2] = _p$6;
        _tmp$3 = _p$2 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    impulses = _p;
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact20MultiContactSolutionRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd7contact20MultiContactSolution(impulses, lam, last_vels, last_modes, iters, max_delta, max_delta, last_kkt, converged));
}
function _M0FP315white_2dbear2337moonrbd7contact23solve__contacts_2einner(prob, config) {
  const _bind = config.solver;
  if (_bind === 0) {
    return _M0FP315white_2dbear2337moonrbd7contact18solve__pgs_2einner(prob, config);
  } else {
    return _M0FP315white_2dbear2337moonrbd7contact19solve__admm_2einner(prob, config);
  }
}
function _M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einner(m, d, q, v, tau, dt, step, time, prev_modes, config) {
  if (dt > 0 && (dt >= _M0FPB18double__min__value && dt <= _M0FPB18double__max__value)) {
    const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, v, undefined);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
    const contacts = _M0FP315white_2dbear2337moonrbd7contact24detect__contacts_2einner(m, d, config.margin);
    const _bind$2 = _M0FP315white_2dbear2337moonrbd7contact31build__contact__problem_2einner(m, d, q, v, tau, dt, contacts, config.baumgarte, config.compliance, config.gravity);
    let prob;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      prob = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0FP315white_2dbear2337moonrbd7contact23solve__contacts_2einner(prob, config.solver);
    let solution;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      solution = _ok._0;
    } else {
      return _bind$3;
    }
    let v_next;
    if (contacts.len === 0) {
      v_next = _M0MPC15array5Array4copyGdE(prob.v_free_gen);
    } else {
      const jtl = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(_M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(prob.jc), solution.impulse_vec);
      const dv = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(prob.minv, jtl);
      const _p = m.nv;
      if (_p <= 0) {
        v_next = new _M0TPB5ArrayGdE([], 0);
      } else {
        const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
        let _tmp = 0;
        while (true) {
          const _p$3 = _tmp;
          if (_p$3 < _p) {
            const _p$4 = prob.v_free_gen;
            if (_p$3 < 0 || _p$3 >= _p$4.len) {
              $panic();
            }
            const _tmp$2 = _p$4.buf[_p$3];
            if (_p$3 < 0 || _p$3 >= dv.len) {
              $panic();
            }
            const _p$5 = _tmp$2 + dv.buf[_p$3];
            _p$2.buf[_p$3] = _p$5;
            _tmp = _p$3 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        v_next = _p$2;
      }
    }
    const _p = m.nv;
    let dq;
    if (_p <= 0) {
      dq = new _M0TPB5ArrayGdE([], 0);
    } else {
      const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p);
      let _tmp = 0;
      while (true) {
        const _p$3 = _tmp;
        if (_p$3 < _p) {
          if (_p$3 < 0 || _p$3 >= v_next.len) {
            $panic();
          }
          const _p$4 = v_next.buf[_p$3] * dt;
          _p$2.buf[_p$3] = _p$4;
          _tmp = _p$3 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      dq = _p$2;
    }
    const _bind$4 = _M0MP315white_2dbear2337moonrbd5model5Model9integrate(m, q, dq);
    let q_next;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      q_next = _ok._0;
    } else {
      return _bind$4;
    }
    if (config.clamp_limits) {
      const _p$2 = m.joints;
      const _bind$5 = _p$2.length;
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < _bind$5) {
          const _p$3 = m.joints;
          const j = i >>> 0 < _p$3.length ? _p$3[i] : $oob();
          if (j.width === 1) {
            const _p$4 = m.limits;
            const lim = i >>> 0 < _p$4.length ? _p$4[i] : $oob();
            const _bind$6 = j.iq;
            if (_bind$6 < 0 || _bind$6 >= q_next.len) {
              $panic();
            }
            const qi = q_next.buf[_bind$6];
            const _bind$7 = lim.lower;
            if (_bind$7.$tag === 1) {
              const _Some = _bind$7;
              const _lo = _Some._0;
              if (qi < _lo) {
                const _bind$8 = j.iq;
                if (_bind$8 < 0 || _bind$8 >= q_next.len) {
                  $panic();
                }
                q_next.buf[_bind$8] = _lo;
                const _bind$9 = j.iv;
                if (_bind$9 < 0 || _bind$9 >= v_next.len) {
                  $panic();
                }
                if (v_next.buf[_bind$9] < 0) {
                  const _bind$10 = j.iv;
                  if (_bind$10 < 0 || _bind$10 >= v_next.len) {
                    $panic();
                  }
                  v_next.buf[_bind$10] = 0;
                }
              }
            }
            const _bind$8 = lim.upper;
            if (_bind$8.$tag === 1) {
              const _Some = _bind$8;
              const _hi = _Some._0;
              const _bind$9 = j.iq;
              if (_bind$9 < 0 || _bind$9 >= q_next.len) {
                $panic();
              }
              if (q_next.buf[_bind$9] > _hi) {
                const _bind$10 = j.iq;
                if (_bind$10 < 0 || _bind$10 >= q_next.len) {
                  $panic();
                }
                q_next.buf[_bind$10] = _hi;
                const _bind$11 = j.iv;
                if (_bind$11 < 0 || _bind$11 >= v_next.len) {
                  $panic();
                }
                if (v_next.buf[_bind$11] > 0) {
                  const _bind$12 = j.iv;
                  if (_bind$12 < 0 || _bind$12 >= v_next.len) {
                    $panic();
                  }
                  v_next.buf[_bind$12] = 0;
                }
              }
            }
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    let max_penetration = 0;
    const _bind$5 = contacts.len;
    const _bind$6 = contacts.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$5) {
        const c = _bind$6[_];
        if (c.signed_distance < 0) {
          max_penetration = _M0MPC16double6Double3max(max_penetration, -c.signed_distance);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const pair_modes = _M0FP315white_2dbear2337moonrbd7contact22summarize__pair__modes(contacts, solution.modes);
    const events = _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modes(step, time, prev_modes, pair_modes);
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd7contact10StepResultRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd7contact10StepResult(q_next, v_next, contacts, solution, pair_modes, events, max_penetration));
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einnerN6recordS5929, "contact/stepper.mbt:197:41-197:65@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd7contact18step__moreau__jean(m, d, q, v, tau, dt, step$46$opt, time$46$opt, prev_modes$46$opt, config$46$opt) {
  let step;
  if (step$46$opt === undefined) {
    step = 0;
  } else {
    const _Some = step$46$opt;
    step = _Some;
  }
  let time;
  if (time$46$opt.$tag === 1) {
    const _Some = time$46$opt;
    time = _Some._0;
  } else {
    time = 0;
  }
  let prev_modes;
  if (prev_modes$46$opt === undefined) {
    prev_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
  } else {
    const _Some = prev_modes$46$opt;
    prev_modes = _Some;
  }
  let config;
  if (config$46$opt === undefined) {
    config = _M0MP315white_2dbear2337moonrbd7contact10StepConfig7default(undefined, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined, -1);
  } else {
    const _Some = config$46$opt;
    config = _Some;
  }
  return _M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einner(m, d, q, v, tau, dt, step, time, prev_modes, config);
}
function _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(self) {
  switch (self) {
    case 0: {
      return "Separate";
    }
    case 1: {
      return "Stick";
    }
    default: {
      return "Slip";
    }
  }
}
function _M0MP315white_2dbear2337moonrbd5audit11AuditConfig15default_2einner(step_config, penetration_tol, dynamics_residual_tol, cone_violation_tol, kinematic_tol) {
  return new _M0TP315white_2dbear2337moonrbd5audit11AuditConfig(step_config, penetration_tol, dynamics_residual_tol, cone_violation_tol, kinematic_tol);
}
function _M0FP315white_2dbear2337moonrbd5audit7vec__l2(a) {
  let s = 0;
  const _bind = a.len;
  const _bind$2 = a.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      s = s + x * x;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return Math.sqrt(s);
}
function _M0FP315white_2dbear2337moonrbd5audit18pair__mode__lookup(pairs, ga, gb) {
  const _bind = pairs.len;
  const _bind$2 = pairs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      if (p.geom_a === ga && p.geom_b === gb) {
        return p.mode;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return 0;
}
function _M0FP315white_2dbear2337moonrbd5audit18pair__modes__equal(a, b) {
  const _bind = a.len;
  const _bind$2 = a.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const p = _bind$2[_];
      const _p = _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(_M0FP315white_2dbear2337moonrbd5audit18pair__mode__lookup(b, p.geom_a, p.geom_b));
      const _p$2 = _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(p.mode);
      if (!(_p === _p$2)) {
        return false;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = b.len;
  const _bind$4 = b.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$3) {
      const p = _bind$4[_];
      const _p = _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(_M0FP315white_2dbear2337moonrbd5audit18pair__mode__lookup(a, p.geom_a, p.geom_b));
      const _p$2 = _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(p.mode);
      if (!(_p === _p$2)) {
        return false;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FP315white_2dbear2337moonrbd5audit21levenshtein__distance(a, b) {
  const m = a.len;
  const n = b.len;
  if (m === 0) {
    return n;
  }
  if (n === 0) {
    return m;
  }
  const _p = n + 1 | 0;
  let prev;
  if (_p <= 0) {
    prev = new _M0TPB5ArrayGiE([], 0);
  } else {
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGiE(_p);
    let _tmp = 0;
    while (true) {
      const _p$3 = _tmp;
      if (_p$3 < _p) {
        const _p$4 = _p$3;
        _p$2.buf[_p$3] = _p$4;
        _tmp = _p$3 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    prev = _p$2;
  }
  let curr = _M0MPC15array5Array4makeGiE(n + 1 | 0, 0);
  let _tmp = 1;
  let _tmp$2 = 1 <= m;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      const _bind = curr;
      if (0 >= _bind.len) {
        $panic();
      }
      _bind.buf[0] = i;
      let _tmp$3 = 1;
      let _tmp$4 = 1 <= n;
      while (true) {
        const j = _tmp$3;
        const _more$2 = _tmp$4;
        if (_more$2) {
          let cost;
          const _bind$2 = i - 1 | 0;
          if (_bind$2 < 0 || _bind$2 >= a.len) {
            $panic();
          }
          const _tmp$5 = a.buf[_bind$2];
          const _bind$3 = j - 1 | 0;
          if (_bind$3 < 0 || _bind$3 >= b.len) {
            $panic();
          }
          if (_tmp$5 === b.buf[_bind$3]) {
            cost = 0;
          } else {
            cost = 1;
          }
          const _bind$4 = prev;
          if (j < 0 || j >= _bind$4.len) {
            $panic();
          }
          const del = _bind$4.buf[j] + 1 | 0;
          const _bind$5 = curr;
          const _bind$6 = j - 1 | 0;
          if (_bind$6 < 0 || _bind$6 >= _bind$5.len) {
            $panic();
          }
          const ins = _bind$5.buf[_bind$6] + 1 | 0;
          const _bind$7 = prev;
          const _bind$8 = j - 1 | 0;
          if (_bind$8 < 0 || _bind$8 >= _bind$7.len) {
            $panic();
          }
          const sub = _bind$7.buf[_bind$8] + cost | 0;
          let best = del < ins ? del : ins;
          if (sub < best) {
            best = sub;
          }
          const _bind$9 = curr;
          const _bind$10 = best;
          if (j < 0 || j >= _bind$9.len) {
            $panic();
          }
          _bind$9.buf[j] = _bind$10;
          _tmp$3 = j + 1 | 0;
          _tmp$4 = j < n;
          continue;
        } else {
          break;
        }
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
      _tmp = i + 1 | 0;
      _tmp$2 = i < m;
      continue;
    } else {
      break;
    }
  }
  const _bind = prev;
  if (n < 0 || n >= _bind.len) {
    $panic();
  }
  return _bind.buf[n];
}
function _M0FP315white_2dbear2337moonrbd5audit19mode__event__tokens(events) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(events.len);
  const _p$2 = events.len;
  const _p$3 = events.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = `${_M0MPC13int3Int18to__string_2einner(_p$5.geom_a, 10)}-${_M0MPC13int3Int18to__string_2einner(_p$5.geom_b, 10)}:${_M0MP315white_2dbear2337moonrbd7contact20ContactModeEventKind5label(_p$5.kind)}`;
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _p;
}
function _M0FP315white_2dbear2337moonrbd5audit22audit__rollout_2einner(m, frames, dt, config) {
  if (dt > 0 && (dt >= _M0FPB18double__min__value && dt <= _M0FPB18double__max__value)) {
    const n = frames.len;
    if (n >= 2) {
      let _tmp = 0;
      while (true) {
        const i = _tmp;
        if (i < n) {
          if (i < 0 || i >= frames.len) {
            $panic();
          }
          const f = frames.buf[i];
          if (f.q.len === m.nq && (f.v.len === m.nv && f.tau.len === m.nv)) {
            let _tmp$2;
            const _p = f.time;
            if (_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value) {
              let _tmp$3;
              const _p$2 = f.q;
              let _tmp$4;
              let _p$3;
              _L: {
                _L$2: {
                  const _p$4 = _p$2.len;
                  const _p$5 = _p$2.buf;
                  let _tmp$5 = 0;
                  while (true) {
                    const _p$6 = _tmp$5;
                    if (_p$6 < _p$4) {
                      const _p$7 = _p$5[_p$6];
                      if (!(_p$7 >= _M0FPB18double__min__value && _p$7 <= _M0FPB18double__max__value)) {
                        _p$3 = false;
                        break _L$2;
                      }
                      _tmp$5 = _p$6 + 1 | 0;
                      continue;
                    } else {
                      break;
                    }
                  }
                  _tmp$4 = true;
                  break _L;
                }
                _tmp$4 = _p$3;
              }
              if (_tmp$4) {
                let _tmp$5;
                const _p$4 = f.v;
                let _tmp$6;
                let _p$5;
                _L$2: {
                  _L$3: {
                    const _p$6 = _p$4.len;
                    const _p$7 = _p$4.buf;
                    let _tmp$7 = 0;
                    while (true) {
                      const _p$8 = _tmp$7;
                      if (_p$8 < _p$6) {
                        const _p$9 = _p$7[_p$8];
                        if (!(_p$9 >= _M0FPB18double__min__value && _p$9 <= _M0FPB18double__max__value)) {
                          _p$5 = false;
                          break _L$3;
                        }
                        _tmp$7 = _p$8 + 1 | 0;
                        continue;
                      } else {
                        break;
                      }
                    }
                    _tmp$6 = true;
                    break _L$2;
                  }
                  _tmp$6 = _p$5;
                }
                if (_tmp$6) {
                  const _p$6 = f.tau;
                  let _tmp$7;
                  let _p$7;
                  _L$3: {
                    _L$4: {
                      const _p$8 = _p$6.len;
                      const _p$9 = _p$6.buf;
                      let _tmp$8 = 0;
                      while (true) {
                        const _p$10 = _tmp$8;
                        if (_p$10 < _p$8) {
                          const _p$11 = _p$9[_p$10];
                          if (!(_p$11 >= _M0FPB18double__min__value && _p$11 <= _M0FPB18double__max__value)) {
                            _p$7 = false;
                            break _L$4;
                          }
                          _tmp$8 = _p$10 + 1 | 0;
                          continue;
                        } else {
                          break;
                        }
                      }
                      _tmp$7 = true;
                      break _L$3;
                    }
                    _tmp$7 = _p$7;
                  }
                  _tmp$5 = _tmp$7;
                } else {
                  _tmp$5 = false;
                }
                _tmp$3 = _tmp$5;
              } else {
                _tmp$3 = false;
              }
              _tmp$2 = _tmp$3;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              if (i > 0) {
                const _bind = i - 1 | 0;
                if (_bind < 0 || _bind >= frames.len) {
                  $panic();
                }
                const prev = frames.buf[_bind].time;
                const elapsed = f.time - prev;
                const tol = _M0MPC16double6Double3max(dt * 1e-006, _M0MPC16double6Double3max(Math.abs(f.time), Math.abs(prev)) * 4e-016);
                if (elapsed > 0 && Math.abs(elapsed - dt) <= tol) {
                } else {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p$2 = "frame ";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
                  const _p$3 = ": timestamps must increase by dt";
                  _string_builder.val = `${_string_builder.val}${_p$3}`;
                  const _bind$2 = _string_builder.val;
                  const _bind$3 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), "audit/auditor.mbt:189:9-189:59@white-bear233/moonrbd");
                  if (_bind$3.$tag === 1) {
                    const _ok = _bind$3;
                    _ok._0;
                  } else {
                    return _bind$3;
                  }
                }
              }
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$2 = "frame ";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
              const _p$3 = ": time and state values must be finite";
              _string_builder.val = `${_string_builder.val}${_p$3}`;
              const _bind = _string_builder.val;
              const _bind$2 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "audit/auditor.mbt:181:7-181:63@white-bear233/moonrbd");
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                _ok._0;
              } else {
                return _bind$2;
              }
            }
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p = "frame ";
            _string_builder.val = `${_string_builder.val}${_p}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
            const _p$2 = ": state dimensions mismatch model";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            const _bind = _string_builder.val;
            const _bind$2 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "audit/auditor.mbt:175:7-175:58@white-bear233/moonrbd");
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
          _tmp = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const d = _M0MP315white_2dbear2337moonrbd5model5Model4data(m);
      const audits = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5audit10FrameAuditE([], 0);
      let prev_phys_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
      let prev_exp_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
      const phys_events_all = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact16ContactModeEventE([], 0);
      const exp_events_all = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact16ContactModeEventE([], 0);
      let max_pen = 0;
      let cum_pen = 0;
      let max_kin = 0;
      let max_dyn = 0;
      let sum_dyn = 0;
      let max_fric = 0;
      let max_tens = 0;
      let max_phantom = 0;
      let mode_checked = 0;
      let mode_matched = 0;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < n) {
          if (i < 0 || i >= frames.len) {
            $panic();
          }
          const f = frames.buf[i];
          const _bind = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, f.q, f.v, undefined);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
          const contacts = _M0FP315white_2dbear2337moonrbd7contact24detect__contacts_2einner(m, d, config.step_config.margin);
          let pen = 0;
          const _bind$2 = contacts.len;
          const _bind$3 = contacts.buf;
          let _tmp$3 = 0;
          while (true) {
            const _ = _tmp$3;
            if (_ < _bind$2) {
              const c = _bind$3[_];
              if (c.signed_distance < 0) {
                pen = _M0MPC16double6Double3max(pen, -c.signed_distance);
              }
              _tmp$3 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          const _bind$4 = _M0FP315white_2dbear2337moonrbd7contact31build__contact__problem_2einner(m, d, f.q, f.v, f.tau, dt, contacts, config.step_config.baumgarte, config.step_config.compliance, config.step_config.gravity);
          let prob;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            prob = _ok._0;
          } else {
            return _bind$4;
          }
          const _bind$5 = _M0FP315white_2dbear2337moonrbd7contact23solve__contacts_2einner(prob, config.step_config.solver);
          let sol;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            sol = _ok._0;
          } else {
            return _bind$5;
          }
          const phys_modes = _M0FP315white_2dbear2337moonrbd7contact22summarize__pair__modes(contacts, sol.modes);
          const events = _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modes(i, f.time, prev_phys_modes, phys_modes);
          const _bind$6 = events.len;
          const _bind$7 = events.buf;
          let _tmp$4 = 0;
          while (true) {
            const _ = _tmp$4;
            if (_ < _bind$6) {
              const ev = _bind$7[_];
              _M0MPC15array5Array4pushGRPB5ArrayGdEE(phys_events_all, ev);
              _tmp$4 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          let kin_err = 0;
          let dyn_res = 0;
          let fric_viol = 0;
          let tens_viol = 0;
          let phantom = 0;
          if ((i + 1 | 0) < n) {
            const _bind$8 = i + 1 | 0;
            if (_bind$8 < 0 || _bind$8 >= frames.len) {
              $panic();
            }
            const fnx = frames.buf[_bind$8];
            const _tmp$5 = f.q;
            const _p = fnx.v;
            const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p.len);
            const _p$3 = _p.len;
            const _p$4 = _p.buf;
            let _tmp$6 = 0;
            while (true) {
              const _p$5 = _tmp$6;
              if (_p$5 < _p$3) {
                const _p$6 = _p$4[_p$5];
                const _p$7 = _p$6 * dt;
                _p$2.buf[_p$5] = _p$7;
                _tmp$6 = _p$5 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _bind$9 = _M0MP315white_2dbear2337moonrbd5model5Model9integrate(m, _tmp$5, _p$2);
            let q_int;
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              q_int = _ok._0;
            } else {
              return _bind$9;
            }
            const _bind$10 = _M0MP315white_2dbear2337moonrbd5model5Model10difference(m, q_int, fnx.q);
            let _tmp$7;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              _tmp$7 = _ok._0;
            } else {
              return _bind$10;
            }
            kin_err = _M0FP315white_2dbear2337moonrbd5audit7vec__l2(_tmp$7);
            let v_phys;
            if (contacts.len === 0) {
              v_phys = _M0MPC15array5Array4copyGdE(prob.v_free_gen);
            } else {
              const jtl = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(_M0MP315white_2dbear2337moonrbd4math8DenseMat9transpose(prob.jc), sol.impulse_vec);
              const dv = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(prob.minv, jtl);
              const _p$5 = m.nv;
              if (_p$5 <= 0) {
                v_phys = new _M0TPB5ArrayGdE([], 0);
              } else {
                const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$5);
                let _tmp$8 = 0;
                while (true) {
                  const _p$7 = _tmp$8;
                  if (_p$7 < _p$5) {
                    const _p$8 = prob.v_free_gen;
                    if (_p$7 < 0 || _p$7 >= _p$8.len) {
                      $panic();
                    }
                    const _tmp$9 = _p$8.buf[_p$7];
                    if (_p$7 < 0 || _p$7 >= dv.len) {
                      $panic();
                    }
                    const _p$9 = _tmp$9 + dv.buf[_p$7];
                    _p$6.buf[_p$7] = _p$9;
                    _tmp$8 = _p$7 + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                v_phys = _p$6;
              }
            }
            const _bind$11 = _M0FP315white_2dbear2337moonrbd4algo4crba(m, d, f.q);
            let mass;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              mass = _ok._0;
            } else {
              return _bind$11;
            }
            const _p$5 = m.nv;
            let dv_err;
            if (_p$5 <= 0) {
              dv_err = new _M0TPB5ArrayGdE([], 0);
            } else {
              const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGdE(_p$5);
              let _tmp$8 = 0;
              while (true) {
                const _p$7 = _tmp$8;
                if (_p$7 < _p$5) {
                  const _p$8 = fnx.v;
                  if (_p$7 < 0 || _p$7 >= _p$8.len) {
                    $panic();
                  }
                  const _tmp$9 = _p$8.buf[_p$7];
                  if (_p$7 < 0 || _p$7 >= v_phys.len) {
                    $panic();
                  }
                  const _p$9 = _tmp$9 - v_phys.buf[_p$7];
                  _p$6.buf[_p$7] = _p$9;
                  _tmp$8 = _p$7 + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
              dv_err = _p$6;
            }
            const impulse_err = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(mass, dv_err);
            dyn_res = _M0FP315white_2dbear2337moonrbd5audit7vec__l2(impulse_err) / dt;
            sum_dyn = sum_dyn + dyn_res;
            if (contacts.len === 0) {
              phantom = dyn_res;
            } else {
              const rhs_c = _M0MP315white_2dbear2337moonrbd4math8DenseMat5apply(prob.jc, dv_err);
              const _bind$12 = _M0MP315white_2dbear2337moonrbd4math8DenseMat8cholesky(prob.delassus);
              let chol;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                chol = _ok._0;
              } else {
                return _bind$12;
              }
              const dlam = _M0MP315white_2dbear2337moonrbd4math8DenseMat13solve__factor(chol, rhs_c);
              const _bind$13 = contacts.len;
              let _tmp$8 = 0;
              while (true) {
                const ci = _tmp$8;
                if (ci < _bind$13) {
                  const base = Math.imul(3, ci) | 0;
                  const _bind$14 = sol.impulse_vec;
                  if (base < 0 || base >= _bind$14.len) {
                    $panic();
                  }
                  const _tmp$9 = _bind$14.buf[base];
                  if (base < 0 || base >= dlam.len) {
                    $panic();
                  }
                  const lt0 = _tmp$9 + dlam.buf[base];
                  const _bind$15 = sol.impulse_vec;
                  const _bind$16 = base + 1 | 0;
                  if (_bind$16 < 0 || _bind$16 >= _bind$15.len) {
                    $panic();
                  }
                  const _tmp$10 = _bind$15.buf[_bind$16];
                  const _bind$17 = base + 1 | 0;
                  if (_bind$17 < 0 || _bind$17 >= dlam.len) {
                    $panic();
                  }
                  const lt1 = _tmp$10 + dlam.buf[_bind$17];
                  const _bind$18 = sol.impulse_vec;
                  const _bind$19 = base + 2 | 0;
                  if (_bind$19 < 0 || _bind$19 >= _bind$18.len) {
                    $panic();
                  }
                  const _tmp$11 = _bind$18.buf[_bind$19];
                  const _bind$20 = base + 2 | 0;
                  if (_bind$20 < 0 || _bind$20 >= dlam.len) {
                    $panic();
                  }
                  const ln = _tmp$11 + dlam.buf[_bind$20];
                  if (ci < 0 || ci >= contacts.len) {
                    $panic();
                  }
                  const mu = contacts.buf[ci].mu;
                  if (ln < 0) {
                    tens_viol = _M0MPC16double6Double3max(tens_viol, -ln / dt);
                  }
                  const t_norm = Math.sqrt(lt0 * lt0 + lt1 * lt1);
                  const limit = mu * _M0MPC16double6Double3max(ln, 0);
                  if (t_norm > limit) {
                    fric_viol = _M0MPC16double6Double3max(fric_viol, (t_norm - limit) / dt);
                  }
                  _tmp$8 = ci + 1 | 0;
                  continue;
                } else {
                  break;
                }
              }
            }
          }
          let mode_matches;
          if (f.expected_modes.len > 0) {
            mode_checked = mode_checked + 1 | 0;
            const ok = _M0FP315white_2dbear2337moonrbd5audit18pair__modes__equal(phys_modes, f.expected_modes);
            if (ok) {
              mode_matched = mode_matched + 1 | 0;
            }
            const exp_ev = _M0FP315white_2dbear2337moonrbd7contact17diff__pair__modes(i, f.time, prev_exp_modes, f.expected_modes);
            const _bind$8 = exp_ev.len;
            const _bind$9 = exp_ev.buf;
            let _tmp$5 = 0;
            while (true) {
              const _ = _tmp$5;
              if (_ < _bind$8) {
                const ev = _bind$9[_];
                _M0MPC15array5Array4pushGRPB5ArrayGdEE(exp_events_all, ev);
                _tmp$5 = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            prev_exp_modes = f.expected_modes;
            mode_matches = ok;
          } else {
            mode_matches = true;
          }
          max_pen = _M0MPC16double6Double3max(max_pen, pen);
          cum_pen = cum_pen + pen * dt;
          max_kin = _M0MPC16double6Double3max(max_kin, kin_err);
          max_dyn = _M0MPC16double6Double3max(max_dyn, dyn_res);
          max_fric = _M0MPC16double6Double3max(max_fric, fric_viol);
          max_tens = _M0MPC16double6Double3max(max_tens, tens_viol);
          max_phantom = _M0MPC16double6Double3max(max_phantom, phantom);
          prev_phys_modes = phys_modes;
          let _tmp$5;
          const _p = pen;
          if (_p >= _M0FPB18double__min__value && _p <= _M0FPB18double__max__value) {
            let _tmp$6;
            const _p$2 = kin_err;
            if (_p$2 >= _M0FPB18double__min__value && _p$2 <= _M0FPB18double__max__value) {
              let _tmp$7;
              const _p$3 = dyn_res;
              if (_p$3 >= _M0FPB18double__min__value && _p$3 <= _M0FPB18double__max__value) {
                let _tmp$8;
                const _p$4 = fric_viol;
                if (_p$4 >= _M0FPB18double__min__value && _p$4 <= _M0FPB18double__max__value) {
                  let _tmp$9;
                  const _p$5 = tens_viol;
                  if (_p$5 >= _M0FPB18double__min__value && _p$5 <= _M0FPB18double__max__value) {
                    let _tmp$10;
                    const _p$6 = cum_pen;
                    if (_p$6 >= _M0FPB18double__min__value && _p$6 <= _M0FPB18double__max__value) {
                      const _p$7 = sum_dyn;
                      _tmp$10 = _p$7 >= _M0FPB18double__min__value && _p$7 <= _M0FPB18double__max__value;
                    } else {
                      _tmp$10 = false;
                    }
                    _tmp$9 = _tmp$10;
                  } else {
                    _tmp$9 = false;
                  }
                  _tmp$8 = _tmp$9;
                } else {
                  _tmp$8 = false;
                }
                _tmp$7 = _tmp$8;
              } else {
                _tmp$7 = false;
              }
              _tmp$6 = _tmp$7;
            } else {
              _tmp$6 = false;
            }
            _tmp$5 = _tmp$6;
          } else {
            _tmp$5 = false;
          }
          if (_tmp$5) {
            const physics_passed = pen <= config.penetration_tol && (kin_err <= config.kinematic_tol && (dyn_res <= config.dynamics_residual_tol && (fric_viol <= config.cone_violation_tol && tens_viol <= config.cone_violation_tol)));
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(audits, new _M0TP315white_2dbear2337moonrbd5audit10FrameAudit(i, f.time, contacts.len, pen, kin_err, dyn_res, fric_viol, tens_viol, phantom, physics_passed, mode_matches, phys_modes, events));
          } else {
            const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$2 = "frame ";
            _string_builder.val = `${_string_builder.val}${_p$2}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
            const _p$3 = ": non-finite physics residual";
            _string_builder.val = `${_string_builder.val}${_p$3}`;
            const _bind$8 = _string_builder.val;
            const _bind$9 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$8, 0, _bind$8.length), "audit/auditor.mbt:340:7-340:54@white-bear233/moonrbd");
            if (_bind$9.$tag === 1) {
              const _ok = _bind$9;
              _ok._0;
            } else {
              return _bind$9;
            }
          }
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      const mean_dyn = sum_dyn / ((n - 1 | 0) + 0);
      const mode_accuracy = mode_checked > 0 ? (mode_matched + 0) / (mode_checked + 0) : 1;
      const mode_edit_distance = mode_checked > 0 ? _M0FP315white_2dbear2337moonrbd5audit21levenshtein__distance(_M0FP315white_2dbear2337moonrbd5audit19mode__event__tokens(phys_events_all), _M0FP315white_2dbear2337moonrbd5audit19mode__event__tokens(exp_events_all)) : 0;
      const p_pen = _M0MPC16double6Double3min(max_pen / _M0MPC16double6Double3max(config.penetration_tol, 1e-006) * 25, 35);
      const p_dyn = _M0MPC16double6Double3min(mean_dyn / _M0MPC16double6Double3max(config.dynamics_residual_tol, 1e-006) * 20, 35);
      const p_cone = _M0MPC16double6Double3min(_M0MPC16double6Double3max(max_fric, max_tens) / _M0MPC16double6Double3max(config.cone_violation_tol, 1e-006) * 15, 20);
      const p_kin = _M0MPC16double6Double3min(max_kin / _M0MPC16double6Double3max(config.kinematic_tol, 1e-006) * 10, 15);
      const p_mode = (1 - mode_accuracy) * 25;
      const raw_score = 100 - p_pen - p_dyn - p_cone - p_kin - p_mode;
      const physics_score = raw_score < 0 ? 0 : raw_score;
      let passed;
      let _tmp$3;
      let _p;
      _L: {
        _L$2: {
          const _p$2 = audits.len;
          const _p$3 = audits.buf;
          let _tmp$4 = 0;
          while (true) {
            const _p$4 = _tmp$4;
            if (_p$4 < _p$2) {
              const _p$5 = _p$3[_p$4];
              if (!_p$5.physics_passed) {
                _p = false;
                break _L$2;
              }
              _tmp$4 = _p$4 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$3 = true;
          break _L;
        }
        _tmp$3 = _p;
      }
      if (_tmp$3) {
        passed = mode_checked === 0 || mode_accuracy >= 0.9;
      } else {
        passed = false;
      }
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5audit11AuditReportRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd5audit11AuditReport(n, dt, audits, max_pen, cum_pen, max_kin, max_dyn, mean_dyn, max_fric, max_tens, max_phantom, mode_checked, mode_accuracy, mode_edit_distance, phys_events_all.len, physics_score, passed));
    } else {
      return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd5audit22audit__rollout_2einnerN6recordS6062, "audit/auditor.mbt:170:23-170:65@white-bear233/moonrbd");
    }
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd5audit22audit__rollout_2einnerN6recordS6063, "audit/auditor.mbt:168:41-168:71@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd5audit11AuditReport8to__json(self) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{";
  sb.val = `${sb.val}${_p}`;
  const _p$2 = `\"frame_count\":${_M0MPC13int3Int18to__string_2einner(self.frame_count, 10)},`;
  sb.val = `${sb.val}${_p$2}`;
  const _p$3 = `\"dt\":${String(self.dt)},`;
  sb.val = `${sb.val}${_p$3}`;
  const _p$4 = `\"max_penetration\":${String(self.max_penetration)},`;
  sb.val = `${sb.val}${_p$4}`;
  const _p$5 = `\"cumulative_penetration\":${String(self.cumulative_penetration)},`;
  sb.val = `${sb.val}${_p$5}`;
  const _p$6 = `\"max_kinematic_error\":${String(self.max_kinematic_error)},`;
  sb.val = `${sb.val}${_p$6}`;
  const _p$7 = `\"max_dynamics_residual\":${String(self.max_dynamics_residual)},`;
  sb.val = `${sb.val}${_p$7}`;
  const _p$8 = `\"mean_dynamics_residual\":${String(self.mean_dynamics_residual)},`;
  sb.val = `${sb.val}${_p$8}`;
  const _p$9 = `\"max_friction_violation\":${String(self.max_friction_violation)},`;
  sb.val = `${sb.val}${_p$9}`;
  const _p$10 = `\"max_tensile_violation\":${String(self.max_tensile_violation)},`;
  sb.val = `${sb.val}${_p$10}`;
  const _p$11 = `\"max_phantom_force\":${String(self.max_phantom_force)},`;
  sb.val = `${sb.val}${_p$11}`;
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p$12 = "\"mode_checked_frames\":";
  _string_builder.val = `${_string_builder.val}${_p$12}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, self.mode_checked_frames);
  const _p$13 = ",";
  _string_builder.val = `${_string_builder.val}${_p$13}`;
  const _p$14 = _string_builder.val;
  sb.val = `${sb.val}${_p$14}`;
  const _p$15 = `\"mode_accuracy\":${String(self.mode_accuracy)},`;
  sb.val = `${sb.val}${_p$15}`;
  const _p$16 = `\"mode_edit_distance\":${_M0MPC13int3Int18to__string_2einner(self.mode_edit_distance, 10)},`;
  sb.val = `${sb.val}${_p$16}`;
  const _p$17 = `\"event_count\":${_M0MPC13int3Int18to__string_2einner(self.event_count, 10)},`;
  sb.val = `${sb.val}${_p$17}`;
  const _p$18 = `\"physics_score\":${String(self.physics_score)},`;
  sb.val = `${sb.val}${_p$18}`;
  const _p$19 = `\"passed\":${self.passed ? "true" : "false"},`;
  sb.val = `${sb.val}${_p$19}`;
  const _p$20 = "\"frames\":[";
  sb.val = `${sb.val}${_p$20}`;
  const _bind = self.frames.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      const _bind$2 = self.frames;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const fr = _bind$2.buf[i];
      const _p$21 = "{";
      sb.val = `${sb.val}${_p$21}`;
      const _p$22 = `\"step\":${_M0MPC13int3Int18to__string_2einner(fr.step, 10)},`;
      sb.val = `${sb.val}${_p$22}`;
      const _p$23 = `\"time\":${String(fr.time)},`;
      sb.val = `${sb.val}${_p$23}`;
      const _p$24 = `\"contacts\":${_M0MPC13int3Int18to__string_2einner(fr.contact_count, 10)},`;
      sb.val = `${sb.val}${_p$24}`;
      const _p$25 = `\"penetration\":${String(fr.penetration_depth)},`;
      sb.val = `${sb.val}${_p$25}`;
      const _p$26 = `\"kinematic_error\":${String(fr.kinematic_error)},`;
      sb.val = `${sb.val}${_p$26}`;
      const _p$27 = `\"dynamics_residual\":${String(fr.dynamics_residual)},`;
      sb.val = `${sb.val}${_p$27}`;
      const _p$28 = `\"friction_violation\":${String(fr.friction_violation)},`;
      sb.val = `${sb.val}${_p$28}`;
      const _p$29 = `\"tensile_violation\":${String(fr.tensile_violation)},`;
      sb.val = `${sb.val}${_p$29}`;
      const _p$30 = `\"phantom_force\":${String(fr.phantom_force)},`;
      sb.val = `${sb.val}${_p$30}`;
      const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$31 = "\"physics_passed\":";
      _string_builder$2.val = `${_string_builder$2.val}${_p$31}`;
      _M0MPB13StringBuilder13write__objectGbE(_string_builder$2, fr.physics_passed);
      const _p$32 = ",";
      _string_builder$2.val = `${_string_builder$2.val}${_p$32}`;
      const _p$33 = _string_builder$2.val;
      sb.val = `${sb.val}${_p$33}`;
      const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p$34 = "\"mode_matches\":";
      _string_builder$3.val = `${_string_builder$3.val}${_p$34}`;
      _M0MPB13StringBuilder13write__objectGbE(_string_builder$3, fr.mode_matches);
      const _p$35 = _string_builder$3.val;
      sb.val = `${sb.val}${_p$35}`;
      const _p$36 = "}";
      sb.val = `${sb.val}${_p$36}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _p$21 = "]}";
  sb.val = `${sb.val}${_p$21}`;
  return sb.val;
}
function _M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, s) {
  const v = _M0MPC16string6String9to__array(s);
  const _bind = v.len;
  let _tmp = 0;
  while (true) {
    const k = _tmp;
    if (k < _bind) {
      let _tmp$2;
      if ((r.i + k | 0) >= r.chars.len) {
        _tmp$2 = true;
      } else {
        const _bind$2 = r.chars;
        const _bind$3 = r.i + k | 0;
        if (_bind$3 < 0 || _bind$3 >= _bind$2.len) {
          $panic();
        }
        const _tmp$3 = _bind$2.buf[_bind$3];
        if (k < 0 || k >= v.len) {
          $panic();
        }
        _tmp$2 = _tmp$3 !== v.buf[k];
      }
      if (_tmp$2) {
        return false;
      }
      _tmp = k + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r) {
  if (r.i < r.chars.len) {
    const _bind = r.chars;
    const _bind$2 = r.i;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    const c = _bind.buf[_bind$2];
    r.i = r.i + 1 | 0;
    if (c === 10) {
      r.line = r.line + 1 | 0;
    }
    return new _M0DTPC16result6ResultGcRPC15error5ErrorE2Ok(c);
  } else {
    const _bind = `unexpected XML end at line ${_M0MPC13int3Int18to__string_2einner(r.line, 10)}`;
    return _M0FPB4failGcE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:32:5-32:61@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser5space(c) {
  return c === 32 || (c === 10 || (c === 9 || c === 13));
}
function _M0MP315white_2dbear2337moonrbd6parser6Reader6spaces(r) {
  while (true) {
    let _tmp;
    if (r.i < r.chars.len) {
      const _bind = r.chars;
      const _bind$2 = r.i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      _tmp = _M0FP315white_2dbear2337moonrbd6parser5space(_bind.buf[_bind$2]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0MP315white_2dbear2337moonrbd6parser6Reader5token(r) {
  const s = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  while (true) {
    if (r.i < r.chars.len) {
      const _bind = r.chars;
      const _bind$2 = r.i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      const c = _bind.buf[_bind$2];
      if (!(c >= 97 && c <= 122 ? true : c >= 65 && c <= 90 ? true : c >= 48 && c <= 57 ? true : c === 95 || (c === 45 || (c === 58 || c === 46)))) {
        break;
      }
      const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
      let _tmp;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _tmp = _ok._0;
      } else {
        return _bind$3;
      }
      _M0IPB13StringBuilderPB6Logger11write__char(s, _tmp);
      continue;
    } else {
      break;
    }
  }
  const name = s.val;
  const _p = "";
  if (!(name === _p)) {
    return new _M0DTPC16result6ResultGsRPC15error5ErrorE2Ok(name);
  } else {
    const _bind = `expected XML name at line ${_M0MPC13int3Int18to__string_2einner(r.line, 10)}`;
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:72:5-72:60@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd6parser6Reader8skip__to(r, end) {
  while (true) {
    if (!_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, end)) {
      const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
      continue;
    } else {
      break;
    }
  }
  const _bind = _M0MPC16string6String9to__array(end).len;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0MP315white_2dbear2337moonrbd6parser6Reader13skip__doctype(r) {
  let bracket_depth = 0;
  while (true) {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
    let c;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      c = _ok._0;
    } else {
      return _bind;
    }
    if (c === 91) {
      bracket_depth = bracket_depth + 1 | 0;
    } else {
      if (c === 93 && bracket_depth > 0) {
        bracket_depth = bracket_depth - 1 | 0;
      } else {
        if (c === 62 && bracket_depth === 0) {
          break;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0FP315white_2dbear2337moonrbd6parser13unescape__xml(raw, line) {
  const chars = _M0MPC16string6String9to__array(raw);
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  let i = 0;
  while (true) {
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind] !== 38) {
        const _bind$2 = i;
        if (_bind$2 < 0 || _bind$2 >= chars.len) {
          $panic();
        }
        _M0IPB13StringBuilderPB6Logger11write__char(out, chars.buf[_bind$2]);
        i = i + 1 | 0;
        continue;
      }
      let j = i + 1 | 0;
      while (true) {
        let _tmp;
        if (j < chars.len) {
          const _bind$2 = j;
          if (_bind$2 < 0 || _bind$2 >= chars.len) {
            $panic();
          }
          _tmp = chars.buf[_bind$2] !== 59;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          j = j + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (j < chars.len) {
        const ent = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _bind$2 = i + 1 | 0;
        const _bind$3 = j;
        let _tmp = _bind$2;
        while (true) {
          const k = _tmp;
          if (k < _bind$3) {
            if (k < 0 || k >= chars.len) {
              $panic();
            }
            _M0IPB13StringBuilderPB6Logger11write__char(ent, chars.buf[k]);
            _tmp = k + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const name = ent.val;
        switch (name) {
          case "lt": {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 60);
            break;
          }
          case "gt": {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 62);
            break;
          }
          case "amp": {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 38);
            break;
          }
          case "quot": {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 34);
            break;
          }
          case "apos": {
            _M0IPB13StringBuilderPB6Logger11write__char(out, 39);
            break;
          }
          default: {
            const ec = _M0MPC16string6String9to__array(name);
            let _tmp$2;
            if (ec.len >= 2) {
              if (0 >= ec.len) {
                $panic();
              }
              _tmp$2 = ec.buf[0] === 35;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              let code = 0;
              let _tmp$3;
              if (ec.len >= 3) {
                let _tmp$4;
                if (1 >= ec.len) {
                  $panic();
                }
                if (ec.buf[1] === 120) {
                  _tmp$4 = true;
                } else {
                  if (1 >= ec.len) {
                    $panic();
                  }
                  _tmp$4 = ec.buf[1] === 88;
                }
                _tmp$3 = _tmp$4;
              } else {
                _tmp$3 = false;
              }
              if (_tmp$3) {
                const _bind$4 = ec.len;
                let _tmp$4 = 2;
                while (true) {
                  const k = _tmp$4;
                  if (k < _bind$4) {
                    if (k < 0 || k >= ec.len) {
                      $panic();
                    }
                    const ch = ec.buf[k];
                    let d;
                    if (ch >= 48 && ch <= 57) {
                      d = ch - 48 | 0;
                    } else {
                      if (ch >= 97 && ch <= 102) {
                        d = (10 + ch | 0) - 97 | 0;
                      } else {
                        if (ch >= 65 && ch <= 70) {
                          d = (10 + ch | 0) - 65 | 0;
                        } else {
                          const _bind$5 = `invalid hex XML entity &${name}; at line ${_M0MPC13int3Int18to__string_2einner(line, 10)}`;
                          const _bind$6 = _M0FPB4failGiE(new _M0TPC16string10StringView(_bind$5, 0, _bind$5.length), "parser/xml_lite.mbt:146:17-151:18@white-bear233/moonrbd");
                          if (_bind$6.$tag === 1) {
                            const _ok = _bind$6;
                            d = _ok._0;
                          } else {
                            return _bind$6;
                          }
                        }
                      }
                    }
                    code = (Math.imul(code, 16) | 0) + d | 0;
                    _tmp$4 = k + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
              } else {
                const _bind$4 = ec.len;
                let _tmp$4 = 1;
                while (true) {
                  const k = _tmp$4;
                  if (k < _bind$4) {
                    if (k < 0 || k >= ec.len) {
                      $panic();
                    }
                    const ch = ec.buf[k];
                    if (ch >= 48 && ch <= 57) {
                      code = (Math.imul(code, 10) | 0) + (ch - 48 | 0) | 0;
                    } else {
                      const _bind$5 = `invalid numeric XML entity &${name}; at line ${_M0MPC13int3Int18to__string_2einner(line, 10)}`;
                      const _bind$6 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$5, 0, _bind$5.length), "parser/xml_lite.mbt:159:17-164:18@white-bear233/moonrbd");
                      if (_bind$6.$tag === 1) {
                        const _ok = _bind$6;
                        _ok._0;
                      } else {
                        return _bind$6;
                      }
                    }
                    _tmp$4 = k + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
              }
              const _bind$4 = _M0MPC13int3Int8to__char(code);
              if (_bind$4 === -1) {
                const _bind$5 = `invalid XML char code &${name}; at line ${_M0MPC13int3Int18to__string_2einner(line, 10)}`;
                const _bind$6 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$5, 0, _bind$5.length), "parser/xml_lite.mbt:172:15-177:16@white-bear233/moonrbd");
                if (_bind$6.$tag === 1) {
                  const _ok = _bind$6;
                  _ok._0;
                } else {
                  return _bind$6;
                }
              } else {
                const _Some = _bind$4;
                const _ch = _Some;
                _M0IPB13StringBuilderPB6Logger11write__char(out, _ch);
              }
            } else {
              const _bind$4 = `unknown XML entity &${name}; at line ${_M0MPC13int3Int18to__string_2einner(line, 10)}`;
              const _bind$5 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length), "parser/xml_lite.mbt:180:11-180:80@white-bear233/moonrbd");
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                _ok._0;
              } else {
                return _bind$5;
              }
            }
          }
        }
        i = j + 1 | 0;
      } else {
        const _bind$2 = `unterminated XML entity at line ${_M0MPC13int3Int18to__string_2einner(line, 10)}`;
        const _bind$3 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), "parser/xml_lite.mbt:118:7-118:66@white-bear233/moonrbd");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
      }
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC15error5ErrorE2Ok(out.val);
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, field, msg) {
  const _bind = `line ${_M0MPC13int3Int18to__string_2einner(n.line, 10)} ${n.path}@${field}: ${msg}`;
  return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:326:3-326:79@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3badGiE(n, field, msg) {
  const _bind = `line ${_M0MPC13int3Int18to__string_2einner(n.line, 10)} ${n.path}@${field}: ${msg}`;
  return _M0FPB4failGiE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:326:3-326:79@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3badGdE(n, field, msg) {
  const _bind = `line ${_M0MPC13int3Int18to__string_2einner(n.line, 10)} ${n.path}@${field}: ${msg}`;
  return _M0FPB4failGdE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:326:3-326:79@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, field, msg) {
  const _bind = `line ${_M0MPC13int3Int18to__string_2einner(n.line, 10)} ${n.path}@${field}: ${msg}`;
  return _M0FPB4failGuE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:326:3-326:79@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3badGbE(n, field, msg) {
  const _bind = `line ${_M0MPC13int3Int18to__string_2einner(n.line, 10)} ${n.path}@${field}: ${msg}`;
  return _M0FPB4failGbE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:326:3-326:79@white-bear233/moonrbd");
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3badGORP315white_2dbear2337moonrbd4math7InertiaE(n, field, msg) {
  const _bind = `line ${_M0MPC13int3Int18to__string_2einner(n.line, 10)} ${n.path}@${field}: ${msg}`;
  return _M0FPB4failGOUddEE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "parser/xml_lite.mbt:326:3-326:79@white-bear233/moonrbd");
}
function _M0FP315white_2dbear2337moonrbd6parser10parse__xml(source) {
  const r = new _M0TP315white_2dbear2337moonrbd6parser6Reader(_M0MPC16string6String9to__array(source), 0, 1);
  let _tmp;
  const _p = r.chars;
  if (!(_p.len === 0)) {
    const _bind = r.chars;
    if (0 >= _bind.len) {
      $panic();
    }
    _tmp = _bind.buf[0] === 65279;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    r.i = 1;
  }
  const stack = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeE([], 0);
  let root = undefined;
  while (true) {
    if (r.i < r.chars.len) {
      if (stack.len === 0) {
        const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader6spaces(r);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        if (r.i === r.chars.len) {
          break;
        }
      }
      if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "<!--")) {
        const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader8skip__to(r, "-->");
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        continue;
      }
      if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "<?")) {
        const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader8skip__to(r, "?>");
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        continue;
      }
      if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "<![CDATA[")) {
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < 9) {
            const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _ok._0;
            } else {
              return _bind;
            }
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        while (true) {
          if (!_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "]]>")) {
            const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
            let _tmp$3;
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _tmp$3 = _ok._0;
            } else {
              return _bind;
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$3);
            continue;
          } else {
            break;
          }
        }
        let _tmp$3 = 0;
        while (true) {
          const _ = _tmp$3;
          if (_ < 3) {
            const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _ok._0;
            } else {
              return _bind;
            }
            _tmp$3 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _bind = _M0MPC15array5Array4lastGRP315white_2dbear2337moonrbd6parser4NodeE(stack);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _cur = _Some;
          _cur.text = `${_cur.text}${buf.val}`;
        }
        continue;
      }
      if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "<!DOCTYPE") || _M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "<!doctype")) {
        const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader13skip__doctype(r);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        continue;
      }
      if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "</")) {
        const _bind = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
        if (_bind.$tag === 1) {
          const _ok = _bind;
          _ok._0;
        } else {
          return _bind;
        }
        const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          _ok._0;
        } else {
          return _bind$2;
        }
        const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser6Reader5token(r);
        let tag;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          tag = _ok._0;
        } else {
          return _bind$3;
        }
        const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser6Reader6spaces(r);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
        _L: {
          const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
          let _tmp$2;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _tmp$2 = _ok._0;
          } else {
            return _bind$5;
          }
          if (_tmp$2 === 62) {
            const _bind$6 = _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (_bind$6 === undefined) {
              break _L;
            } else {
              const _Some = _bind$6;
              const _n = _Some;
              if (_n.name === tag) {
                continue;
              } else {
                break _L;
              }
            }
          } else {
            break _L;
          }
        }
        const _bind$5 = `mismatched closing tag ${tag} at line ${_M0MPC13int3Int18to__string_2einner(r.line, 10)}`;
        const _bind$6 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$5, 0, _bind$5.length), "parser/xml_lite.mbt:238:9-238:81@white-bear233/moonrbd");
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
      const _bind = r.chars;
      const _bind$2 = r.i;
      if (_bind$2 < 0 || _bind$2 >= _bind.len) {
        $panic();
      }
      if (_bind.buf[_bind$2] !== 60) {
        const _bind$3 = _M0MPC15array5Array4lastGRP315white_2dbear2337moonrbd6parser4NodeE(stack);
        if (_bind$3 === undefined) {
          const _bind$4 = `unexpected text outside root at line ${_M0MPC13int3Int18to__string_2einner(r.line, 10)}`;
          const _bind$5 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length), "parser/xml_lite.mbt:244:9-244:75@white-bear233/moonrbd");
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        } else {
          const _Some = _bind$3;
          const _cur = _Some;
          const line = r.line;
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(8);
          while (true) {
            let _tmp$2;
            if (r.i < r.chars.len) {
              const _bind$4 = r.chars;
              const _bind$5 = r.i;
              if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
                $panic();
              }
              _tmp$2 = _bind$4.buf[_bind$5] !== 60;
            } else {
              _tmp$2 = false;
            }
            if (_tmp$2) {
              const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
              let _tmp$3;
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _tmp$3 = _ok._0;
              } else {
                return _bind$4;
              }
              _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$3);
              continue;
            } else {
              break;
            }
          }
          const raw_text = buf.val;
          let has_non_space = false;
          const _bind$4 = _M0MPC16string6String9to__array(raw_text);
          const _bind$5 = _bind$4.len;
          const _bind$6 = _bind$4.buf;
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < _bind$5) {
              const ch = _bind$6[_];
              if (!_M0FP315white_2dbear2337moonrbd6parser5space(ch)) {
                has_non_space = true;
                break;
              }
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          if (has_non_space) {
            const _tmp$3 = _cur.text;
            const _bind$7 = _M0FP315white_2dbear2337moonrbd6parser13unescape__xml(raw_text, line);
            let _tmp$4;
            if (_bind$7.$tag === 1) {
              const _ok = _bind$7;
              _tmp$4 = _ok._0;
            } else {
              return _bind$7;
            }
            _cur.text = `${_tmp$3}${_tmp$4}`;
          }
          continue;
        }
      }
      const line = r.line;
      const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
      const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser6Reader5token(r);
      let name;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        name = _ok._0;
      } else {
        return _bind$4;
      }
      const parent = _M0MPC15array5Array4lastGRP315white_2dbear2337moonrbd6parser4NodeE(stack);
      let _tmp$2;
      if (parent === undefined) {
        _tmp$2 = "";
      } else {
        const _Some = parent;
        const _p$2 = _Some;
        _tmp$2 = _p$2.path;
      }
      const path = `${_tmp$2}/${name}`;
      const _bind$5 = [];
      const n = new _M0TP315white_2dbear2337moonrbd6parser4Node(name, line, path, _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined), new _M0TPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeE([], 0), "");
      while (true) {
        const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser6Reader6spaces(r);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "/>") || _M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, ">")) {
          break;
        }
        const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser6Reader5token(r);
        let key;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          key = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser6Reader6spaces(r);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
        const _bind$9 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
        let _tmp$3;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$3 = _ok._0;
        } else {
          return _bind$9;
        }
        if (_tmp$3 === 61) {
          const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser6Reader6spaces(r);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
          const _bind$11 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
          let quote;
          if (_bind$11.$tag === 1) {
            const _ok = _bind$11;
            quote = _ok._0;
          } else {
            return _bind$11;
          }
          if (quote === 34 || quote === 39) {
            const attr_line = r.line;
            const value = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            while (true) {
              const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
              let c;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                c = _ok._0;
              } else {
                return _bind$12;
              }
              if (c === quote) {
                break;
              }
              _M0IPB13StringBuilderPB6Logger11write__char(value, c);
              continue;
            }
            if (!_M0MPB3Map8containsGssE(n.attrs, key)) {
              const _tmp$4 = n.attrs;
              const _bind$12 = _M0FP315white_2dbear2337moonrbd6parser13unescape__xml(value.val, attr_line);
              let _tmp$5;
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$5 = _ok._0;
              } else {
                return _bind$12;
              }
              _M0MPB3Map3setGssE(_tmp$4, key, _tmp$5);
            } else {
              const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, key, "duplicate attribute");
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _ok._0;
              } else {
                return _bind$12;
              }
            }
          } else {
            const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, key, "expected quoted value");
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              _ok._0;
            } else {
              return _bind$12;
            }
          }
        } else {
          const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, key, "expected =");
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            _ok._0;
          } else {
            return _bind$10;
          }
        }
        continue;
      }
      if (parent === undefined) {
        const _bind$6 = root;
        if (_bind$6 === undefined) {
          root = n;
        } else {
          const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, "", "multiple roots");
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
        }
      } else {
        const _Some = parent;
        const _p$2 = _Some;
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(_p$2.children, n);
      }
      if (_M0MP315white_2dbear2337moonrbd6parser6Reader6starts(r, "/>")) {
        const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _ok._0;
        } else {
          return _bind$7;
        }
      } else {
        const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser6Reader4take(r);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(stack, n);
      }
      continue;
    } else {
      break;
    }
  }
  if (stack.len === 0) {
    const _bind = root;
    if (_bind === undefined) {
      return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd6parser10parse__xmlN6recordS6349, "parser/xml_lite.mbt:320:13-320:30@white-bear233/moonrbd");
    } else {
      const _Some = _bind;
      const _n = _Some;
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE2Ok(_n);
    }
  } else {
    const _bind = stack.len - 1 | 0;
    if (_bind < 0 || _bind >= stack.len) {
      $panic();
    }
    const _bind$2 = `unclosed element ${stack.buf[_bind].path}`;
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPC16string10StringView(_bind$2, 0, _bind$2.length), "parser/xml_lite.mbt:316:5-316:63@white-bear233/moonrbd");
  }
}
function _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, k) {
  const _bind = _M0MPB3Map3getGssE(n.attrs, k);
  if (_bind === undefined) {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, k, "missing field");
  } else {
    const _Some = _bind;
    const _s = _Some;
    return new _M0DTPC16result6ResultGsRPC15error5ErrorE2Ok(_s);
  }
}
function _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, k) {
  return _M0MPB4Iter11find__firstGRP315white_2dbear2337moonrbd6parser4NodeE(_M0MPC15array5Array4iterGRP315white_2dbear2337moonrbd6parser4NodeE(n.children), (c) => c.name === k);
}
function _M0MP315white_2dbear2337moonrbd6parser4Node4need(n, k) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, k);
  if (_bind === undefined) {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, k, "missing element");
  } else {
    const _Some = _bind;
    const _c = _Some;
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE2Ok(_c);
  }
}
function _M0FP315white_2dbear2337moonrbd6parser19parse__double__list(n, k, raw) {
  const values = new _M0TPB5ArrayGdE([], 0);
  const s = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__array(`${raw} `);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const c = _bind$3[_];
      if (_M0FP315white_2dbear2337moonrbd6parser5space(c)) {
        const _p = s.val;
        const _p$2 = "";
        if (!(_p === _p$2)) {
          let x;
          let _try_err;
          _L: {
            _L$2: {
              const _bind$4 = s.val;
              const _bind$5 = _M0FPC28internal7strconv13parse__double(new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length));
              if (_bind$5.$tag === 1) {
                const _ok = _bind$5;
                x = _ok._0;
              } else {
                const _err = _bind$5;
                _try_err = _err._0;
                break _L$2;
              }
              break _L;
            }
            const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGdE(n, k, "expected number");
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              x = _ok._0;
            } else {
              return _bind$4;
            }
          }
          if (x >= _M0FPB18double__min__value && x <= _M0FPB18double__max__value) {
            _M0MPC15array5Array4pushGdE(values, x);
            s.val = "";
          } else {
            const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, k, "expected finite number");
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
          }
        }
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(s, c);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(values);
}
function _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(n, k, count) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, k);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FP315white_2dbear2337moonrbd6parser19parse__double__list(n, k, _tmp);
  let values;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    values = _ok._0;
  } else {
    return _bind$2;
  }
  return values.len === count ? new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(values) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, k, "incorrect number of components");
}
function _M0MP315white_2dbear2337moonrbd6parser4Node12any__numbers(n, k) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, k);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return _M0FP315white_2dbear2337moonrbd6parser19parse__double__list(n, k, _tmp);
}
function _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(n, k) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(n, k, 1);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  if (0 >= _bind$2.len) {
    $panic();
  }
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_bind$2.buf[0]);
}
function _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(n, k, fallback) {
  return _M0MPB3Map8containsGssE(n.attrs, k) ? _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(n, k) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fallback);
}
function _M0FP315white_2dbear2337moonrbd6parser18parse__int__string(n, k, raw) {
  const chars = _M0MPC16string6String9to__array(raw);
  let i = 0;
  while (true) {
    let _tmp;
    if (i < chars.len) {
      const _bind = i;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP315white_2dbear2337moonrbd6parser5space(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      i = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let end = chars.len;
  while (true) {
    let _tmp;
    if (end > i) {
      const _bind = end - 1 | 0;
      if (_bind < 0 || _bind >= chars.len) {
        $panic();
      }
      _tmp = _M0FP315white_2dbear2337moonrbd6parser5space(chars.buf[_bind]);
    } else {
      _tmp = false;
    }
    if (_tmp) {
      end = end - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (i < end) {
    let sign = 1;
    const _bind = i;
    if (_bind < 0 || _bind >= chars.len) {
      $panic();
    }
    if (chars.buf[_bind] === 45) {
      sign = -1;
      i = i + 1 | 0;
    } else {
      const _bind$2 = i;
      if (_bind$2 < 0 || _bind$2 >= chars.len) {
        $panic();
      }
      if (chars.buf[_bind$2] === 43) {
        i = i + 1 | 0;
      }
    }
    if (i < end) {
      let acc = 0;
      const _bind$2 = i;
      const _bind$3 = end;
      let _tmp = _bind$2;
      while (true) {
        const idx = _tmp;
        if (idx < _bind$3) {
          if (idx < 0 || idx >= chars.len) {
            $panic();
          }
          const c = chars.buf[idx];
          if (c >= 48 && c <= 57) {
            acc = (Math.imul(acc, 10) | 0) + (c - 48 | 0) | 0;
          } else {
            const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, k, "expected integer");
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
          }
          _tmp = idx + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(Math.imul(sign, acc) | 0);
    } else {
      return _M0MP315white_2dbear2337moonrbd6parser4Node3badGiE(n, k, "expected integer");
    }
  } else {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGiE(n, k, "expected integer");
  }
}
function _M0MP315white_2dbear2337moonrbd6parser4Node13optional__int(n, k, fallback) {
  const _bind = _M0MPB3Map3getGssE(n.attrs, k);
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGiRPC15error5ErrorE2Ok(fallback);
  } else {
    const _Some = _bind;
    const _s = _Some;
    return _M0FP315white_2dbear2337moonrbd6parser18parse__int__string(n, k, _s);
  }
}
function _M0MP315white_2dbear2337moonrbd6parser4Node3vec(n, k) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(n, k, 3);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd5model7triplet(_tmp, 0));
}
function _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(n, k, fallback) {
  return _M0MPB3Map8containsGssE(n.attrs, k) ? _M0MP315white_2dbear2337moonrbd6parser4Node3vec(n, k) : new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math4Vec3RPC15error5ErrorE2Ok(fallback);
}
function _M0FP315white_2dbear2337moonrbd6parser6origin(n) {
  if (n === undefined) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math8identity());
  } else {
    const _Some = n;
    const _o = _Some;
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(_o, "rpy", _M0FP315white_2dbear2337moonrbd4math4zero());
    let r;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      r = _ok._0;
    } else {
      return _bind;
    }
    const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(_o, "xyz", _M0FP315white_2dbear2337moonrbd4math4zero());
    let _tmp;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      _tmp = _ok._0;
    } else {
      return _bind$2;
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp, _M0MP315white_2dbear2337moonrbd4math4Quat7compose(_M0MP315white_2dbear2337moonrbd4math4Quat7compose(_M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0FP315white_2dbear2337moonrbd4math3vec(0, 0, r.z)), _M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0FP315white_2dbear2337moonrbd4math3vec(0, r.y, 0))), _M0FP315white_2dbear2337moonrbd4math8so3__exp(_M0FP315white_2dbear2337moonrbd4math3vec(r.x, 0, 0)))));
  }
}
function _M0FP315white_2dbear2337moonrbd6parser15rotated__tensor(r, a) {
  const rot = _M0MP315white_2dbear2337moonrbd4math4Mat310from__quat(r);
  return _M0MP315white_2dbear2337moonrbd4math4Mat33mul(_M0MP315white_2dbear2337moonrbd4math4Mat33mul(rot, a), _M0MP315white_2dbear2337moonrbd4math4Mat39transpose(rot));
}
function _M0FP315white_2dbear2337moonrbd6parser7checked(n, m, p, t) {
  let _try_err;
  _L: {
    const _bind = _M0FP315white_2dbear2337moonrbd4math7inertia(m, p, t);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(_tmp);
  }
  return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "inertia", "expected positive mass, positive definite inertia and valid principal moments");
}
function _M0FP315white_2dbear2337moonrbd6parser13urdf__inertia(link) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(link, "inertial");
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd4math8massless());
  } else {
    const _Some = _bind;
    const _i = _Some;
    const _bind$2 = _M0FP315white_2dbear2337moonrbd6parser6origin(_M0MP315white_2dbear2337moonrbd6parser4Node5child(_i, "origin"));
    let x;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      x = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(_i, "inertia");
    let t;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      t = _ok._0;
    } else {
      return _bind$3;
    }
    const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(t, "ixy");
    let xy;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      xy = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(t, "ixz");
    let xz;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      xz = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(t, "iyz");
    let yz;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      yz = _ok._0;
    } else {
      return _bind$6;
    }
    const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(t, "ixx");
    let _tmp;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp = _ok._0;
    } else {
      return _bind$7;
    }
    const _tmp$2 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, xy, xz);
    const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(t, "iyy");
    let _tmp$3;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      _tmp$3 = _ok._0;
    } else {
      return _bind$8;
    }
    const _tmp$4 = _M0FP315white_2dbear2337moonrbd4math3vec(xy, _tmp$3, yz);
    const _bind$9 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(t, "izz");
    let _tmp$5;
    if (_bind$9.$tag === 1) {
      const _ok = _bind$9;
      _tmp$5 = _ok._0;
    } else {
      return _bind$9;
    }
    const a = new _M0TP315white_2dbear2337moonrbd4math4Mat3(_tmp$2, _tmp$4, _M0FP315white_2dbear2337moonrbd4math3vec(xz, yz, _tmp$5));
    const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(_i, "mass");
    let _tmp$6;
    if (_bind$10.$tag === 1) {
      const _ok = _bind$10;
      _tmp$6 = _ok._0;
    } else {
      return _bind$10;
    }
    const _bind$11 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_tmp$6, "value");
    let _tmp$7;
    if (_bind$11.$tag === 1) {
      const _ok = _bind$11;
      _tmp$7 = _ok._0;
    } else {
      return _bind$11;
    }
    return _M0FP315white_2dbear2337moonrbd6parser7checked(t, _tmp$7, x.p, _M0FP315white_2dbear2337moonrbd6parser15rotated__tensor(x.r, a));
  }
}
function _M0FP315white_2dbear2337moonrbd6parser18parse__urdf__limit(joint_node) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(joint_node, "limit");
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model10JointLimitRPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded());
  } else {
    const _Some = _bind;
    const _lim = _Some;
    let lower;
    if (_M0MPB3Map8containsGssE(_lim.attrs, "lower")) {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_lim, "lower");
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      lower = new _M0DTPC16option6OptionGdE4Some(_tmp);
    } else {
      lower = _M0DTPC16option6OptionGdE4None__;
    }
    let upper;
    if (_M0MPB3Map8containsGssE(_lim.attrs, "upper")) {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_lim, "upper");
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      upper = new _M0DTPC16option6OptionGdE4Some(_tmp);
    } else {
      upper = _M0DTPC16option6OptionGdE4None__;
    }
    let effort;
    if (_M0MPB3Map8containsGssE(_lim.attrs, "effort")) {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_lim, "effort");
      let e;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        e = _ok._0;
      } else {
        return _bind$2;
      }
      if (e >= 0) {
        effort = new _M0DTPC16option6OptionGdE4Some(e);
      } else {
        const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(_lim, "effort", "expected non-negative effort");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          effort = _ok._0;
        } else {
          return _bind$3;
        }
      }
    } else {
      effort = _M0DTPC16option6OptionGdE4None__;
    }
    let velocity;
    if (_M0MPB3Map8containsGssE(_lim.attrs, "velocity")) {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_lim, "velocity");
      let v;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        v = _ok._0;
      } else {
        return _bind$2;
      }
      if (v >= 0) {
        velocity = new _M0DTPC16option6OptionGdE4Some(v);
      } else {
        const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(_lim, "velocity", "expected non-negative velocity");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          velocity = _ok._0;
        } else {
          return _bind$3;
        }
      }
    } else {
      velocity = _M0DTPC16option6OptionGdE4None__;
    }
    if (lower.$tag === 1) {
      const _Some$2 = lower;
      const _lo = _Some$2._0;
      if (upper.$tag === 1) {
        const _Some$3 = upper;
        const _hi = _Some$3._0;
        if (_lo <= _hi) {
        } else {
          const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_lim, "upper", "lower limit exceeds upper limit");
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _ok._0;
          } else {
            return _bind$2;
          }
        }
      }
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model10JointLimitRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd5model10JointLimit(lower, upper, effort, velocity));
  }
}
function _M0FP315white_2dbear2337moonrbd6parser21parse__urdf__dynamics(joint_node) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(joint_node, "dynamics");
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPC15error5ErrorE2Ok(_M0MP315white_2dbear2337moonrbd5model13JointDynamics4zeroN6recordS4484);
  } else {
    const _Some = _bind;
    const _jdyn = _Some;
    const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(_jdyn, "damping", 0);
    let damping;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      damping = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(_jdyn, "friction", 0);
    let friction;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      friction = _ok._0;
    } else {
      return _bind$3;
    }
    return damping >= 0 ? (friction >= 0 ? new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13JointDynamicsRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd5model13JointDynamics(damping, friction, 0)) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(_jdyn, "friction", "expected non-negative friction")) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(_jdyn, "damping", "expected non-negative damping");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser28parse__urdf__geometry__shape(geom_node) {
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(geom_node, "box");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _b = _Some;
    const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(_b, "size");
    let full;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      full = _ok._0;
    } else {
      return _bind$2;
    }
    if (full.x > 0 && (full.y > 0 && full.z > 0)) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE2Ok(new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape3Box(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(full, 0.5)));
    } else {
      const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_b, "size", "expected positive box dimensions");
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        _ok._0;
      } else {
        return _bind$3;
      }
    }
  }
  const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(geom_node, "sphere");
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _s = _Some;
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_s, "radius");
    let r;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      r = _ok._0;
    } else {
      return _bind$3;
    }
    if (r > 0) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE2Ok(new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape6Sphere(r));
    } else {
      const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_s, "radius", "expected positive radius");
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        _ok._0;
      } else {
        return _bind$4;
      }
    }
  }
  const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(geom_node, "cylinder");
  if (_bind$3 === undefined) {
  } else {
    const _Some = _bind$3;
    const _c = _Some;
    const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_c, "radius");
    let r;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      r = _ok._0;
    } else {
      return _bind$4;
    }
    const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(_c, "length");
    let len;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      len = _ok._0;
    } else {
      return _bind$5;
    }
    if (r > 0 && len > 0) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE2Ok(new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape8Cylinder(r, len * 0.5));
    } else {
      const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_c, "length", "expected positive cylinder radius and length");
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
    }
  }
  const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(geom_node, "mesh");
  if (_bind$4 === undefined) {
  } else {
    const _Some = _bind$4;
    const _m = _Some;
    const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(_m, "filename");
    let filename;
    if (_bind$5.$tag === 1) {
      const _ok = _bind$5;
      filename = _ok._0;
    } else {
      return _bind$5;
    }
    const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(_m, "scale", _M0FP315white_2dbear2337moonrbd4math3vec(1, 1, 1));
    let scale;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      scale = _ok._0;
    } else {
      return _bind$6;
    }
    if (scale.x > 0 && (scale.y > 0 && scale.z > 0)) {
      return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model13GeometryShapeRPC15error5ErrorE2Ok(new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape4Mesh(filename, scale));
    } else {
      const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_m, "scale", "expected positive mesh scale");
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
    }
  }
  return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(geom_node, "geometry", "missing or unsupported geometry shape");
}
function _M0FP315white_2dbear2337moonrbd6parser17parse__rgba__node(mat_node, palette) {
  if (mat_node === undefined) {
    return new _M0DTPC16result6ResultGUddddERPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd6parser17parse__rgba__nodeN5tupleS6546);
  } else {
    const _Some = mat_node;
    const _m = _Some;
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(_m, "color");
    if (_bind === undefined) {
    } else {
      const _Some$2 = _bind;
      const _c = _Some$2;
      if (_M0MPB3Map8containsGssE(_c.attrs, "rgba")) {
        const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(_c, "rgba", 4);
        let v;
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          v = _ok._0;
        } else {
          return _bind$2;
        }
        if (0 >= v.len) {
          $panic();
        }
        const _tmp = v.buf[0];
        if (1 >= v.len) {
          $panic();
        }
        const _tmp$2 = v.buf[1];
        if (2 >= v.len) {
          $panic();
        }
        const _tmp$3 = v.buf[2];
        if (3 >= v.len) {
          $panic();
        }
        return new _M0DTPC16result6ResultGUddddERPC15error5ErrorE2Ok({ _0: _tmp, _1: _tmp$2, _2: _tmp$3, _3: v.buf[3] });
      }
    }
    const _bind$2 = _M0MPB3Map3getGssE(_m.attrs, "name");
    if (_bind$2 === undefined) {
    } else {
      const _Some$2 = _bind$2;
      const _name = _Some$2;
      const _bind$3 = _M0MPB3Map3getGsUddddEE(palette, _name);
      if (_bind$3 === undefined) {
      } else {
        const _Some$3 = _bind$3;
        const _rgba = _Some$3;
        return new _M0DTPC16result6ResultGUddddERPC15error5ErrorE2Ok(_rgba);
      }
    }
    return new _M0DTPC16result6ResultGUddddERPC15error5ErrorE2Ok(_M0FP315white_2dbear2337moonrbd6parser17parse__rgba__nodeN5tupleS6545);
  }
}
function _M0FP315white_2dbear2337moonrbd6parser26collect__urdf__link__geoms(link, link_name, joint_index, palette, out) {
  let col_idx = 0;
  let vis_idx = 0;
  const _bind = link.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      if (child.name === "collision" || child.name === "visual") {
        const role = child.name === "collision" ? 0 : 1;
        let idx;
        if (child.name === "collision") {
          const cur = col_idx;
          col_idx = col_idx + 1 | 0;
          idx = cur;
        } else {
          const cur = vis_idx;
          vis_idx = vis_idx + 1 | 0;
          idx = cur;
        }
        const gname = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(child.attrs, "name"), `${link_name}_${child.name}_${_M0MPC13int3Int18to__string_2einner(idx, 10)}`);
        const _bind$4 = _M0FP315white_2dbear2337moonrbd6parser6origin(_M0MP315white_2dbear2337moonrbd6parser4Node5child(child, "origin"));
        let placement;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          placement = _ok._0;
        } else {
          return _bind$4;
        }
        const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(child, "geometry");
        let _tmp$2;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _tmp$2 = _ok._0;
        } else {
          return _bind$5;
        }
        const _bind$6 = _M0FP315white_2dbear2337moonrbd6parser28parse__urdf__geometry__shape(_tmp$2);
        let shape;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          shape = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP315white_2dbear2337moonrbd6parser17parse__rgba__node(_M0MP315white_2dbear2337moonrbd6parser4Node5child(child, "material"), palette);
        let rgba;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          rgba = _ok._0;
        } else {
          return _bind$7;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, new _M0TP315white_2dbear2337moonrbd5model14GeometryObject(gname, joint_index, placement, shape, role, _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7default(), rgba));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0FP315white_2dbear2337moonrbd6parser13compile__urdfN5visitS6582(palette, links, children, bodies, limits, dynamics, frames, geoms, name, parent, kind, x, lim, jdyn, joint_name) {
  const index = bodies.len;
  const link_node = _M0MPB3Map2atGsRP315white_2dbear2337moonrbd6parser4NodeE(links, name);
  const _bind = _M0FP315white_2dbear2337moonrbd6parser13urdf__inertia(link_node);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(bodies, new _M0TP315white_2dbear2337moonrbd5model4Body(name, parent, kind, x, _tmp));
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(limits, lim);
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(dynamics, jdyn);
  _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(name, index, _M0FP315white_2dbear2337moonrbd4math8identity(), 0));
  if (joint_name === undefined) {
  } else {
    const _Some = joint_name;
    const _jn = _Some;
    if (!(_jn === name)) {
      let fk;
      if (kind.$tag === 0) {
        fk = 2;
      } else {
        fk = 1;
      }
      _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(_jn, index, _M0FP315white_2dbear2337moonrbd4math8identity(), fk));
    }
  }
  const _bind$2 = _M0FP315white_2dbear2337moonrbd6parser26collect__urdf__link__geoms(link_node, name, index, palette, geoms);
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MPB3Map3getGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(children, name);
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
  } else {
    const _Some = _bind$3;
    const _kids = _Some;
    const _bind$4 = _kids.len;
    const _bind$5 = _kids.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$4) {
        const n = _bind$5[_];
        const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, "type");
        let jtype;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          jtype = _ok._0;
        } else {
          return _bind$6;
        }
        let joint;
        _L: {
          _L$2: {
            switch (jtype) {
              case "fixed": {
                joint = _M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed__;
                break;
              }
              case "revolute": {
                break _L$2;
              }
              case "continuous": {
                break _L$2;
              }
              case "prismatic": {
                const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "axis");
                let axis;
                if (_bind$7 === undefined) {
                  axis = _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0);
                } else {
                  const _Some$2 = _bind$7;
                  const _a = _Some$2;
                  const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(_a, "xyz");
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    axis = _ok._0;
                  } else {
                    return _bind$8;
                  }
                }
                let _tmp$3;
                let _try_err;
                _L$3: {
                  _L$4: {
                    const _bind$8 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(axis);
                    if (_bind$8.$tag === 1) {
                      const _ok = _bind$8;
                      _tmp$3 = _ok._0;
                    } else {
                      const _err = _bind$8;
                      _try_err = _err._0;
                      break _L$4;
                    }
                    break _L$3;
                  }
                  const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "axis", "zero axis");
                  if (_bind$8.$tag === 1) {
                    const _ok = _bind$8;
                    _tmp$3 = _ok._0;
                  } else {
                    return _bind$8;
                  }
                }
                joint = new _M0DTP315white_2dbear2337moonrbd5model9JointType9Prismatic(_tmp$3);
                break;
              }
              case "planar": {
                const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "axis");
                if (_bind$8 === undefined) {
                } else {
                  const _Some$2 = _bind$8;
                  const _a = _Some$2;
                  let ax;
                  let _try_err$2;
                  _L$4: {
                    _L$5: {
                      const _bind$9 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(_a, "xyz");
                      let _tmp$4;
                      if (_bind$9.$tag === 1) {
                        const _ok = _bind$9;
                        _tmp$4 = _ok._0;
                      } else {
                        const _err = _bind$9;
                        _try_err$2 = _err._0;
                        break _L$5;
                      }
                      const _bind$10 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(_tmp$4);
                      if (_bind$10.$tag === 1) {
                        const _ok = _bind$10;
                        ax = _ok._0;
                      } else {
                        const _err = _bind$10;
                        _try_err$2 = _err._0;
                        break _L$5;
                      }
                      break _L$4;
                    }
                    const _bind$9 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(_a, "xyz", "zero axis");
                    if (_bind$9.$tag === 1) {
                      const _ok = _bind$9;
                      ax = _ok._0;
                    } else {
                      return _bind$9;
                    }
                  }
                  if (_M0MP315white_2dbear2337moonrbd4math4Vec34norm(_M0MP315white_2dbear2337moonrbd4math4Vec35cross(ax, _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1))) < 1e-006) {
                  } else {
                    const _bind$9 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_a, "xyz", "URDF planar joint requires z-axis normal (0 0 1)");
                    if (_bind$9.$tag === 1) {
                      const _ok = _bind$9;
                      _ok._0;
                    } else {
                      return _bind$9;
                    }
                  }
                }
                joint = _M0DTP315white_2dbear2337moonrbd5model9JointType6Planar__;
                break;
              }
              case "floating": {
                joint = _M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer__;
                break;
              }
              default: {
                const _bind$9 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "type", "unsupported URDF joint");
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  joint = _ok._0;
                } else {
                  return _bind$9;
                }
              }
            }
            break _L;
          }
          const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "axis");
          let axis;
          if (_bind$7 === undefined) {
            axis = _M0FP315white_2dbear2337moonrbd4math3vec(1, 0, 0);
          } else {
            const _Some$2 = _bind$7;
            const _a = _Some$2;
            const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(_a, "xyz");
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              axis = _ok._0;
            } else {
              return _bind$8;
            }
          }
          let _tmp$3;
          let _try_err;
          _L$3: {
            _L$4: {
              const _bind$8 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(axis);
              if (_bind$8.$tag === 1) {
                const _ok = _bind$8;
                _tmp$3 = _ok._0;
              } else {
                const _err = _bind$8;
                _try_err = _err._0;
                break _L$4;
              }
              break _L$3;
            }
            const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "axis", "zero axis");
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _tmp$3 = _ok._0;
            } else {
              return _bind$8;
            }
          }
          joint = new _M0DTP315white_2dbear2337moonrbd5model9JointType8Revolute(_tmp$3);
        }
        const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(n, "child");
        let _tmp$3;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _tmp$3 = _ok._0;
        } else {
          return _bind$7;
        }
        const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(_tmp$3, "link");
        let _tmp$4;
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _tmp$4 = _ok._0;
        } else {
          return _bind$8;
        }
        const _tmp$5 = _tmp$4;
        const _bind$9 = _M0FP315white_2dbear2337moonrbd6parser6origin(_M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "origin"));
        let _tmp$6;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _tmp$6 = _ok._0;
        } else {
          return _bind$9;
        }
        const _tmp$7 = _tmp$6;
        const _bind$10 = _M0FP315white_2dbear2337moonrbd6parser18parse__urdf__limit(n);
        let _tmp$8;
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _tmp$8 = _ok._0;
        } else {
          return _bind$10;
        }
        const _tmp$9 = _tmp$8;
        const _bind$11 = _M0FP315white_2dbear2337moonrbd6parser21parse__urdf__dynamics(n);
        let _tmp$10;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          _tmp$10 = _ok._0;
        } else {
          return _bind$11;
        }
        const _tmp$11 = _tmp$10;
        const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, "name");
        let _tmp$12;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          _tmp$12 = _ok._0;
        } else {
          return _bind$12;
        }
        const _bind$13 = _M0FP315white_2dbear2337moonrbd6parser13compile__urdfN5visitS6582(palette, links, children, bodies, limits, dynamics, frames, geoms, _tmp$5, index, joint, _tmp$7, _tmp$9, _tmp$11, _tmp$12);
        if (_bind$13.$tag === 1) {
          const _ok = _bind$13;
          _ok._0;
        } else {
          return _bind$13;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
      }
    }
  }
}
function _M0FP315white_2dbear2337moonrbd6parser13compile__urdf(root, free_flyer) {
  const _bind = [];
  const palette = _M0MPB3Map3MapGsUddddEE(new _M0TPB9ArrayViewGUsUddddEEE(_bind, 0, 0), undefined);
  const _bind$2 = root.children;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const n = _bind$4[_];
      if (n.name === "material") {
        const _bind$5 = _M0MPB3Map3getGssE(n.attrs, "name");
        if (_bind$5 === undefined) {
        } else {
          const _Some = _bind$5;
          const _mname = _Some;
          const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "color");
          if (_bind$6 === undefined) {
          } else {
            const _Some$2 = _bind$6;
            const _c = _Some$2;
            if (_M0MPB3Map8containsGssE(_c.attrs, "rgba")) {
              const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(_c, "rgba", 4);
              let v;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                v = _ok._0;
              } else {
                return _bind$7;
              }
              if (0 >= v.len) {
                $panic();
              }
              const _tmp$2 = v.buf[0];
              if (1 >= v.len) {
                $panic();
              }
              const _tmp$3 = v.buf[1];
              if (2 >= v.len) {
                $panic();
              }
              const _tmp$4 = v.buf[2];
              if (3 >= v.len) {
                $panic();
              }
              _M0MPB3Map3setGsUddddEE(palette, _mname, { _0: _tmp$2, _1: _tmp$3, _2: _tmp$4, _3: v.buf[3] });
            }
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = [];
  const links = _M0MPB3Map3MapGsRP315white_2dbear2337moonrbd6parser4NodeE(new _M0TPB9ArrayViewGUsRP315white_2dbear2337moonrbd6parser4NodeEE(_bind$5, 0, 0), undefined);
  const _bind$6 = [];
  const incoming = _M0MPB3Map3MapGsRP315white_2dbear2337moonrbd6parser4NodeE(new _M0TPB9ArrayViewGUsRP315white_2dbear2337moonrbd6parser4NodeEE(_bind$6, 0, 0), undefined);
  const _bind$7 = [];
  const children = _M0MPB3Map3MapGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEEE(_bind$7, 0, 0), undefined);
  const _bind$8 = root.children;
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$9) {
      const n = _bind$10[_];
      if (n.name === "link") {
        const _bind$11 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, "name");
        let name;
        if (_bind$11.$tag === 1) {
          const _ok = _bind$11;
          name = _ok._0;
        } else {
          return _bind$11;
        }
        if (!_M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser4NodeE(links, name)) {
          _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser4NodeE(links, name, n);
        } else {
          const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, "name", "duplicate link");
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            _ok._0;
          } else {
            return _bind$12;
          }
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$11 = [];
  const names = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$11, 0, 0), undefined);
  const _bind$12 = root.children;
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$13) {
      const n = _bind$14[_];
      if (n.name === "joint") {
        const _bind$15 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(n, "name");
        let name;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          name = _ok._0;
        } else {
          return _bind$15;
        }
        if (!_M0MPB3Map8containsGsbE(names, name)) {
          _M0MPB3Map3setGsbE(names, name, true);
          const _bind$16 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(n, "parent");
          let p;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            p = _ok._0;
          } else {
            return _bind$16;
          }
          const _bind$17 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(n, "child");
          let c;
          if (_bind$17.$tag === 1) {
            const _ok = _bind$17;
            c = _ok._0;
          } else {
            return _bind$17;
          }
          const _bind$18 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(p, "link");
          let parent;
          if (_bind$18.$tag === 1) {
            const _ok = _bind$18;
            parent = _ok._0;
          } else {
            return _bind$18;
          }
          const _bind$19 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(c, "link");
          let child;
          if (_bind$19.$tag === 1) {
            const _ok = _bind$19;
            child = _ok._0;
          } else {
            return _bind$19;
          }
          if (_M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser4NodeE(links, parent)) {
            if (_M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser4NodeE(links, child) && !_M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser4NodeE(incoming, child)) {
              _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser4NodeE(incoming, child, n);
              const _bind$20 = _M0MPB3Map3getGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(children, parent);
              if (_bind$20 === undefined) {
                _M0MPB3Map3setGsRPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeEE(children, parent, new _M0TPB5ArrayGRP315white_2dbear2337moonrbd6parser4NodeE([n], 1));
              } else {
                const _Some = _bind$20;
                const _list = _Some;
                _M0MPC15array5Array4pushGRPB5ArrayGdEE(_list, n);
              }
            } else {
              const _bind$20 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(c, "link", "unknown child or multiple parents");
              if (_bind$20.$tag === 1) {
                const _ok = _bind$20;
                _ok._0;
              } else {
                return _bind$20;
              }
            }
          } else {
            const _bind$20 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(p, "link", `unknown parent ${parent}`);
            if (_bind$20.$tag === 1) {
              const _ok = _bind$20;
              _ok._0;
            } else {
              return _bind$20;
            }
          }
        } else {
          const _bind$16 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, "name", "duplicate joint");
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _ok._0;
          } else {
            return _bind$16;
          }
        }
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const bases = _M0MPB4Iter9to__arrayGsE(_M0MPB4Iter6filterGsE(_M0MPB3Map4keysGsRP315white_2dbear2337moonrbd6parser4NodeE(links), (k) => !_M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser4NodeE(incoming, k)));
  if (bases.len === 1) {
    const bodies = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model4BodyE([], 0);
    const limits = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model10JointLimitE([], 0);
    const dynamics = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE([], 0);
    const frames = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model5FrameE([], 0);
    const geoms = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model14GeometryObjectE([], 0);
    const root_joint = free_flyer ? _M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer__ : _M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed__;
    if (0 >= bases.len) {
      $panic();
    }
    const _bind$15 = _M0FP315white_2dbear2337moonrbd6parser13compile__urdfN5visitS6582(palette, links, children, bodies, limits, dynamics, frames, geoms, bases.buf[0], -1, root_joint, _M0FP315white_2dbear2337moonrbd4math8identity(), _M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded(), _M0MP315white_2dbear2337moonrbd5model13JointDynamics4zeroN6recordS4484, undefined);
    if (_bind$15.$tag === 1) {
      const _ok = _bind$15;
      _ok._0;
    } else {
      return _bind$15;
    }
    return bodies.len === links.size ? _M0FP315white_2dbear2337moonrbd5model11build__full(bodies, frames, limits, dynamics, geoms, undefined, undefined, _M0DTPC16option6OptionGdE4None__) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(root, "joint", "disconnected cycle");
  } else {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(root, "link", "expected one root link");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser19parse__urdf_2einner(source, free_flyer) {
  const _bind = _M0FP315white_2dbear2337moonrbd6parser10parse__xml(source);
  let root;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    root = _ok._0;
  } else {
    return _bind;
  }
  return root.name === "robot" ? _M0FP315white_2dbear2337moonrbd6parser13compile__urdf(root, free_flyer) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(root, "", "expected robot");
}
function _M0MP315white_2dbear2337moonrbd6parser14MjDefaultClass5empty() {
  const _bind = [];
  return new _M0TP315white_2dbear2337moonrbd6parser14MjDefaultClass(_M0MPB3Map3MapGsRPB3MapGssEE(new _M0TPB9ArrayViewGUsRPB3MapGssEEE(_bind, 0, 0), undefined));
}
function _M0MP315white_2dbear2337moonrbd6parser14MjDefaultClass5clone(self) {
  const _bind = [];
  const tags = _M0MPB3Map3MapGsRPB3MapGssEE(new _M0TPB9ArrayViewGUsRPB3MapGssEEE(_bind, 0, 0), undefined);
  const _it = _M0MPB3Map5iter2GssE(self.tags);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGssE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _tag = _x._0;
      const _attrs = _x._1;
      const _bind$3 = [];
      const copy = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$3, 0, 0), undefined);
      const _it$2 = _M0MPB3Map5iter2GssE(_attrs);
      while (true) {
        const _bind$4 = _M0MPB5Iter24nextGssE(_it$2);
        if (_bind$4 === undefined) {
          break;
        } else {
          const _Some$2 = _bind$4;
          const _x$2 = _Some$2;
          const _k = _x$2._0;
          const _v = _x$2._1;
          _M0MPB3Map3setGssE(copy, _k, _v);
          continue;
        }
      }
      _M0MPB3Map3setGsRPB3MapGssEE(tags, _tag, copy);
      continue;
    }
  }
  return new _M0TP315white_2dbear2337moonrbd6parser14MjDefaultClass(tags);
}
function _M0MP315white_2dbear2337moonrbd6parser14MjDefaultClass7overlay(self, node) {
  const _bind = node.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      _L: {
        if (child.name === "default") {
          break _L;
        }
        const _bind$4 = _M0MPB3Map3getGsRPB3MapGssEE(self.tags, child.name);
        let map;
        if (_bind$4 === undefined) {
          const _bind$5 = [];
          const m = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$5, 0, 0), undefined);
          _M0MPB3Map3setGsRPB3MapGssEE(self.tags, child.name, m);
          map = m;
        } else {
          const _Some = _bind$4;
          map = _Some;
        }
        const _it = _M0MPB3Map5iter2GssE(child.attrs);
        while (true) {
          const _bind$5 = _M0MPB5Iter24nextGssE(_it);
          if (_bind$5 === undefined) {
            break;
          } else {
            const _Some = _bind$5;
            const _x = _Some;
            const _k = _x._0;
            const _v = _x._1;
            _M0MPB3Map3setGssE(map, _k, _v);
            continue;
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP315white_2dbear2337moonrbd6parser17collect__defaults(node, parent_cls, classes) {
  const cls = _M0MP315white_2dbear2337moonrbd6parser14MjDefaultClass5clone(parent_cls);
  _M0MP315white_2dbear2337moonrbd6parser14MjDefaultClass7overlay(cls, node);
  const name = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(node.attrs, "class"), "main");
  let _tmp;
  const _p = "main";
  if (!(name === _p)) {
    _tmp = _M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(classes, name);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(node, "class", `duplicate MJCF default class ${name}`);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(classes, name, cls);
  const _bind = node.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      if (child.name === "default") {
        const _bind$4 = _M0FP315white_2dbear2337moonrbd6parser17collect__defaults(child, cls, classes);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0FP315white_2dbear2337moonrbd6parser13resolve__node(node, tag_override, active_class, classes) {
  const cls_name = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(node.attrs, "class"), active_class);
  const _bind = [];
  const merged = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), undefined);
  const _bind$2 = _M0MPB3Map3getGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(classes, "main");
  if (_bind$2 === undefined) {
  } else {
    const _Some = _bind$2;
    const _main_cls = _Some;
    const _bind$3 = _M0MPB3Map3getGsRPB3MapGssEE(_main_cls.tags, tag_override);
    if (_bind$3 === undefined) {
    } else {
      const _Some$2 = _bind$3;
      const _d = _Some$2;
      const _it = _M0MPB3Map5iter2GssE(_d);
      while (true) {
        const _bind$4 = _M0MPB5Iter24nextGssE(_it);
        if (_bind$4 === undefined) {
          break;
        } else {
          const _Some$3 = _bind$4;
          const _x = _Some$3;
          const _k = _x._0;
          const _v = _x._1;
          _M0MPB3Map3setGssE(merged, _k, _v);
          continue;
        }
      }
    }
  }
  const _p = "main";
  if (!(cls_name === _p)) {
    const _bind$3 = _M0MPB3Map3getGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(classes, cls_name);
    if (_bind$3 === undefined) {
      if (_M0MPB3Map8containsGssE(node.attrs, "class")) {
        const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(node, "class", `unknown MJCF default class ${cls_name}`);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    } else {
      const _Some = _bind$3;
      const _cls = _Some;
      const _bind$4 = _M0MPB3Map3getGsRPB3MapGssEE(_cls.tags, tag_override);
      if (_bind$4 === undefined) {
      } else {
        const _Some$2 = _bind$4;
        const _d = _Some$2;
        const _it = _M0MPB3Map5iter2GssE(_d);
        while (true) {
          const _bind$5 = _M0MPB5Iter24nextGssE(_it);
          if (_bind$5 === undefined) {
            break;
          } else {
            const _Some$3 = _bind$5;
            const _x = _Some$3;
            const _k = _x._0;
            const _v = _x._1;
            _M0MPB3Map3setGssE(merged, _k, _v);
            continue;
          }
        }
      }
    }
  }
  const _it = _M0MPB3Map5iter2GssE(node.attrs);
  while (true) {
    const _bind$3 = _M0MPB5Iter24nextGssE(_it);
    if (_bind$3 === undefined) {
      break;
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      const _k = _x._0;
      const _v = _x._1;
      _M0MPB3Map3setGssE(merged, _k, _v);
      continue;
    }
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser4NodeRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd6parser4Node(node.name, node.line, node.path, merged, node.children, node.text));
}
function _M0FP315white_2dbear2337moonrbd6parser19parse__mj__compiler(root) {
  let angle_scale = 0.017453292519943295;
  let eulerseq = "xyz";
  let global_coords = false;
  let inertia_from_geom = "auto";
  let autolimits = true;
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node5child(root, "compiler");
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _c = _Some;
    const _bind$2 = _M0MPB3Map3getGssE(_c.attrs, "angle");
    if (_bind$2 === undefined) {
    } else {
      const _Some$2 = _bind$2;
      const _a = _Some$2;
      switch (_a) {
        case "degree": {
          angle_scale = 0.017453292519943295;
          break;
        }
        case "radian": {
          angle_scale = 1;
          break;
        }
        default: {
          const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_c, "angle", "expected degree or radian");
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            _ok._0;
          } else {
            return _bind$3;
          }
        }
      }
    }
    const _bind$3 = _M0MPB3Map3getGssE(_c.attrs, "eulerseq");
    if (_bind$3 === undefined) {
    } else {
      const _Some$2 = _bind$3;
      const _seq = _Some$2;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Quat11from__euler(_seq, _M0FP315white_2dbear2337moonrbd4math4zero());
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _ok._0;
          } else {
            const _err = _bind$4;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(_c, "eulerseq", "invalid Euler sequence");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      eulerseq = _seq;
    }
    const _bind$4 = _M0MPB3Map3getGssE(_c.attrs, "coordinate");
    if (_bind$4 === undefined) {
    } else {
      const _Some$2 = _bind$4;
      const _coord = _Some$2;
      switch (_coord) {
        case "local": {
          global_coords = false;
          break;
        }
        case "global": {
          global_coords = true;
          break;
        }
        default: {
          const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_c, "coordinate", "expected local or global");
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            _ok._0;
          } else {
            return _bind$5;
          }
        }
      }
    }
    const _bind$5 = _M0MPB3Map3getGssE(_c.attrs, "inertiafromgeom");
    if (_bind$5 === undefined) {
    } else {
      const _Some$2 = _bind$5;
      const _ifg = _Some$2;
      _L: {
        _L$2: {
          switch (_ifg) {
            case "auto": {
              break _L$2;
            }
            case "true": {
              break _L$2;
            }
            case "false": {
              break _L$2;
            }
            default: {
              const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_c, "inertiafromgeom", "expected auto, true or false");
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _ok._0;
              } else {
                return _bind$6;
              }
            }
          }
          break _L;
        }
        inertia_from_geom = _ifg;
      }
    }
    const _bind$6 = _M0MPB3Map3getGssE(_c.attrs, "autolimits");
    if (_bind$6 === undefined) {
    } else {
      const _Some$2 = _bind$6;
      const _al = _Some$2;
      switch (_al) {
        case "true": {
          autolimits = true;
          break;
        }
        case "false": {
          autolimits = false;
          break;
        }
        default: {
          const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(_c, "autolimits", "expected true or false");
          if (_bind$7.$tag === 1) {
            const _ok = _bind$7;
            _ok._0;
          } else {
            return _bind$7;
          }
        }
      }
    }
  }
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd6parser10MjCompilerRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd6parser10MjCompiler(angle_scale, eulerseq, global_coords, inertia_from_geom, autolimits));
}
function _M0FP315white_2dbear2337moonrbd6parser8mj__pose(n, comp) {
  let orient_count = 0;
  let _bind_buf = ["quat", "euler", "axisangle", "xyaxes", "zaxis"];
  let _bind_len = 5;
  const _bind = _bind_len;
  const _bind$2 = _bind_buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = _bind$2[_];
      if (_M0MPB3Map8containsGssE(n.attrs, key)) {
        orient_count = orient_count + 1 | 0;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (orient_count <= 1) {
    let r;
    if (_M0MPB3Map8containsGssE(n.attrs, "quat")) {
      const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(n, "quat", 4);
      let v;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        v = _ok._0;
      } else {
        return _bind$3;
      }
      let _try_err;
      _L: {
        _L$2: {
          if (0 >= v.len) {
            $panic();
          }
          const _tmp$2 = v.buf[0];
          if (1 >= v.len) {
            $panic();
          }
          const _tmp$3 = v.buf[1];
          if (2 >= v.len) {
            $panic();
          }
          const _tmp$4 = v.buf[2];
          if (3 >= v.len) {
            $panic();
          }
          const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Quat10normalized(_M0MP315white_2dbear2337moonrbd4math4Quat10from__wxyz(_tmp$2, _tmp$3, _tmp$4, v.buf[3]));
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            r = _ok._0;
          } else {
            const _err = _bind$4;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "quat", "invalid quaternion");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          r = _ok._0;
        } else {
          return _bind$4;
        }
      }
    } else {
      if (_M0MPB3Map8containsGssE(n.attrs, "euler")) {
        const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(n, "euler");
        let _tmp$2;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$2 = _ok._0;
        } else {
          return _bind$3;
        }
        const e = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_tmp$2, comp.angle_scale);
        let _try_err;
        _L: {
          _L$2: {
            const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Quat11from__euler(comp.eulerseq, e);
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              r = _ok._0;
            } else {
              const _err = _bind$4;
              _try_err = _err._0;
              break _L$2;
            }
            break _L;
          }
          const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "euler", "invalid euler orientation");
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            r = _ok._0;
          } else {
            return _bind$4;
          }
        }
      } else {
        if (_M0MPB3Map8containsGssE(n.attrs, "axisangle")) {
          const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(n, "axisangle", 4);
          let v;
          if (_bind$3.$tag === 1) {
            const _ok = _bind$3;
            v = _ok._0;
          } else {
            return _bind$3;
          }
          let _try_err;
          _L: {
            _L$2: {
              if (0 >= v.len) {
                $panic();
              }
              const _tmp$2 = v.buf[0];
              if (1 >= v.len) {
                $panic();
              }
              const _tmp$3 = v.buf[1];
              if (2 >= v.len) {
                $panic();
              }
              const _tmp$4 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$2, _tmp$3, v.buf[2]);
              if (3 >= v.len) {
                $panic();
              }
              const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Quat17from__axis__angle(_tmp$4, v.buf[3] * comp.angle_scale);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                r = _ok._0;
              } else {
                const _err = _bind$4;
                _try_err = _err._0;
                break _L$2;
              }
              break _L;
            }
            const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "axisangle", "invalid axisangle orientation");
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              r = _ok._0;
            } else {
              return _bind$4;
            }
          }
        } else {
          if (_M0MPB3Map8containsGssE(n.attrs, "xyaxes")) {
            const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(n, "xyaxes", 6);
            let v;
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              v = _ok._0;
            } else {
              return _bind$3;
            }
            let _try_err;
            _L: {
              _L$2: {
                if (0 >= v.len) {
                  $panic();
                }
                const _tmp$2 = v.buf[0];
                if (1 >= v.len) {
                  $panic();
                }
                const _tmp$3 = v.buf[1];
                if (2 >= v.len) {
                  $panic();
                }
                const _tmp$4 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$2, _tmp$3, v.buf[2]);
                if (3 >= v.len) {
                  $panic();
                }
                const _tmp$5 = v.buf[3];
                if (4 >= v.len) {
                  $panic();
                }
                const _tmp$6 = v.buf[4];
                if (5 >= v.len) {
                  $panic();
                }
                const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Quat12from__xyaxes(_tmp$4, _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$5, _tmp$6, v.buf[5]));
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  r = _ok._0;
                } else {
                  const _err = _bind$4;
                  _try_err = _err._0;
                  break _L$2;
                }
                break _L;
              }
              const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "xyaxes", "invalid xyaxes orientation");
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                r = _ok._0;
              } else {
                return _bind$4;
              }
            }
          } else {
            if (_M0MPB3Map8containsGssE(n.attrs, "zaxis")) {
              const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(n, "zaxis");
              let z;
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                z = _ok._0;
              } else {
                return _bind$3;
              }
              let _try_err;
              _L: {
                _L$2: {
                  const _bind$4 = _M0MP315white_2dbear2337moonrbd4math4Quat11from__zaxis(z);
                  if (_bind$4.$tag === 1) {
                    const _ok = _bind$4;
                    r = _ok._0;
                  } else {
                    const _err = _bind$4;
                    _try_err = _err._0;
                    break _L$2;
                  }
                  break _L;
                }
                const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "zaxis", "invalid zaxis orientation");
                if (_bind$4.$tag === 1) {
                  const _ok = _bind$4;
                  r = _ok._0;
                } else {
                  return _bind$4;
                }
              }
            } else {
              r = _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022;
            }
          }
        }
      }
    }
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(n, "pos", _M0FP315white_2dbear2337moonrbd4math4zero());
    let _tmp$2;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp$2 = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd4math3SE3RPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd4math3SE3(_tmp$2, r));
  } else {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(n, "quat", "multiple orientation attributes specified");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser28parse__mj__contact__material(g) {
  const def = _M0MP315white_2dbear2337moonrbd5model15ContactMaterial7default();
  let friction;
  if (_M0MPB3Map8containsGssE(g.attrs, "friction")) {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node12any__numbers(g, "friction");
    let vals;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      vals = _ok._0;
    } else {
      return _bind;
    }
    if (vals.len >= 1 && vals.len <= 3) {
      const _bind$2 = vals.len;
      const _bind$3 = vals.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const v = _bind$3[_];
          if (v >= 0) {
          } else {
            const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(g, "friction", "expected non-negative friction");
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _ok._0;
            } else {
              return _bind$4;
            }
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (0 >= vals.len) {
        $panic();
      }
      const f0 = vals.buf[0];
      let f1;
      if (vals.len >= 2) {
        if (1 >= vals.len) {
          $panic();
        }
        f1 = vals.buf[1];
      } else {
        f1 = def.friction.y;
      }
      let f2;
      if (vals.len >= 3) {
        if (2 >= vals.len) {
          $panic();
        }
        f2 = vals.buf[2];
      } else {
        f2 = def.friction.z;
      }
      friction = _M0FP315white_2dbear2337moonrbd4math3vec(f0, f1, f2);
    } else {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "friction", "expected 1 to 3 friction values");
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        friction = _ok._0;
      } else {
        return _bind$2;
      }
    }
  } else {
    friction = def.friction;
  }
  const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__int(g, "condim", def.condim);
  let condim;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    condim = _ok._0;
  } else {
    return _bind;
  }
  if (condim === 1 || (condim === 3 || (condim === 4 || condim === 6))) {
    const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__int(g, "contype", def.contype);
    let contype;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      contype = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__int(g, "conaffinity", def.conaffinity);
    let conaffinity;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      conaffinity = _ok._0;
    } else {
      return _bind$3;
    }
    let solref;
    if (_M0MPB3Map8containsGssE(g.attrs, "solref")) {
      const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(g, "solref", 2);
      let v;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v = _ok._0;
      } else {
        return _bind$4;
      }
      if (0 >= v.len) {
        $panic();
      }
      const _tmp = v.buf[0];
      if (1 >= v.len) {
        $panic();
      }
      solref = { _0: _tmp, _1: v.buf[1] };
    } else {
      solref = def.solref;
    }
    let solimp;
    if (_M0MPB3Map8containsGssE(g.attrs, "solimp")) {
      const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node12any__numbers(g, "solimp");
      let v;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        v = _ok._0;
      } else {
        return _bind$4;
      }
      if (v.len >= 3 && v.len <= 5) {
        if (0 >= v.len) {
          $panic();
        }
        const _tmp = v.buf[0];
        if (1 >= v.len) {
          $panic();
        }
        const _tmp$2 = v.buf[1];
        if (2 >= v.len) {
          $panic();
        }
        solimp = { _0: _tmp, _1: _tmp$2, _2: v.buf[2] };
      } else {
        const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "solimp", "expected 3 to 5 solimp values");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          solimp = _ok._0;
        } else {
          return _bind$5;
        }
      }
    } else {
      solimp = def.solimp;
    }
    return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model15ContactMaterialRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd5model15ContactMaterial(friction, condim, contype, conaffinity, solref, solimp));
  } else {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "condim", "expected condim in {1, 3, 4, 6}");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser33parse__mj__geom__shape__and__pose(g, comp) {
  const gtype = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(g.attrs, "type"), "sphere");
  if (_M0MPB3Map8containsGssE(g.attrs, "fromto")) {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(g, "fromto", 6);
    let ft;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      ft = _ok._0;
    } else {
      return _bind;
    }
    if (0 >= ft.len) {
      $panic();
    }
    const _tmp = ft.buf[0];
    if (1 >= ft.len) {
      $panic();
    }
    const _tmp$2 = ft.buf[1];
    if (2 >= ft.len) {
      $panic();
    }
    const p1 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, _tmp$2, ft.buf[2]);
    if (3 >= ft.len) {
      $panic();
    }
    const _tmp$3 = ft.buf[3];
    if (4 >= ft.len) {
      $panic();
    }
    const _tmp$4 = ft.buf[4];
    if (5 >= ft.len) {
      $panic();
    }
    const p2 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$3, _tmp$4, ft.buf[5]);
    const d = _M0MP315white_2dbear2337moonrbd4math4Vec35minus(p2, p1);
    const len = _M0MP315white_2dbear2337moonrbd4math4Vec34norm(d);
    if (len > 0) {
      const half_len = len * 0.5;
      let r;
      let _try_err;
      _L: {
        _L$2: {
          const _bind$2 = _M0MP315white_2dbear2337moonrbd4math4Quat11from__zaxis(d);
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            r = _ok._0;
          } else {
            const _err = _bind$2;
            _try_err = _err._0;
            break _L$2;
          }
          break _L;
        }
        const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "fromto", "invalid fromto axis");
        if (_bind$2.$tag === 1) {
          const _ok = _bind$2;
          r = _ok._0;
        } else {
          return _bind$2;
        }
      }
      const pose = new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(p1, p2), 0.5), r);
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node12any__numbers(g, "size");
      let sizes;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        sizes = _ok._0;
      } else {
        return _bind$2;
      }
      let _tmp$5;
      if (sizes.len >= 1) {
        if (0 >= sizes.len) {
          $panic();
        }
        _tmp$5 = sizes.buf[0] > 0;
      } else {
        _tmp$5 = false;
      }
      if (_tmp$5) {
        let shape;
        switch (gtype) {
          case "capsule": {
            if (0 >= sizes.len) {
              $panic();
            }
            shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape7Capsule(sizes.buf[0], half_len);
            break;
          }
          case "cylinder": {
            if (0 >= sizes.len) {
              $panic();
            }
            shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape8Cylinder(sizes.buf[0], half_len);
            break;
          }
          case "box": {
            let sy;
            if (sizes.len >= 2) {
              if (1 >= sizes.len) {
                $panic();
              }
              sy = sizes.buf[1];
            } else {
              if (0 >= sizes.len) {
                $panic();
              }
              sy = sizes.buf[0];
            }
            if (sy > 0) {
              if (0 >= sizes.len) {
                $panic();
              }
              shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape3Box(_M0FP315white_2dbear2337moonrbd4math3vec(sizes.buf[0], sy, half_len));
            } else {
              const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive size");
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                shape = _ok._0;
              } else {
                return _bind$3;
              }
            }
            break;
          }
          case "ellipsoid": {
            let sy$2;
            if (sizes.len >= 2) {
              if (1 >= sizes.len) {
                $panic();
              }
              sy$2 = sizes.buf[1];
            } else {
              if (0 >= sizes.len) {
                $panic();
              }
              sy$2 = sizes.buf[0];
            }
            if (sy$2 > 0) {
              if (0 >= sizes.len) {
                $panic();
              }
              shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape9Ellipsoid(_M0FP315white_2dbear2337moonrbd4math3vec(sizes.buf[0], sy$2, half_len));
            } else {
              const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive size");
              if (_bind$3.$tag === 1) {
                const _ok = _bind$3;
                shape = _ok._0;
              } else {
                return _bind$3;
              }
            }
            break;
          }
          default: {
            const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "fromto", `fromto not supported for geom type ${gtype}`);
            if (_bind$3.$tag === 1) {
              const _ok = _bind$3;
              shape = _ok._0;
            } else {
              return _bind$3;
            }
          }
        }
        return new _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3ERPC15error5ErrorE2Ok({ _0: shape, _1: pose });
      } else {
        const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(g, "size", "expected positive size for fromto geom");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
      }
    } else {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(g, "fromto", "degenerate fromto endpoints");
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const _bind = _M0FP315white_2dbear2337moonrbd6parser8mj__pose(g, comp);
  let pose;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    pose = _ok._0;
  } else {
    return _bind;
  }
  let shape;
  switch (gtype) {
    case "plane": {
      shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape5Plane(_M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1));
      break;
    }
    case "sphere": {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node12any__numbers(g, "size");
      let s;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        s = _ok._0;
      } else {
        return _bind$2;
      }
      let _tmp;
      if (s.len >= 1) {
        if (0 >= s.len) {
          $panic();
        }
        _tmp = s.buf[0] > 0;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        if (0 >= s.len) {
          $panic();
        }
        shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape6Sphere(s.buf[0]);
      } else {
        const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive sphere radius");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          shape = _ok._0;
        } else {
          return _bind$3;
        }
      }
      break;
    }
    case "box": {
      const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(g, "size");
      let h;
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        h = _ok._0;
      } else {
        return _bind$3;
      }
      if (h.x > 0 && (h.y > 0 && h.z > 0)) {
        shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape3Box(h);
      } else {
        const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive half-sizes");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          shape = _ok._0;
        } else {
          return _bind$4;
        }
      }
      break;
    }
    case "capsule": {
      const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(g, "size", 2);
      let s$2;
      if (_bind$4.$tag === 1) {
        const _ok = _bind$4;
        s$2 = _ok._0;
      } else {
        return _bind$4;
      }
      let _tmp$2;
      if (0 >= s$2.len) {
        $panic();
      }
      if (s$2.buf[0] > 0) {
        if (1 >= s$2.len) {
          $panic();
        }
        _tmp$2 = s$2.buf[1] > 0;
      } else {
        _tmp$2 = false;
      }
      if (_tmp$2) {
        if (0 >= s$2.len) {
          $panic();
        }
        const _tmp$3 = s$2.buf[0];
        if (1 >= s$2.len) {
          $panic();
        }
        shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape7Capsule(_tmp$3, s$2.buf[1]);
      } else {
        const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive capsule radius and half-length");
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          shape = _ok._0;
        } else {
          return _bind$5;
        }
      }
      break;
    }
    case "cylinder": {
      const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(g, "size", 2);
      let s$3;
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        s$3 = _ok._0;
      } else {
        return _bind$5;
      }
      let _tmp$3;
      if (0 >= s$3.len) {
        $panic();
      }
      if (s$3.buf[0] > 0) {
        if (1 >= s$3.len) {
          $panic();
        }
        _tmp$3 = s$3.buf[1] > 0;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        if (0 >= s$3.len) {
          $panic();
        }
        const _tmp$4 = s$3.buf[0];
        if (1 >= s$3.len) {
          $panic();
        }
        shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape8Cylinder(_tmp$4, s$3.buf[1]);
      } else {
        const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive cylinder radius and half-length");
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          shape = _ok._0;
        } else {
          return _bind$6;
        }
      }
      break;
    }
    case "ellipsoid": {
      const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(g, "size");
      let e;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        e = _ok._0;
      } else {
        return _bind$6;
      }
      if (e.x > 0 && (e.y > 0 && e.z > 0)) {
        shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape9Ellipsoid(e);
      } else {
        const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "size", "expected positive ellipsoid semi-axes");
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          shape = _ok._0;
        } else {
          return _bind$7;
        }
      }
      break;
    }
    case "mesh": {
      const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(g, "mesh");
      let mname;
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        mname = _ok._0;
      } else {
        return _bind$7;
      }
      shape = new _M0DTP315white_2dbear2337moonrbd5model13GeometryShape4Mesh(mname, _M0FP315white_2dbear2337moonrbd4math3vec(1, 1, 1));
      break;
    }
    default: {
      const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(g, "type", `unsupported MJCF geom type ${gtype}`);
      if (_bind$8.$tag === 1) {
        const _ok = _bind$8;
        shape = _ok._0;
      } else {
        return _bind$8;
      }
    }
  }
  return new _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3ERPC15error5ErrorE2Ok({ _0: shape, _1: pose });
}
function _M0FP315white_2dbear2337moonrbd6parser20geom__local__inertia(g, shape) {
  let vol;
  _L: {
    _L$2: {
      switch (shape.$tag) {
        case 0: {
          break _L$2;
        }
        case 6: {
          break _L$2;
        }
        case 1: {
          const _Sphere = shape;
          const _r = _Sphere._0;
          vol = 4.1887902047863905 * _r * _r * _r;
          break;
        }
        case 2: {
          const _Box = shape;
          const _h = _Box._0;
          vol = 8 * _h.x * _h.y * _h.z;
          break;
        }
        case 4: {
          const _Cylinder = shape;
          const _r$2 = _Cylinder._0;
          const _h$2 = _Cylinder._1;
          vol = 6.2831853071795862 * _r$2 * _r$2 * _h$2;
          break;
        }
        case 3: {
          const _Capsule = shape;
          const _r$3 = _Capsule._0;
          const _h$3 = _Capsule._1;
          vol = 6.2831853071795862 * _r$3 * _r$3 * _h$3 + 4.1887902047863905 * _r$3 * _r$3 * _r$3;
          break;
        }
        default: {
          const _Ellipsoid = shape;
          const _e = _Ellipsoid._0;
          vol = 4.1887902047863905 * _e.x * _e.y * _e.z;
        }
      }
      break _L;
    }
    return new _M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(undefined);
  }
  let m;
  if (_M0MPB3Map8containsGssE(g.attrs, "mass")) {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(g, "mass");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      m = _ok._0;
    } else {
      return _bind;
    }
  } else {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(g, "density", 1000);
    let rho;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      rho = _ok._0;
    } else {
      return _bind;
    }
    if (rho >= 0) {
      if (rho === 0) {
        return new _M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(undefined);
      }
      m = vol * rho;
    } else {
      const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGdE(g, "density", "expected non-negative density");
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        m = _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  if (m > 0) {
    let t;
    _L$2: {
      _L$3: {
        switch (shape.$tag) {
          case 1: {
            const _Sphere = shape;
            const _r = _Sphere._0;
            const iv = 0.4 * m * _r * _r;
            t = _M0FP315white_2dbear2337moonrbd4math8diagonal(iv, iv, iv);
            break;
          }
          case 2: {
            const _Box = shape;
            const _h = _Box._0;
            t = _M0FP315white_2dbear2337moonrbd4math8diagonal(m * (_h.y * _h.y + _h.z * _h.z) / 3, m * (_h.x * _h.x + _h.z * _h.z) / 3, m * (_h.x * _h.x + _h.y * _h.y) / 3);
            break;
          }
          case 4: {
            const _Cylinder = shape;
            const _r$2 = _Cylinder._0;
            const _h$2 = _Cylinder._1;
            const izz = 0.5 * m * _r$2 * _r$2;
            const ixx = m * (0.25 * _r$2 * _r$2 + _h$2 * _h$2 / 3);
            t = _M0FP315white_2dbear2337moonrbd4math8diagonal(ixx, ixx, izz);
            break;
          }
          case 3: {
            const _Capsule = shape;
            const _r$3 = _Capsule._0;
            const _h$3 = _Capsule._1;
            const vc = 6.2831853071795862 * _r$3 * _r$3 * _h$3;
            const vs = 4.1887902047863905 * _r$3 * _r$3 * _r$3;
            const mc = m * vc / (vc + vs);
            const ms = m * vs / (vc + vs);
            const izz$2 = 0.5 * mc * _r$3 * _r$3 + 0.4 * ms * _r$3 * _r$3;
            const ixx$2 = mc * (0.25 * _r$3 * _r$3 + _h$3 * _h$3 / 3) + ms * (0.4 * _r$3 * _r$3 + _h$3 * _h$3 + 0.75 * _r$3 * _h$3);
            t = _M0FP315white_2dbear2337moonrbd4math8diagonal(ixx$2, ixx$2, izz$2);
            break;
          }
          case 5: {
            const _Ellipsoid = shape;
            const _e = _Ellipsoid._0;
            t = _M0FP315white_2dbear2337moonrbd4math8diagonal(0.2 * m * (_e.y * _e.y + _e.z * _e.z), 0.2 * m * (_e.x * _e.x + _e.z * _e.z), 0.2 * m * (_e.x * _e.x + _e.y * _e.y));
            break;
          }
          case 0: {
            break _L$3;
          }
          default: {
            break _L$3;
          }
        }
        break _L$2;
      }
      return new _M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(undefined);
    }
    const _bind = _M0FP315white_2dbear2337moonrbd6parser7checked(g, m, _M0FP315white_2dbear2337moonrbd4math4zero(), t);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGORP315white_2dbear2337moonrbd4math7InertiaRPC15error5ErrorE2Ok(_tmp);
  } else {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGORP315white_2dbear2337moonrbd4math7InertiaE(g, "mass", "expected positive mass");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser28parse__mj__explicit__inertia(i, comp) {
  const _bind = _M0FP315white_2dbear2337moonrbd6parser8mj__pose(i, comp);
  let x;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    x = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node6scalar(i, "mass");
  let mass;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    mass = _ok._0;
  } else {
    return _bind$2;
  }
  let tensor;
  if (_M0MPB3Map8containsGssE(i.attrs, "fullinertia")) {
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(i, "fullinertia", 6);
    let f;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      f = _ok._0;
    } else {
      return _bind$3;
    }
    if (0 >= f.len) {
      $panic();
    }
    const _tmp = f.buf[0];
    if (3 >= f.len) {
      $panic();
    }
    const _tmp$2 = f.buf[3];
    if (4 >= f.len) {
      $panic();
    }
    const _tmp$3 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp, _tmp$2, f.buf[4]);
    if (3 >= f.len) {
      $panic();
    }
    const _tmp$4 = f.buf[3];
    if (1 >= f.len) {
      $panic();
    }
    const _tmp$5 = f.buf[1];
    if (5 >= f.len) {
      $panic();
    }
    const _tmp$6 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$4, _tmp$5, f.buf[5]);
    if (4 >= f.len) {
      $panic();
    }
    const _tmp$7 = f.buf[4];
    if (5 >= f.len) {
      $panic();
    }
    const _tmp$8 = f.buf[5];
    if (2 >= f.len) {
      $panic();
    }
    tensor = _M0MP315white_2dbear2337moonrbd4math4Mat310from__rows(_tmp$3, _tmp$6, _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$7, _tmp$8, f.buf[2]));
  } else {
    const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3vec(i, "diaginertia");
    let d;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      d = _ok._0;
    } else {
      return _bind$3;
    }
    tensor = _M0FP315white_2dbear2337moonrbd4math8diagonal(d.x, d.y, d.z);
  }
  return _M0FP315white_2dbear2337moonrbd6parser7checked(i, mass, x.p, _M0FP315white_2dbear2337moonrbd6parser15rotated__tensor(x.r, tensor));
}
function _M0FP315white_2dbear2337moonrbd6parser22parse__mj__joint__meta(j, kind, comp) {
  const limited_str = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(j.attrs, "limited"), "auto");
  const has_range = _M0MPB3Map8containsGssE(j.attrs, "range");
  let is_limited;
  switch (limited_str) {
    case "true": {
      is_limited = true;
      break;
    }
    case "false": {
      is_limited = false;
      break;
    }
    case "auto": {
      is_limited = comp.autolimits && has_range;
      break;
    }
    default: {
      const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node3badGbE(j, "limited", "expected true, false or auto");
      if (_bind.$tag === 1) {
        const _ok = _bind;
        is_limited = _ok._0;
      } else {
        return _bind;
      }
    }
  }
  let limit;
  if (is_limited && has_range) {
    const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(j, "range", 2);
    let rng;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      rng = _ok._0;
    } else {
      return _bind$2;
    }
    const scale = kind === "hinge" ? comp.angle_scale : 1;
    if (0 >= rng.len) {
      $panic();
    }
    const lo = rng.buf[0] * scale;
    if (1 >= rng.len) {
      $panic();
    }
    const hi = rng.buf[1] * scale;
    if (lo <= hi) {
      limit = new _M0TP315white_2dbear2337moonrbd5model10JointLimit(new _M0DTPC16option6OptionGdE4Some(lo), new _M0DTPC16option6OptionGdE4Some(hi), _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__);
    } else {
      const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(j, "range", "lower range exceeds upper range");
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        limit = _ok._0;
      } else {
        return _bind$3;
      }
    }
  } else {
    limit = _M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded();
  }
  const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(j, "damping", 0);
  let damping;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    damping = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(j, "frictionloss", 0);
  let friction;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    friction = _ok._0;
  } else {
    return _bind$3;
  }
  const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(j, "armature", 0);
  let armature;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    armature = _ok._0;
  } else {
    return _bind$4;
  }
  return damping >= 0 ? (friction >= 0 ? (armature >= 0 ? new _M0DTPC16result6ResultGURP315white_2dbear2337moonrbd5model10JointLimitRP315white_2dbear2337moonrbd5model13JointDynamicsERPC15error5ErrorE2Ok({ _0: limit, _1: new _M0TP315white_2dbear2337moonrbd5model13JointDynamics(damping, friction, armature) }) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(j, "armature", "expected non-negative armature")) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(j, "frictionloss", "expected non-negative frictionloss")) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(j, "damping", "expected non-negative damping");
}
function _M0FP315white_2dbear2337moonrbd6parser23parse__mj__geom__object(g, fallback_name, parent_joint, frame_shift, shape, local_pose) {
  const name = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(g.attrs, "name"), fallback_name);
  const _bind = _M0FP315white_2dbear2337moonrbd6parser28parse__mj__contact__material(g);
  let material;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    material = _ok._0;
  } else {
    return _bind;
  }
  let rgba;
  if (_M0MPB3Map8containsGssE(g.attrs, "rgba")) {
    const _bind$2 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(g, "rgba", 4);
    let v;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      v = _ok._0;
    } else {
      return _bind$2;
    }
    if (0 >= v.len) {
      $panic();
    }
    const _tmp = v.buf[0];
    if (1 >= v.len) {
      $panic();
    }
    const _tmp$2 = v.buf[1];
    if (2 >= v.len) {
      $panic();
    }
    const _tmp$3 = v.buf[2];
    if (3 >= v.len) {
      $panic();
    }
    rgba = { _0: _tmp, _1: _tmp$2, _2: _tmp$3, _3: v.buf[3] };
  } else {
    rgba = _M0FP315white_2dbear2337moonrbd6parser23parse__mj__geom__objectN5tupleS6940;
  }
  const role = material.contype === 0 && material.conaffinity === 0 ? 1 : 2;
  return new _M0DTPC16result6ResultGRP315white_2dbear2337moonrbd5model14GeometryObjectRPC15error5ErrorE2Ok(new _M0TP315white_2dbear2337moonrbd5model14GeometryObject(name, parent_joint, _M0MP315white_2dbear2337moonrbd4math3SE37compose(frame_shift, local_pose), shape, role, material, rgba));
}
function _M0FP315white_2dbear2337moonrbd6parser13compile__mjcfN5visitS6952(_env, n, parent, parent_world, parent_shift_inv, inherited_class) {
  const auto_body_id = _env._9;
  const auto_geom_id = _env._8;
  const joint_map = _env._7;
  const geoms = _env._6;
  const frames = _env._5;
  const dynamics = _env._4;
  const limits = _env._3;
  const bodies = _env._2;
  const classes = _env._1;
  const comp = _env._0;
  const active_class = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(n.attrs, "childclass"), inherited_class);
  let _tmp;
  const _p = "main";
  if (!(active_class === _p)) {
    _tmp = !_M0MPB3Map8containsGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(classes, active_class);
  } else {
    _tmp = false;
  }
  if (_tmp) {
    const _bind = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(n, "childclass", `unknown MJCF default class ${active_class}`);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = _M0MPB3Map3getGssE(n.attrs, "name");
  let body_name;
  if (_bind === undefined) {
    const id = auto_body_id.val;
    auto_body_id.val = auto_body_id.val + 1 | 0;
    body_name = `body_${_M0MPC13int3Int18to__string_2einner(id, 10)}`;
  } else {
    const _Some = _bind;
    body_name = _Some;
  }
  const _bind$2 = _M0FP315white_2dbear2337moonrbd6parser8mj__pose(n, comp);
  let raw_pose;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    raw_pose = _ok._0;
  } else {
    return _bind$2;
  }
  const rel_from_parent_body = comp.global_coords ? _M0MP315white_2dbear2337moonrbd4math3SE37compose(_M0MP315white_2dbear2337moonrbd4math3SE37inverse(parent_world), raw_pose) : raw_pose;
  const body_world = comp.global_coords ? raw_pose : _M0MP315white_2dbear2337moonrbd4math3SE37compose(parent_world, rel_from_parent_body);
  const rel_from_parent_joint = _M0MP315white_2dbear2337moonrbd4math3SE37compose(parent_shift_inv, rel_from_parent_body);
  const local_geoms = new _M0TPB5ArrayGURP315white_2dbear2337moonrbd6parser4NodeRP315white_2dbear2337moonrbd5model13GeometryShapeRP315white_2dbear2337moonrbd4math3SE3EE([], 0);
  let inferred = _M0FP315white_2dbear2337moonrbd4math8massless();
  const _bind$3 = n.children;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const c = _bind$5[_];
      if (c.name === "geom") {
        const _bind$6 = _M0FP315white_2dbear2337moonrbd6parser13resolve__node(c, "geom", active_class, classes);
        let rg;
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          rg = _ok._0;
        } else {
          return _bind$6;
        }
        const _bind$7 = _M0FP315white_2dbear2337moonrbd6parser33parse__mj__geom__shape__and__pose(rg, comp);
        let _bind$8;
        if (_bind$7.$tag === 1) {
          const _ok = _bind$7;
          _bind$8 = _ok._0;
        } else {
          return _bind$7;
        }
        const _shape = _bind$8._0;
        const _gpose = _bind$8._1;
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(local_geoms, { _0: rg, _1: _shape, _2: _gpose });
        const _bind$9 = _M0FP315white_2dbear2337moonrbd6parser20geom__local__inertia(rg, _shape);
        let _bind$10;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _bind$10 = _ok._0;
        } else {
          return _bind$9;
        }
        if (_bind$10 === undefined) {
        } else {
          const _Some = _bind$10;
          const _gi = _Some;
          inferred = _M0MP315white_2dbear2337moonrbd4math7Inertia4plus(inferred, _M0MP315white_2dbear2337moonrbd4math3SE312act__inertia(_gpose, _gi));
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = comp.inertia_from_geom;
  let body_inertia;
  switch (_bind$6) {
    case "true": {
      body_inertia = inferred;
      break;
    }
    case "false": {
      const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "inertial");
      if (_bind$7 === undefined) {
        body_inertia = _M0FP315white_2dbear2337moonrbd4math8massless();
      } else {
        const _Some = _bind$7;
        const _i = _Some;
        const _bind$8 = _M0FP315white_2dbear2337moonrbd6parser28parse__mj__explicit__inertia(_i, comp);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          body_inertia = _ok._0;
        } else {
          return _bind$8;
        }
      }
      break;
    }
    default: {
      const _bind$8 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(n, "inertial");
      if (_bind$8 === undefined) {
        body_inertia = inferred;
      } else {
        const _Some = _bind$8;
        const _i = _Some;
        const _bind$9 = _M0FP315white_2dbear2337moonrbd6parser28parse__mj__explicit__inertia(_i, comp);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          body_inertia = _ok._0;
        } else {
          return _bind$9;
        }
      }
    }
  }
  const js = _M0MPB4Iter9to__arrayGsE(_M0MPB4Iter6filterGsE(_M0MPC15array5Array4iterGRP315white_2dbear2337moonrbd6parser4NodeE(n.children), (c) => c.name === "joint" || c.name === "freejoint"));
  let final_joint_idx = -1;
  let shift_inv = _M0FP315white_2dbear2337moonrbd4math8identity();
  if (js.len === 0) {
    const idx = bodies.len;
    const _bind$9 = _M0DTP315white_2dbear2337moonrbd5model9JointType5Fixed__;
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(bodies, new _M0TP315white_2dbear2337moonrbd5model4Body(body_name, parent, _bind$9, rel_from_parent_joint, body_inertia));
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(limits, _M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded());
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(dynamics, _M0MP315white_2dbear2337moonrbd5model13JointDynamics4zeroN6recordS4484);
    _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(body_name, idx, _M0FP315white_2dbear2337moonrbd4math8identity(), 0));
    final_joint_idx = idx;
  } else {
    let cur_parent = parent;
    let prev_pos = _M0FP315white_2dbear2337moonrbd4math4zero();
    const _bind$9 = js.len;
    let _tmp$3 = 0;
    while (true) {
      const k = _tmp$3;
      if (k < _bind$9) {
        if (k < 0 || k >= js.len) {
          $panic();
        }
        const raw_j = js.buf[k];
        const is_free_tag = raw_j.name === "freejoint";
        let rj;
        if (is_free_tag) {
          rj = raw_j;
        } else {
          const _bind$10 = _M0FP315white_2dbear2337moonrbd6parser13resolve__node(raw_j, "joint", active_class, classes);
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            rj = _ok._0;
          } else {
            return _bind$10;
          }
        }
        const kind = is_free_tag ? "free" : _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(rj.attrs, "type"), "hinge");
        let jpos;
        if (is_free_tag) {
          jpos = _M0FP315white_2dbear2337moonrbd4math4zero();
        } else {
          const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(rj, "pos", _M0FP315white_2dbear2337moonrbd4math4zero());
          if (_bind$10.$tag === 1) {
            const _ok = _bind$10;
            jpos = _ok._0;
          } else {
            return _bind$10;
          }
        }
        let jtype;
        switch (kind) {
          case "free": {
            if (cur_parent === -1 && js.len === 1) {
              jtype = _M0DTP315white_2dbear2337moonrbd5model9JointType9FreeFlyer__;
            } else {
              const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(rj, "type", "free joint must be sole joint at world root");
              if (_bind$10.$tag === 1) {
                const _ok = _bind$10;
                jtype = _ok._0;
              } else {
                return _bind$10;
              }
            }
            break;
          }
          case "hinge": {
            const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(rj, "axis", _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1));
            let axis;
            if (_bind$10.$tag === 1) {
              const _ok = _bind$10;
              axis = _ok._0;
            } else {
              return _bind$10;
            }
            let _tmp$4;
            let _try_err;
            _L: {
              _L$2: {
                const _bind$11 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(axis);
                if (_bind$11.$tag === 1) {
                  const _ok = _bind$11;
                  _tmp$4 = _ok._0;
                } else {
                  const _err = _bind$11;
                  _try_err = _err._0;
                  break _L$2;
                }
                break _L;
              }
              const _bind$11 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(rj, "axis", "zero axis");
              if (_bind$11.$tag === 1) {
                const _ok = _bind$11;
                _tmp$4 = _ok._0;
              } else {
                return _bind$11;
              }
            }
            jtype = new _M0DTP315white_2dbear2337moonrbd5model9JointType8Revolute(_tmp$4);
            break;
          }
          case "slide": {
            const _bind$11 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(rj, "axis", _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, 1));
            let axis$2;
            if (_bind$11.$tag === 1) {
              const _ok = _bind$11;
              axis$2 = _ok._0;
            } else {
              return _bind$11;
            }
            let _tmp$5;
            let _try_err$2;
            _L$2: {
              _L$3: {
                const _bind$12 = _M0MP315white_2dbear2337moonrbd4math4Vec34unit(axis$2);
                if (_bind$12.$tag === 1) {
                  const _ok = _bind$12;
                  _tmp$5 = _ok._0;
                } else {
                  const _err = _bind$12;
                  _try_err$2 = _err._0;
                  break _L$3;
                }
                break _L$2;
              }
              const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(rj, "axis", "zero axis");
              if (_bind$12.$tag === 1) {
                const _ok = _bind$12;
                _tmp$5 = _ok._0;
              } else {
                return _bind$12;
              }
            }
            jtype = new _M0DTP315white_2dbear2337moonrbd5model9JointType9Prismatic(_tmp$5);
            break;
          }
          case "ball": {
            jtype = _M0DTP315white_2dbear2337moonrbd5model9JointType9Spherical__;
            break;
          }
          default: {
            const _bind$12 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(rj, "type", `unsupported MJCF joint type ${kind}`);
            if (_bind$12.$tag === 1) {
              const _ok = _bind$12;
              jtype = _ok._0;
            } else {
              return _bind$12;
            }
          }
        }
        let _bind$13;
        if (is_free_tag) {
          _bind$13 = { _0: _M0MP315white_2dbear2337moonrbd5model10JointLimit9unbounded(), _1: _M0MP315white_2dbear2337moonrbd5model13JointDynamics4zeroN6recordS4484 };
        } else {
          const _bind$14 = _M0FP315white_2dbear2337moonrbd6parser22parse__mj__joint__meta(rj, kind, comp);
          if (_bind$14.$tag === 1) {
            const _ok = _bind$14;
            _bind$13 = _ok._0;
          } else {
            return _bind$14;
          }
        }
        const _jlim = _bind$13._0;
        const _jdyn = _bind$13._1;
        const is_last = k === (js.len - 1 | 0);
        const placement = k === 0 ? _M0MP315white_2dbear2337moonrbd4math3SE37compose(rel_from_parent_joint, new _M0TP315white_2dbear2337moonrbd4math3SE3(jpos, _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022)) : new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0MP315white_2dbear2337moonrbd4math4Vec35minus(jpos, prev_pos), _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022);
        const node_name = is_last ? body_name : `${body_name}__j${_M0MPC13int3Int18to__string_2einner(k, 10)}`;
        const this_shift_inv = new _M0TP315white_2dbear2337moonrbd4math3SE3(_M0MP315white_2dbear2337moonrbd4math4Vec33neg(jpos), _M0MP315white_2dbear2337moonrbd4math4Quat8identityN6recordS4022);
        const node_inertia = is_last ? _M0MP315white_2dbear2337moonrbd4math3SE312act__inertia(this_shift_inv, body_inertia) : _M0FP315white_2dbear2337moonrbd4math8massless();
        const idx = bodies.len;
        const _bind$14 = cur_parent;
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(bodies, new _M0TP315white_2dbear2337moonrbd5model4Body(node_name, _bind$14, jtype, placement, node_inertia));
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(limits, _jlim);
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(dynamics, _jdyn);
        const _bind$15 = _M0MPB3Map3getGssE(rj.attrs, "name");
        if (_bind$15 === undefined) {
        } else {
          const _Some = _bind$15;
          const _jname = _Some;
          _M0MPB3Map3setGsiE(joint_map, _jname, idx);
          if (!(_jname === node_name)) {
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(_jname, idx, _M0FP315white_2dbear2337moonrbd4math8identity(), 1));
          }
        }
        if (is_last) {
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(body_name, idx, this_shift_inv, 0));
          final_joint_idx = idx;
          shift_inv = this_shift_inv;
        }
        cur_parent = idx;
        prev_pos = jpos;
        _tmp$3 = k + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const _bind$9 = local_geoms.len;
  const _bind$10 = local_geoms.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$9) {
      const entry = _bind$10[_];
      const _rg = entry._0;
      const _shape = entry._1;
      const _gpose = entry._2;
      const fallback = `${body_name}_geom_${_M0MPC13int3Int18to__string_2einner(auto_geom_id.val, 10)}`;
      auto_geom_id.val = auto_geom_id.val + 1 | 0;
      const _bind$11 = _M0FP315white_2dbear2337moonrbd6parser23parse__mj__geom__object(_rg, fallback, final_joint_idx, shift_inv, _shape, _gpose);
      let _tmp$4;
      if (_bind$11.$tag === 1) {
        const _ok = _bind$11;
        _tmp$4 = _ok._0;
      } else {
        return _bind$11;
      }
      _M0MPC15array5Array4pushGRPB5ArrayGdEE(geoms, _tmp$4);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$11 = n.children;
  const _bind$12 = _bind$11.len;
  const _bind$13 = _bind$11.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$12) {
      const c = _bind$13[_];
      if (c.name === "site") {
        const _bind$14 = _M0FP315white_2dbear2337moonrbd6parser13resolve__node(c, "site", active_class, classes);
        let rs;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          rs = _ok._0;
        } else {
          return _bind$14;
        }
        const sname = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(rs.attrs, "name"), `${body_name}_site_${_M0MPC13int3Int18to__string_2einner(frames.len, 10)}`);
        const _tmp$5 = final_joint_idx;
        const _tmp$6 = shift_inv;
        const _bind$15 = _M0FP315white_2dbear2337moonrbd6parser8mj__pose(rs, comp);
        let _tmp$7;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _tmp$7 = _ok._0;
        } else {
          return _bind$15;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(sname, _tmp$5, _M0MP315white_2dbear2337moonrbd4math3SE37compose(_tmp$6, _tmp$7), 3));
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$14 = n.children;
  const _bind$15 = _bind$14.len;
  const _bind$16 = _bind$14.buf;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$15) {
      const c = _bind$16[_];
      if (c.name === "body") {
        const _bind$17 = _M0FP315white_2dbear2337moonrbd6parser13compile__mjcfN5visitS6952(_env, c, final_joint_idx, body_world, shift_inv, active_class);
        if (_bind$17.$tag === 1) {
          const _ok = _bind$17;
          _ok._0;
        } else {
          return _bind$17;
        }
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRPC15error5ErrorE2Ok(undefined);
}
function _M0FP315white_2dbear2337moonrbd6parser13compile__mjcf(root) {
  const _bind = root.children;
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const child = _bind$3[_];
      _L: {
        _L$2: {
          const _bind$4 = child.name;
          switch (_bind$4) {
            case "tendon": {
              break _L$2;
            }
            case "flexcomp": {
              break _L$2;
            }
            case "equality": {
              break _L$2;
            }
          }
          break _L;
        }
        const _bind$4 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(child, "", `unsupported MJCF section ${child.name}`);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = _M0FP315white_2dbear2337moonrbd6parser19parse__mj__compiler(root);
  let comp;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    comp = _ok._0;
  } else {
    return _bind$4;
  }
  let gravity = _M0FP315white_2dbear2337moonrbd4math3vec(0, 0, -9.81);
  let timestep = 0.002;
  const _bind$5 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(root, "option");
  if (_bind$5 === undefined) {
  } else {
    const _Some = _bind$5;
    const _opt = _Some;
    const _bind$6 = _M0MP315white_2dbear2337moonrbd6parser4Node13optional__vec(_opt, "gravity", gravity);
    let _tmp$2;
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _tmp$2 = _ok._0;
    } else {
      return _bind$6;
    }
    gravity = _tmp$2;
    const _bind$7 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(_opt, "timestep", timestep);
    let _tmp$3;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$3 = _ok._0;
    } else {
      return _bind$7;
    }
    timestep = _tmp$3;
  }
  const _bind$6 = [];
  const classes = _M0MPB3Map3MapGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(new _M0TPB9ArrayViewGUsRP315white_2dbear2337moonrbd6parser14MjDefaultClassEE(_bind$6, 0, 0), undefined);
  const base_cls = _M0MP315white_2dbear2337moonrbd6parser14MjDefaultClass5empty();
  _M0MPB3Map3setGsRP315white_2dbear2337moonrbd6parser14MjDefaultClassE(classes, "main", base_cls);
  const _bind$7 = root.children;
  const _bind$8 = _bind$7.len;
  const _bind$9 = _bind$7.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$8) {
      const child = _bind$9[_];
      if (child.name === "default") {
        const _bind$10 = _M0FP315white_2dbear2337moonrbd6parser17collect__defaults(child, base_cls, classes);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          return _bind$10;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$10 = _M0MP315white_2dbear2337moonrbd6parser4Node4need(root, "worldbody");
  let world;
  if (_bind$10.$tag === 1) {
    const _ok = _bind$10;
    world = _ok._0;
  } else {
    return _bind$10;
  }
  const bodies = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model4BodyE([], 0);
  const limits = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model10JointLimitE([], 0);
  const dynamics = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE([], 0);
  const frames = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model5FrameE([], 0);
  const geoms = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model14GeometryObjectE([], 0);
  const _bind$11 = [];
  const joint_map = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$11, 0, 0), undefined);
  const auto_geom_id = new _M0TPB8MutLocalGiE(0);
  const auto_body_id = new _M0TPB8MutLocalGiE(0);
  const _bind$12 = world.children;
  const _bind$13 = _bind$12.len;
  const _bind$14 = _bind$12.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$13) {
      const child = _bind$14[_];
      if (child.name === "geom") {
        const _bind$15 = _M0FP315white_2dbear2337moonrbd6parser13resolve__node(child, "geom", "main", classes);
        let rg;
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          rg = _ok._0;
        } else {
          return _bind$15;
        }
        const _bind$16 = _M0FP315white_2dbear2337moonrbd6parser33parse__mj__geom__shape__and__pose(rg, comp);
        let _bind$17;
        if (_bind$16.$tag === 1) {
          const _ok = _bind$16;
          _bind$17 = _ok._0;
        } else {
          return _bind$16;
        }
        const _shape = _bind$17._0;
        const _pose = _bind$17._1;
        const fallback = `world_geom_${_M0MPC13int3Int18to__string_2einner(auto_geom_id.val, 10)}`;
        auto_geom_id.val = auto_geom_id.val + 1 | 0;
        const _bind$18 = _M0FP315white_2dbear2337moonrbd6parser23parse__mj__geom__object(rg, fallback, -1, _M0FP315white_2dbear2337moonrbd4math8identity(), _shape, _pose);
        let _tmp$4;
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _tmp$4 = _ok._0;
        } else {
          return _bind$18;
        }
        _M0MPC15array5Array4pushGRPB5ArrayGdEE(geoms, _tmp$4);
      } else {
        if (child.name === "site") {
          const _bind$15 = _M0FP315white_2dbear2337moonrbd6parser13resolve__node(child, "site", "main", classes);
          let rs;
          if (_bind$15.$tag === 1) {
            const _ok = _bind$15;
            rs = _ok._0;
          } else {
            return _bind$15;
          }
          const sname = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(rs.attrs, "name"), `world_site_${_M0MPC13int3Int18to__string_2einner(frames.len, 10)}`);
          const _bind$16 = _M0FP315white_2dbear2337moonrbd6parser8mj__pose(rs, comp);
          let _tmp$4;
          if (_bind$16.$tag === 1) {
            const _ok = _bind$16;
            _tmp$4 = _ok._0;
          } else {
            return _bind$16;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(frames, new _M0TP315white_2dbear2337moonrbd5model5Frame(sname, -1, _tmp$4, 3));
        }
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _env = { _0: comp, _1: classes, _2: bodies, _3: limits, _4: dynamics, _5: frames, _6: geoms, _7: joint_map, _8: auto_geom_id, _9: auto_body_id };
  const _bind$15 = world.children;
  const _bind$16 = _bind$15.len;
  const _bind$17 = _bind$15.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$16) {
      const c = _bind$17[_];
      if (c.name === "body") {
        const _bind$18 = _M0FP315white_2dbear2337moonrbd6parser13compile__mjcfN5visitS6952(_env, c, -1, _M0FP315white_2dbear2337moonrbd4math8identity(), _M0FP315white_2dbear2337moonrbd4math8identity(), "main");
        if (_bind$18.$tag === 1) {
          const _ok = _bind$18;
          _ok._0;
        } else {
          return _bind$18;
        }
      }
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!(bodies.len === 0)) {
    const actuators = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model12ActuatorSpecE([], 0);
    const _bind$18 = _M0MP315white_2dbear2337moonrbd6parser4Node5child(root, "actuator");
    if (_bind$18 === undefined) {
    } else {
      const _Some = _bind$18;
      const _act_root = _Some;
      const _bind$19 = _act_root.children;
      const _bind$20 = _bind$19.len;
      const _bind$21 = _bind$19.buf;
      let _tmp$5 = 0;
      while (true) {
        const _ = _tmp$5;
        if (_ < _bind$20) {
          const a = _bind$21[_];
          const tag = a.name;
          _L: {
            _L$2: {
              switch (tag) {
                case "motor": {
                  break _L$2;
                }
                case "position": {
                  break _L$2;
                }
                case "velocity": {
                  break _L$2;
                }
                case "general": {
                  break _L$2;
                }
                default: {
                  const _bind$22 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGuE(a, "", `unsupported MJCF actuator type ${tag}`);
                  if (_bind$22.$tag === 1) {
                    const _ok = _bind$22;
                    _ok._0;
                  } else {
                    return _bind$22;
                  }
                }
              }
              break _L;
            }
            const _bind$22 = _M0FP315white_2dbear2337moonrbd6parser13resolve__node(a, tag, "main", classes);
            let ra;
            if (_bind$22.$tag === 1) {
              const _ok = _bind$22;
              ra = _ok._0;
            } else {
              return _bind$22;
            }
            const _bind$23 = _M0MP315white_2dbear2337moonrbd6parser4Node4attr(ra, "joint");
            let jname;
            if (_bind$23.$tag === 1) {
              const _ok = _bind$23;
              jname = _ok._0;
            } else {
              return _bind$23;
            }
            const _bind$24 = _M0MPB3Map3getGsiE(joint_map, jname);
            let jidx;
            if (_bind$24 === undefined) {
              const _bind$25 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGiE(ra, "joint", `unknown actuator target joint ${jname}`);
              if (_bind$25.$tag === 1) {
                const _ok = _bind$25;
                jidx = _ok._0;
              } else {
                return _bind$25;
              }
            } else {
              const _Some$2 = _bind$24;
              jidx = _Some$2;
            }
            const aname = _M0MPC16option6Option10unwrap__orGsE(_M0MPB3Map3getGssE(ra.attrs, "name"), `${tag}_${_M0MPC13int3Int18to__string_2einner(actuators.len, 10)}`);
            let gear;
            if (_M0MPB3Map8containsGssE(ra.attrs, "gear")) {
              const _bind$25 = _M0MP315white_2dbear2337moonrbd6parser4Node12any__numbers(ra, "gear");
              let gvals;
              if (_bind$25.$tag === 1) {
                const _ok = _bind$25;
                gvals = _ok._0;
              } else {
                return _bind$25;
              }
              if (gvals.len >= 1) {
                if (0 >= gvals.len) {
                  $panic();
                }
                gear = gvals.buf[0];
              } else {
                const _bind$26 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGdE(ra, "gear", "expected gear value");
                if (_bind$26.$tag === 1) {
                  const _ok = _bind$26;
                  gear = _ok._0;
                } else {
                  return _bind$26;
                }
              }
            } else {
              gear = 1;
            }
            let ctrl_range;
            if (_M0MPB3Map8containsGssE(ra.attrs, "ctrlrange")) {
              const _bind$25 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(ra, "ctrlrange", 2);
              let cr;
              if (_bind$25.$tag === 1) {
                const _ok = _bind$25;
                cr = _ok._0;
              } else {
                return _bind$25;
              }
              if (0 >= cr.len) {
                $panic();
              }
              const _tmp$6 = cr.buf[0];
              if (1 >= cr.len) {
                $panic();
              }
              if (_tmp$6 <= cr.buf[1]) {
                if (0 >= cr.len) {
                  $panic();
                }
                const _tmp$7 = cr.buf[0];
                if (1 >= cr.len) {
                  $panic();
                }
                ctrl_range = { _0: _tmp$7, _1: cr.buf[1] };
              } else {
                const _bind$26 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGORP315white_2dbear2337moonrbd4math7InertiaE(ra, "ctrlrange", "lower ctrlrange exceeds upper");
                if (_bind$26.$tag === 1) {
                  const _ok = _bind$26;
                  ctrl_range = _ok._0;
                } else {
                  return _bind$26;
                }
              }
            } else {
              ctrl_range = undefined;
            }
            let force_range;
            if (_M0MPB3Map8containsGssE(ra.attrs, "forcerange")) {
              const _bind$25 = _M0MP315white_2dbear2337moonrbd6parser4Node7numbers(ra, "forcerange", 2);
              let fr;
              if (_bind$25.$tag === 1) {
                const _ok = _bind$25;
                fr = _ok._0;
              } else {
                return _bind$25;
              }
              if (0 >= fr.len) {
                $panic();
              }
              const _tmp$6 = fr.buf[0];
              if (1 >= fr.len) {
                $panic();
              }
              if (_tmp$6 <= fr.buf[1]) {
                if (0 >= fr.len) {
                  $panic();
                }
                const _tmp$7 = fr.buf[0];
                if (1 >= fr.len) {
                  $panic();
                }
                force_range = { _0: _tmp$7, _1: fr.buf[1] };
              } else {
                const _bind$26 = _M0MP315white_2dbear2337moonrbd6parser4Node3badGORP315white_2dbear2337moonrbd4math7InertiaE(ra, "forcerange", "lower forcerange exceeds upper");
                if (_bind$26.$tag === 1) {
                  const _ok = _bind$26;
                  force_range = _ok._0;
                } else {
                  return _bind$26;
                }
              }
            } else {
              force_range = undefined;
            }
            let kind;
            switch (tag) {
              case "motor": {
                kind = _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind5Motor__;
                break;
              }
              case "position": {
                const _bind$25 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(ra, "kp", 1);
                let _tmp$6;
                if (_bind$25.$tag === 1) {
                  const _ok = _bind$25;
                  _tmp$6 = _ok._0;
                } else {
                  return _bind$25;
                }
                const _tmp$7 = _tmp$6;
                const _bind$26 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(ra, "kv", 0);
                let _tmp$8;
                if (_bind$26.$tag === 1) {
                  const _ok = _bind$26;
                  _tmp$8 = _ok._0;
                } else {
                  return _bind$26;
                }
                kind = new _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind8Position(_tmp$7, _tmp$8);
                break;
              }
              case "velocity": {
                const _bind$27 = _M0MP315white_2dbear2337moonrbd6parser4Node16optional__scalar(ra, "kv", 1);
                let _tmp$9;
                if (_bind$27.$tag === 1) {
                  const _ok = _bind$27;
                  _tmp$9 = _ok._0;
                } else {
                  return _bind$27;
                }
                kind = new _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind8Velocity(_tmp$9);
                break;
              }
              default: {
                kind = _M0DTP315white_2dbear2337moonrbd5model12ActuatorKind7General__;
              }
            }
            _M0MPC15array5Array4pushGRPB5ArrayGdEE(actuators, new _M0TP315white_2dbear2337moonrbd5model12ActuatorSpec(aname, jidx, kind, gear, ctrl_range, force_range));
          }
          _tmp$5 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return _M0FP315white_2dbear2337moonrbd5model19build__full_2einner(bodies, frames, limits, dynamics, geoms, actuators, gravity, timestep);
  } else {
    return _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(world, "body", "missing body");
  }
}
function _M0FP315white_2dbear2337moonrbd6parser11parse__mjcf(source) {
  const _bind = _M0FP315white_2dbear2337moonrbd6parser10parse__xml(source);
  let root;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    root = _ok._0;
  } else {
    return _bind;
  }
  return root.name === "mujoco" ? _M0FP315white_2dbear2337moonrbd6parser13compile__mjcf(root) : _M0MP315white_2dbear2337moonrbd6parser4Node3badGRP315white_2dbear2337moonrbd4math7InertiaE(root, "", "expected mujoco");
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge11j__num__arr(a) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  const _bind = a.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      if (i < 0 || i >= a.len) {
        $panic();
      }
      const _p = String(a.buf[i]);
      sb.val = `${sb.val}${_p}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  return sb.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(v) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, v.x);
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, v.y);
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, v.z);
  const _p$4 = "]";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  return _string_builder.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge7j__quat(q) {
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "[";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, q.x);
  const _p$2 = ",";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, q.y);
  const _p$3 = ",";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, q.z);
  const _p$4 = ",";
  _string_builder.val = `${_string_builder.val}${_p$4}`;
  _M0MPB13StringBuilder13write__objectGdE(_string_builder, q.w);
  const _p$5 = "]";
  _string_builder.val = `${_string_builder.val}${_p$5}`;
  return _string_builder.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge16serialize__geoms(m, d) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  let count = 0;
  const _bind = m.geoms;
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const g = _bind[_];
      _L: {
        const _bind$3 = g.role;
        if (_bind$3 === 1) {
          break _L;
        }
        if (count > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        count = count + 1 | 0;
        let pose;
        if (g.parent_joint < 0) {
          pose = g.placement;
        } else {
          const _bind$4 = d.world;
          const _bind$5 = g.parent_joint;
          if (_bind$5 < 0 || _bind$5 >= _bind$4.len) {
            $panic();
          }
          pose = _M0MP315white_2dbear2337moonrbd4math3SE37compose(_bind$4.buf[_bind$5], g.placement);
        }
        let shape_kind;
        let dims;
        _L$2: {
          const _bind$4 = g.shape;
          switch (_bind$4.$tag) {
            case 2: {
              const _Box = _bind$4;
              const _h = _Box._0;
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "[";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder, _h.x);
              const _p$2 = ",";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder, _h.y);
              const _p$3 = ",";
              _string_builder.val = `${_string_builder.val}${_p$3}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder, _h.z);
              const _p$4 = "]";
              _string_builder.val = `${_string_builder.val}${_p$4}`;
              shape_kind = "box";
              dims = _string_builder.val;
              break _L$2;
            }
            case 1: {
              const _Sphere = _bind$4;
              const _r = _Sphere._0;
              const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$5 = "[";
              _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, _r);
              const _p$6 = "]";
              _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
              shape_kind = "sphere";
              dims = _string_builder$2.val;
              break _L$2;
            }
            case 4: {
              const _Cylinder = _bind$4;
              const _r$2 = _Cylinder._0;
              const _hl = _Cylinder._1;
              const _string_builder$3 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$7 = "[";
              _string_builder$3.val = `${_string_builder$3.val}${_p$7}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, _r$2);
              const _p$8 = ",";
              _string_builder$3.val = `${_string_builder$3.val}${_p$8}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$3, _hl);
              const _p$9 = "]";
              _string_builder$3.val = `${_string_builder$3.val}${_p$9}`;
              shape_kind = "cylinder";
              dims = _string_builder$3.val;
              break _L$2;
            }
            case 3: {
              const _Capsule = _bind$4;
              const _r$3 = _Capsule._0;
              const _hl$2 = _Capsule._1;
              const _string_builder$4 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$10 = "[";
              _string_builder$4.val = `${_string_builder$4.val}${_p$10}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, _r$3);
              const _p$11 = ",";
              _string_builder$4.val = `${_string_builder$4.val}${_p$11}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$4, _hl$2);
              const _p$12 = "]";
              _string_builder$4.val = `${_string_builder$4.val}${_p$12}`;
              shape_kind = "capsule";
              dims = _string_builder$4.val;
              break _L$2;
            }
            case 0: {
              const _Plane = _bind$4;
              const _n = _Plane._0;
              const _string_builder$5 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$13 = "[";
              _string_builder$5.val = `${_string_builder$5.val}${_p$13}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, _n.x);
              const _p$14 = ",";
              _string_builder$5.val = `${_string_builder$5.val}${_p$14}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, _n.y);
              const _p$15 = ",";
              _string_builder$5.val = `${_string_builder$5.val}${_p$15}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$5, _n.z);
              const _p$16 = "]";
              _string_builder$5.val = `${_string_builder$5.val}${_p$16}`;
              shape_kind = "plane";
              dims = _string_builder$5.val;
              break _L$2;
            }
            case 5: {
              const _Ellipsoid = _bind$4;
              const _e = _Ellipsoid._0;
              const _string_builder$6 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$17 = "[";
              _string_builder$6.val = `${_string_builder$6.val}${_p$17}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, _e.x);
              const _p$18 = ",";
              _string_builder$6.val = `${_string_builder$6.val}${_p$18}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, _e.y);
              const _p$19 = ",";
              _string_builder$6.val = `${_string_builder$6.val}${_p$19}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$6, _e.z);
              const _p$20 = "]";
              _string_builder$6.val = `${_string_builder$6.val}${_p$20}`;
              shape_kind = "ellipsoid";
              dims = _string_builder$6.val;
              break _L$2;
            }
            default: {
              const _Mesh = _bind$4;
              const _s = _Mesh._1;
              const _string_builder$7 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p$21 = "[";
              _string_builder$7.val = `${_string_builder$7.val}${_p$21}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$7, _s.x * 0.05);
              const _p$22 = ",";
              _string_builder$7.val = `${_string_builder$7.val}${_p$22}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$7, _s.y * 0.05);
              const _p$23 = ",";
              _string_builder$7.val = `${_string_builder$7.val}${_p$23}`;
              _M0MPB13StringBuilder13write__objectGdE(_string_builder$7, _s.z * 0.05);
              const _p$24 = "]";
              _string_builder$7.val = `${_string_builder$7.val}${_p$24}`;
              shape_kind = "box";
              dims = _string_builder$7.val;
              break _L$2;
            }
          }
        }
        const _bind$4 = g.rgba;
        const _cr = _bind$4._0;
        const _cg = _bind$4._1;
        const _cb = _bind$4._2;
        const _ca = _bind$4._3;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "{\"name\":\"";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, g.name);
        const _p$2 = "\",\"shape\":\"";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, shape_kind);
        const _p$3 = "\",\"dims\":";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, dims);
        const _p$4 = ",\"pos\":";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(pose.p));
        const _p$5 = ",\"quat\":";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__quat(pose.r));
        const _p$6 = ",\"rgba\":[";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, _cr);
        const _p$7 = ",";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, _cg);
        const _p$8 = ",";
        _string_builder.val = `${_string_builder.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, _cb);
        const _p$9 = ",";
        _string_builder.val = `${_string_builder.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, _ca);
        const _p$10 = "]}";
        _string_builder.val = `${_string_builder.val}${_p$10}`;
        const _p$11 = _string_builder.val;
        sb.val = `${sb.val}${_p$11}`;
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  return sb.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge16contact__summary(modes) {
  let active = 0;
  let slipping = false;
  const _bind = modes.len;
  const _bind$2 = modes.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const mode = _bind$2[_];
      _L: {
        if (mode === 0) {
          break _L;
        }
        active = active + 1 | 0;
        if (mode === 2) {
          slipping = true;
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const label = slipping ? "Slip" : active > 0 ? "Stick" : "Separate";
  return { _0: label, _1: active };
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge19serialize__contacts(contacts, sol, dt) {
  const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 91);
  const _bind = contacts.len;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      if (i > 0) {
        _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
      }
      if (i < 0 || i >= contacts.len) {
        $panic();
      }
      const c = contacts.buf[i];
      const _bind$2 = sol.impulses;
      if (i < 0 || i >= _bind$2.len) {
        $panic();
      }
      const imp = _bind$2.buf[i];
      const fw = _M0MP315white_2dbear2337moonrbd4math4Vec35scale(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec34plus(_M0MP315white_2dbear2337moonrbd4math4Vec35scale(c.tangent1, imp.x), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(c.tangent2, imp.y)), _M0MP315white_2dbear2337moonrbd4math4Vec35scale(c.normal, imp.z)), 1 / dt);
      const _bind$3 = sol.modes;
      if (i < 0 || i >= _bind$3.len) {
        $panic();
      }
      const mode = _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(_bind$3.buf[i]);
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "{\"pos\":";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(c.point));
      const _p$2 = ",\"normal\":";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(c.normal));
      const _p$3 = ",\"t1\":";
      _string_builder.val = `${_string_builder.val}${_p$3}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(c.tangent1));
      const _p$4 = ",\"t2\":";
      _string_builder.val = `${_string_builder.val}${_p$4}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(c.tangent2));
      const _p$5 = ",\"force\":";
      _string_builder.val = `${_string_builder.val}${_p$5}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(fw));
      const _p$6 = ",\"fn\":";
      _string_builder.val = `${_string_builder.val}${_p$6}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, imp.z / dt);
      const _p$7 = ",\"ft\":";
      _string_builder.val = `${_string_builder.val}${_p$7}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, Math.sqrt(imp.x * imp.x + imp.y * imp.y) / dt);
      const _p$8 = ",\"mu\":";
      _string_builder.val = `${_string_builder.val}${_p$8}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, c.mu);
      const _p$9 = ",\"phi\":";
      _string_builder.val = `${_string_builder.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGdE(_string_builder, c.signed_distance);
      const _p$10 = ",\"mode\":\"";
      _string_builder.val = `${_string_builder.val}${_p$10}`;
      _M0MPB13StringBuilder13write__objectGsE(_string_builder, mode);
      const _p$11 = "\"}";
      _string_builder.val = `${_string_builder.val}${_p$11}`;
      const _p$12 = _string_builder.val;
      sb.val = `${sb.val}${_p$12}`;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0IPB13StringBuilderPB6Logger11write__char(sb, 93);
  return sb.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge25override__model__friction(m, mu) {
  const _p = m.joints;
  const _p$2 = _p.length;
  let bodies;
  if (_p$2 <= 0) {
    bodies = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model4BodyE([], 0);
  } else {
    const _p$3 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$2);
    let _tmp = 0;
    while (true) {
      const _p$4 = _tmp;
      if (_p$4 < _p$2) {
        const _p$5 = m.joints;
        const _p$6 = (_p$4 >>> 0 < _p$5.length ? _p$5[_p$4] : $oob()).body;
        _p$3.buf[_p$4] = _p$6;
        _tmp = _p$4 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    bodies = _p$3;
  }
  const _p$3 = m.geoms;
  const _p$4 = _p$3.length;
  let geoms;
  if (_p$4 <= 0) {
    geoms = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model14GeometryObjectE([], 0);
  } else {
    const _p$5 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$4);
    let _tmp = 0;
    while (true) {
      const _p$6 = _tmp;
      if (_p$6 < _p$4) {
        const _p$7 = m.geoms;
        const _p$8 = _p$6 >>> 0 < _p$7.length ? _p$7[_p$6] : $oob();
        const _p$9 = _p$8.material;
        const _p$10 = new _M0TP315white_2dbear2337moonrbd5model15ContactMaterial(_M0FP315white_2dbear2337moonrbd4math3vec(mu, _p$8.material.friction.y, _p$8.material.friction.z), _p$9.condim, _p$9.contype, _p$9.conaffinity, _p$9.solref, _p$9.solimp);
        const _p$11 = new _M0TP315white_2dbear2337moonrbd5model14GeometryObject(_p$8.name, _p$8.parent_joint, _p$8.placement, _p$8.shape, _p$8.role, _p$10, _p$8.rgba);
        _p$5.buf[_p$6] = _p$11;
        _tmp = _p$6 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    geoms = _p$5;
  }
  const _p$5 = m.frames;
  const _p$6 = _p$5.length;
  let _tmp;
  if (_p$6 <= 0) {
    _tmp = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model5FrameE([], 0);
  } else {
    const _p$7 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$6);
    let _tmp$2 = 0;
    while (true) {
      const _p$8 = _tmp$2;
      if (_p$8 < _p$6) {
        const _p$9 = m.frames;
        const _p$10 = _p$8 >>> 0 < _p$9.length ? _p$9[_p$8] : $oob();
        _p$7.buf[_p$8] = _p$10;
        _tmp$2 = _p$8 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp = _p$7;
  }
  const _tmp$2 = _tmp;
  const _p$7 = m.limits;
  const _p$8 = _p$7.length;
  let _tmp$3;
  if (_p$8 <= 0) {
    _tmp$3 = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model10JointLimitE([], 0);
  } else {
    const _p$9 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$8);
    let _tmp$4 = 0;
    while (true) {
      const _p$10 = _tmp$4;
      if (_p$10 < _p$8) {
        const _p$11 = m.limits;
        const _p$12 = _p$10 >>> 0 < _p$11.length ? _p$11[_p$10] : $oob();
        _p$9.buf[_p$10] = _p$12;
        _tmp$4 = _p$10 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp$3 = _p$9;
  }
  const _tmp$4 = _tmp$3;
  const _p$9 = m.dynamics;
  const _p$10 = _p$9.length;
  let _tmp$5;
  if (_p$10 <= 0) {
    _tmp$5 = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model13JointDynamicsE([], 0);
  } else {
    const _p$11 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$10);
    let _tmp$6 = 0;
    while (true) {
      const _p$12 = _tmp$6;
      if (_p$12 < _p$10) {
        const _p$13 = m.dynamics;
        const _p$14 = _p$12 >>> 0 < _p$13.length ? _p$13[_p$12] : $oob();
        _p$11.buf[_p$12] = _p$14;
        _tmp$6 = _p$12 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp$5 = _p$11;
  }
  const _tmp$6 = _tmp$5;
  const _p$11 = m.actuators;
  const _p$12 = _p$11.length;
  let _tmp$7;
  if (_p$12 <= 0) {
    _tmp$7 = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5model12ActuatorSpecE([], 0);
  } else {
    const _p$13 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(_p$12);
    let _tmp$8 = 0;
    while (true) {
      const _p$14 = _tmp$8;
      if (_p$14 < _p$12) {
        const _p$15 = m.actuators;
        const _p$16 = _p$14 >>> 0 < _p$15.length ? _p$15[_p$14] : $oob();
        _p$13.buf[_p$14] = _p$16;
        _tmp$8 = _p$14 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _tmp$7 = _p$13;
  }
  return _M0FP315white_2dbear2337moonrbd5model19build__full_2einner(bodies, _tmp$2, _tmp$4, _tmp$6, geoms, _tmp$7, m.gravity, 0.002);
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge26parse__double__array__json(raw) {
  let parsed;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(raw, 0, raw.length), 128, false, false);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        parsed = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return new _M0TPB5ArrayGdE([], 0);
  }
  if (parsed.$tag === 5) {
    const _Array = parsed;
    const _items = _Array._0;
    const out = new _M0TPB5ArrayGdE([], 0);
    const _bind = _items.len;
    const _bind$2 = _items.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const item = _bind$2[_];
        if (item.$tag === 3) {
          const _Number = item;
          const _x = _Number._0;
          _M0MPC15array5Array4pushGdE(out, _x);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return out;
  } else {
    return new _M0TPB5ArrayGdE([], 0);
  }
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge13franka__probe(q_json) {
  let _try_err;
  _L: {
    const _bind = _M0FP315white_2dbear2337moonrbd6parser19parse__urdf_2einner(_M0FP315white_2dbear2337moonrbd8fixtures19franka__panda__urdf, false);
    let m;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      m = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const d = _M0MP315white_2dbear2337moonrbd5model5Model4data(m);
    const parsed = _M0FP315white_2dbear2337moonrbd12demo__bridge26parse__double__array__json(q_json);
    const q = _M0MP315white_2dbear2337moonrbd5model5Model7neutral(m);
    const _p = parsed.len;
    const _p$2 = m.nq;
    const _bind$2 = _p < _p$2 ? _p : _p$2;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        if (i < 0 || i >= parsed.len) {
          $panic();
        }
        const _bind$3 = parsed.buf[i];
        if (i < 0 || i >= q.len) {
          $panic();
        }
        q.buf[i] = _bind$3;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const v = _M0MPC15array5Array4makeGdE(m.nv, 0);
    const a = _M0MPC15array5Array4makeGdE(m.nv, 0);
    const _bind$3 = _M0FP315white_2dbear2337moonrbd4algo12rnea_2einner(m, d, q, v, a, m.gravity, undefined);
    let tau_g;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      tau_g = _ok._0;
    } else {
      const _err = _bind$3;
      _try_err = _err._0;
      break _L;
    }
    const _bind$4 = _M0FP315white_2dbear2337moonrbd4algo16center__of__mass(m, d, q);
    let _bind$5;
    if (_bind$4.$tag === 1) {
      const _ok = _bind$4;
      _bind$5 = _ok._0;
    } else {
      const _err = _bind$4;
      _try_err = _err._0;
      break _L;
    }
    const _total_mass = _bind$5._0;
    const _com = _bind$5._1;
    const _bind$6 = _M0FP315white_2dbear2337moonrbd4algo25compute__joint__jacobians(m, d, q);
    if (_bind$6.$tag === 1) {
      const _ok = _bind$6;
      _ok._0;
    } else {
      const _err = _bind$6;
      _try_err = _err._0;
      break _L;
    }
    const _tmp$2 = _M0MP315white_2dbear2337moonrbd5model5Model11find__frame(m, "panda_tcp");
    const _p$3 = m.frames;
    const tcp_id = _M0MPC16option6Option10unwrap__orGiE(_tmp$2, _p$3.length - 1 | 0);
    const _bind$7 = d.frame_world;
    if (tcp_id < 0 || tcp_id >= _bind$7.len) {
      $panic();
    }
    const tcp_pose = _bind$7.buf[tcp_id];
    const _bind$8 = _M0FP315white_2dbear2337moonrbd4algo20get__frame__jacobian(m, d, tcp_id, 2);
    let j_lwa;
    if (_bind$8.$tag === 1) {
      const _ok = _bind$8;
      j_lwa = _ok._0;
    } else {
      const _err = _bind$8;
      _try_err = _err._0;
      break _L;
    }
    const _p$4 = _M0MPC15array5Array20unsafe__make__uninitGRP315white_2dbear2337moonrbd4math7InertiaE(3);
    let _tmp$3 = 0;
    while (true) {
      const _p$5 = _tmp$3;
      if (_p$5 < 3) {
        const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGdE(3);
        let _tmp$4 = 0;
        while (true) {
          const _p$7 = _tmp$4;
          if (_p$7 < 3) {
            let _p$8 = 0;
            let _tmp$5 = 0;
            while (true) {
              const _p$9 = _tmp$5;
              if (_p$9 < 7) {
                _p$8 = _p$8 + _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(j_lwa, _p$5, _p$9) * _M0MP315white_2dbear2337moonrbd4math8DenseMat2at(j_lwa, _p$7, _p$9);
                _tmp$5 = _p$9 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            const _p$9 = _p$8;
            _p$6.buf[_p$7] = _p$9;
            _tmp$4 = _p$7 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const _p$7 = _p$6;
        _p$4.buf[_p$5] = _p$7;
        _tmp$3 = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const rows = _p$4;
    if (0 >= rows.len) {
      $panic();
    }
    const _bind$9 = rows.buf[0];
    if (0 >= _bind$9.len) {
      $panic();
    }
    const _tmp$4 = _bind$9.buf[0];
    if (0 >= rows.len) {
      $panic();
    }
    const _bind$10 = rows.buf[0];
    if (1 >= _bind$10.len) {
      $panic();
    }
    const _tmp$5 = _bind$10.buf[1];
    if (0 >= rows.len) {
      $panic();
    }
    const _bind$11 = rows.buf[0];
    if (2 >= _bind$11.len) {
      $panic();
    }
    const _tmp$6 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$4, _tmp$5, _bind$11.buf[2]);
    if (1 >= rows.len) {
      $panic();
    }
    const _bind$12 = rows.buf[1];
    if (0 >= _bind$12.len) {
      $panic();
    }
    const _tmp$7 = _bind$12.buf[0];
    if (1 >= rows.len) {
      $panic();
    }
    const _bind$13 = rows.buf[1];
    if (1 >= _bind$13.len) {
      $panic();
    }
    const _tmp$8 = _bind$13.buf[1];
    if (1 >= rows.len) {
      $panic();
    }
    const _bind$14 = rows.buf[1];
    if (2 >= _bind$14.len) {
      $panic();
    }
    const _tmp$9 = _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$7, _tmp$8, _bind$14.buf[2]);
    if (2 >= rows.len) {
      $panic();
    }
    const _bind$15 = rows.buf[2];
    if (0 >= _bind$15.len) {
      $panic();
    }
    const _tmp$10 = _bind$15.buf[0];
    if (2 >= rows.len) {
      $panic();
    }
    const _bind$16 = rows.buf[2];
    if (1 >= _bind$16.len) {
      $panic();
    }
    const _tmp$11 = _bind$16.buf[1];
    if (2 >= rows.len) {
      $panic();
    }
    const _bind$17 = rows.buf[2];
    if (2 >= _bind$17.len) {
      $panic();
    }
    const jjt = new _M0TP315white_2dbear2337moonrbd4math4Mat3(_tmp$6, _tmp$9, _M0FP315white_2dbear2337moonrbd4math3vec(_tmp$10, _tmp$11, _bind$17.buf[2]));
    const _bind$18 = _M0MP315white_2dbear2337moonrbd4math4Mat322symmetric__eigenvalues(jjt);
    let eigs;
    if (_bind$18.$tag === 1) {
      const _ok = _bind$18;
      eigs = _ok._0;
    } else {
      const _err = _bind$18;
      _try_err = _err._0;
      break _L;
    }
    const s0 = Math.sqrt(_M0MPC16double6Double3max(eigs.x, 0));
    const s1 = Math.sqrt(_M0MPC16double6Double3max(eigs.y, 0));
    const s2 = Math.sqrt(_M0MPC16double6Double3max(eigs.z, 0));
    const manip = s0 * s1 * s2;
    const geoms = _M0FP315white_2dbear2337moonrbd12demo__bridge16serialize__geoms(m, d);
    const joint_pos = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(joint_pos, 91);
    const _p$5 = m.joints;
    const _bind$19 = _p$5.length;
    let _tmp$12 = 0;
    while (true) {
      const i = _tmp$12;
      if (i < _bind$19) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(joint_pos, 44);
        }
        const _bind$20 = d.world;
        if (i < 0 || i >= _bind$20.len) {
          $panic();
        }
        const _p$6 = _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(_bind$20.buf[i].p);
        joint_pos.val = `${joint_pos.val}${_p$6}`;
        _tmp$12 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(joint_pos, 93);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$6 = "{\"ok\":true,\"q\":";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge11j__num__arr(q));
    const _p$7 = ",\"tau_gravity\":";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge11j__num__arr(tau_g));
    const _p$8 = ",\"total_mass\":";
    _string_builder.val = `${_string_builder.val}${_p$8}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, _total_mass);
    const _p$9 = ",\"com\":";
    _string_builder.val = `${_string_builder.val}${_p$9}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(_com));
    const _p$10 = ",\"tcp_pos\":";
    _string_builder.val = `${_string_builder.val}${_p$10}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__vec3(tcp_pose.p));
    const _p$11 = ",\"tcp_quat\":";
    _string_builder.val = `${_string_builder.val}${_p$11}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0FP315white_2dbear2337moonrbd12demo__bridge7j__quat(tcp_pose.r));
    const _p$12 = ",\"singular_values\":[";
    _string_builder.val = `${_string_builder.val}${_p$12}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, s2);
    const _p$13 = ",";
    _string_builder.val = `${_string_builder.val}${_p$13}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, s1);
    const _p$14 = ",";
    _string_builder.val = `${_string_builder.val}${_p$14}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, s0);
    const _p$15 = "],\"manipulability\":";
    _string_builder.val = `${_string_builder.val}${_p$15}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, manip);
    const _p$16 = ",\"joint_positions\":";
    _string_builder.val = `${_string_builder.val}${_p$16}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, joint_pos.val);
    const _p$17 = ",\"geoms\":";
    _string_builder.val = `${_string_builder.val}${_p$17}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, geoms);
    const _p$18 = "}";
    _string_builder.val = `${_string_builder.val}${_p$18}`;
    return _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC15error5ErrorE(_string_builder, _try_err);
  const _p$2 = "\"}";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return _string_builder.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulate(mu, push_force, steps) {
  let _try_err;
  _L: {
    const _bind = _M0FP315white_2dbear2337moonrbd6parser11parse__mjcf(_M0FP315white_2dbear2337moonrbd8fixtures16push__cube__mjcf);
    let base_m;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      base_m = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const clamped_mu = _M0MPC16double6Double3min(_M0MPC16double6Double3max(mu, 0.05), 1.5);
    const _bind$2 = _M0FP315white_2dbear2337moonrbd12demo__bridge25override__model__friction(base_m, clamped_mu);
    let m;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      m = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const d = _M0MP315white_2dbear2337moonrbd5model5Model4data(m);
    const _p = steps > 20 ? steps : 20;
    const n_steps = _p < 180 ? _p : 180;
    let q = _M0MP315white_2dbear2337moonrbd5model5Model7neutral(m);
    const _bind$3 = q;
    if (0 >= _bind$3.len) {
      $panic();
    }
    _bind$3.buf[0] = 1.35;
    const _bind$4 = q;
    if (5 >= _bind$4.len) {
      $panic();
    }
    _bind$4.buf[5] = 0.015;
    let v = _M0MPC15array5Array4makeGdE(m.nv, 0);
    const cfg = _M0MP315white_2dbear2337moonrbd7contact10StepConfig15default_2einner(_M0MP315white_2dbear2337moonrbd7contact12SolverConfig7default(_M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulateN6constrS7298, _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulateN6constrS7299, _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulateN6constrS7300, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined), 0.002, 0.22, 1e-005, m.gravity, true);
    let prev_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
    const frames_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const events_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(frames_sb, 91);
    _M0IPB13StringBuilderPB6Logger11write__char(events_sb, 91);
    let ev_count = 0;
    let _tmp = 0;
    while (true) {
      const step = _tmp;
      if (step < n_steps) {
        const tau = _M0MPC15array5Array4makeGdE(m.nv, 0);
        const _bind$5 = q;
        if (0 >= _bind$5.len) {
          $panic();
        }
        const _tmp$2 = 6 * (1.35 - _bind$5.buf[0]);
        const _bind$6 = v;
        if (0 >= _bind$6.len) {
          $panic();
        }
        const _bind$7 = _tmp$2 - 0.8 * _bind$6.buf[0];
        if (0 >= tau.len) {
          $panic();
        }
        tau.buf[0] = _bind$7;
        const _bind$8 = q;
        if (1 >= _bind$8.len) {
          $panic();
        }
        const _tmp$3 = -3 * _bind$8.buf[1];
        const _bind$9 = v;
        if (1 >= _bind$9.len) {
          $panic();
        }
        const _bind$10 = _tmp$3 - 0.3 * _bind$9.buf[1];
        if (1 >= tau.len) {
          $panic();
        }
        tau.buf[1] = _bind$10;
        const _bind$11 = q;
        if (2 >= _bind$11.len) {
          $panic();
        }
        const _tmp$4 = -0.2 * _bind$11.buf[2];
        const _bind$12 = v;
        if (2 >= _bind$12.len) {
          $panic();
        }
        const _bind$13 = _tmp$4 - 0.02 * _bind$12.buf[2];
        if (2 >= tau.len) {
          $panic();
        }
        tau.buf[2] = _bind$13;
        let phase;
        if (step < 25) {
          phase = "Drop & Settle";
        } else {
          if (step < 45) {
            const _bind$14 = push_force * 0.25;
            if (3 >= tau.len) {
              $panic();
            }
            tau.buf[3] = _bind$14;
            phase = "Gentle Push (Sub-Cone)";
          } else {
            if (step < 80) {
              if (3 >= tau.len) {
                $panic();
              }
              tau.buf[3] = push_force;
              phase = "Hard Push (Friction Limit)";
            } else {
              if (step < 115) {
                phase = "Glide & Decelerate";
              } else {
                if (5 >= tau.len) {
                  $panic();
                }
                tau.buf[5] = 9.5;
                phase = "Lift-Off (BreakContact)";
              }
            }
          }
        }
        const _bind$14 = _M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einner(m, d, q, v, tau, 0.005, step, (step + 0) * 0.005, prev_modes, cfg);
        let res;
        if (_bind$14.$tag === 1) {
          const _ok = _bind$14;
          res = _ok._0;
        } else {
          const _err = _bind$14;
          _try_err = _err._0;
          break _L;
        }
        if (step > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(frames_sb, 44);
        }
        const _bind$15 = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, undefined, undefined);
        if (_bind$15.$tag === 1) {
          const _ok = _bind$15;
          _ok._0;
        } else {
          const _err = _bind$15;
          _try_err = _err._0;
          break _L;
        }
        const g_json = _M0FP315white_2dbear2337moonrbd12demo__bridge16serialize__geoms(m, d);
        const c_json = _M0FP315white_2dbear2337moonrbd12demo__bridge19serialize__contacts(res.contacts, res.solution, 0.005);
        const _bind$16 = _M0FP315white_2dbear2337moonrbd12demo__bridge16contact__summary(res.solution.modes);
        const _mode_lbl = _bind$16._0;
        const _active = _bind$16._1;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "{\"step\":";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, step);
        const _p$3 = ",\"time\":";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, (step + 0) * 0.005);
        const _p$4 = ",\"phase\":\"";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, phase);
        const _p$5 = "\",\"mode\":\"";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _mode_lbl);
        const _p$6 = "\",\"active_contacts\":";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _active);
        const _p$7 = ",\"cube_x\":";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        const _bind$17 = q;
        if (3 >= _bind$17.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, 0.42 + _bind$17.buf[3]);
        const _p$8 = ",\"cube_z\":";
        _string_builder.val = `${_string_builder.val}${_p$8}`;
        const _bind$18 = q;
        if (5 >= _bind$18.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, 0.05 + _bind$18.buf[5]);
        const _p$9 = ",\"kkt\":";
        _string_builder.val = `${_string_builder.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, res.solution.kkt_residual);
        const _p$10 = ",\"penetration\":";
        _string_builder.val = `${_string_builder.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, res.max_penetration);
        const _p$11 = ",\"geoms\":";
        _string_builder.val = `${_string_builder.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, g_json);
        const _p$12 = ",\"contacts\":";
        _string_builder.val = `${_string_builder.val}${_p$12}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, c_json);
        const _p$13 = "}";
        _string_builder.val = `${_string_builder.val}${_p$13}`;
        const _p$14 = _string_builder.val;
        frames_sb.val = `${frames_sb.val}${_p$14}`;
        const _bind$19 = res.events;
        const _bind$20 = _bind$19.len;
        const _bind$21 = _bind$19.buf;
        let _tmp$5 = 0;
        while (true) {
          const _ = _tmp$5;
          if (_ < _bind$20) {
            const ev = _bind$21[_];
            if (ev_count > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(events_sb, 44);
            }
            ev_count = ev_count + 1 | 0;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$15 = "{\"step\":";
            _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, ev.step);
            const _p$16 = ",\"time\":";
            _string_builder$2.val = `${_string_builder$2.val}${_p$16}`;
            _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, ev.time);
            const _p$17 = ",\"kind\":\"";
            _string_builder$2.val = `${_string_builder$2.val}${_p$17}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP315white_2dbear2337moonrbd7contact20ContactModeEventKind5label(ev.kind));
            const _p$18 = "\",\"from\":\"";
            _string_builder$2.val = `${_string_builder$2.val}${_p$18}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(ev.from_mode));
            const _p$19 = "\",\"to\":\"";
            _string_builder$2.val = `${_string_builder$2.val}${_p$19}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(ev.to_mode));
            const _p$20 = "\"}";
            _string_builder$2.val = `${_string_builder$2.val}${_p$20}`;
            const _p$21 = _string_builder$2.val;
            events_sb.val = `${events_sb.val}${_p$21}`;
            _tmp$5 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        q = res.q_next;
        v = res.v_next;
        prev_modes = res.pair_modes;
        _tmp = step + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(frames_sb, 93);
    _M0IPB13StringBuilderPB6Logger11write__char(events_sb, 93);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "{\"ok\":true,\"mu\":";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, clamped_mu);
    const _p$3 = ",\"push_force\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, push_force);
    const _p$4 = ",\"dt\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, 0.005);
    const _p$5 = ",\"frames\":";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, frames_sb.val);
    const _p$6 = ",\"events\":";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, events_sb.val);
    const _p$7 = "}";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    return _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC15error5ErrorE(_string_builder, _try_err);
  const _p$2 = "\"}";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return _string_builder.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulate(lateral_offset, lateral_force, mu, steps) {
  let _try_err;
  _L: {
    const _bind = _M0FP315white_2dbear2337moonrbd6parser11parse__mjcf(_M0FP315white_2dbear2337moonrbd8fixtures19peg__in__hole__mjcf);
    let base_m;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      base_m = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const clamped_mu = _M0MPC16double6Double3min(_M0MPC16double6Double3max(mu, 0.05), 1.5);
    const _bind$2 = _M0FP315white_2dbear2337moonrbd12demo__bridge25override__model__friction(base_m, clamped_mu);
    let m;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      m = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const d = _M0MP315white_2dbear2337moonrbd5model5Model4data(m);
    const _p = steps > 20 ? steps : 20;
    const n_steps = _p < 120 ? _p : 120;
    let q = new _M0TPB5ArrayGdE([_M0MPC16double6Double3min(_M0MPC16double6Double3max(lateral_offset, -0.004), 0.004), 0, -0.08, 0, 0, 0], 6);
    let v = _M0MPC15array5Array4makeGdE(m.nv, 0);
    const cfg = _M0MP315white_2dbear2337moonrbd7contact10StepConfig15default_2einner(_M0MP315white_2dbear2337moonrbd7contact12SolverConfig7default(_M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulateN6constrS7352, _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulateN6constrS7353, _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulateN6constrS7354, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined), 0.003, 0.2, 1e-005, m.gravity, true);
    let prev_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
    const frames_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const events_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(frames_sb, 91);
    _M0IPB13StringBuilderPB6Logger11write__char(events_sb, 91);
    let ev_count = 0;
    let _tmp = 0;
    while (true) {
      const step = _tmp;
      if (step < n_steps) {
        const _bind$3 = q;
        if (3 >= _bind$3.len) {
          $panic();
        }
        const _tmp$2 = -35 * _bind$3.buf[3];
        const _bind$4 = v;
        if (3 >= _bind$4.len) {
          $panic();
        }
        const _tmp$3 = _tmp$2 - 0.35 * _bind$4.buf[3];
        const _bind$5 = q;
        if (4 >= _bind$5.len) {
          $panic();
        }
        const _tmp$4 = -35 * _bind$5.buf[4];
        const _bind$6 = v;
        if (4 >= _bind$6.len) {
          $panic();
        }
        const _tmp$5 = _tmp$4 - 0.35 * _bind$6.buf[4];
        const _bind$7 = q;
        if (5 >= _bind$7.len) {
          $panic();
        }
        const _tmp$6 = -8 * _bind$7.buf[5];
        const _bind$8 = v;
        if (5 >= _bind$8.len) {
          $panic();
        }
        const tau = new _M0TPB5ArrayGdE([lateral_force, 0, -4.5, _tmp$3, _tmp$5, _tmp$6 - 0.08 * _bind$8.buf[5]], 6);
        const _bind$9 = _M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einner(m, d, q, v, tau, 0.0015, step, (step + 0) * 0.0015, prev_modes, cfg);
        let res;
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          res = _ok._0;
        } else {
          const _err = _bind$9;
          _try_err = _err._0;
          break _L;
        }
        if (step > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(frames_sb, 44);
        }
        const _bind$10 = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(m, d, q, undefined, undefined);
        if (_bind$10.$tag === 1) {
          const _ok = _bind$10;
          _ok._0;
        } else {
          const _err = _bind$10;
          _try_err = _err._0;
          break _L;
        }
        const g_json = _M0FP315white_2dbear2337moonrbd12demo__bridge16serialize__geoms(m, d);
        const c_json = _M0FP315white_2dbear2337moonrbd12demo__bridge19serialize__contacts(res.contacts, res.solution, 0.0015);
        const _bind$11 = _M0FP315white_2dbear2337moonrbd12demo__bridge16contact__summary(res.solution.modes);
        const _mode_lbl = _bind$11._0;
        const _active = _bind$11._1;
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$2 = "{\"step\":";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, step);
        const _p$3 = ",\"time\":";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, (step + 0) * 0.0015);
        const _p$4 = ",\"mode\":\"";
        _string_builder.val = `${_string_builder.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, _mode_lbl);
        const _p$5 = "\",\"active_contacts\":";
        _string_builder.val = `${_string_builder.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, _active);
        const _p$6 = ",\"peg_z\":";
        _string_builder.val = `${_string_builder.val}${_p$6}`;
        const _bind$12 = q;
        if (2 >= _bind$12.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, 0.22 + _bind$12.buf[2]);
        const _p$7 = ",\"peg_x\":";
        _string_builder.val = `${_string_builder.val}${_p$7}`;
        const _bind$13 = q;
        if (0 >= _bind$13.len) {
          $panic();
        }
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, _bind$13.buf[0]);
        const _p$8 = ",\"penetration\":";
        _string_builder.val = `${_string_builder.val}${_p$8}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, res.max_penetration);
        const _p$9 = ",\"kkt\":";
        _string_builder.val = `${_string_builder.val}${_p$9}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder, res.solution.kkt_residual);
        const _p$10 = ",\"geoms\":";
        _string_builder.val = `${_string_builder.val}${_p$10}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, g_json);
        const _p$11 = ",\"contacts\":";
        _string_builder.val = `${_string_builder.val}${_p$11}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, c_json);
        const _p$12 = "}";
        _string_builder.val = `${_string_builder.val}${_p$12}`;
        const _p$13 = _string_builder.val;
        frames_sb.val = `${frames_sb.val}${_p$13}`;
        const _bind$14 = res.events;
        const _bind$15 = _bind$14.len;
        const _bind$16 = _bind$14.buf;
        let _tmp$7 = 0;
        while (true) {
          const _ = _tmp$7;
          if (_ < _bind$15) {
            const ev = _bind$16[_];
            if (ev_count > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(events_sb, 44);
            }
            ev_count = ev_count + 1 | 0;
            const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
            const _p$14 = "{\"step\":";
            _string_builder$2.val = `${_string_builder$2.val}${_p$14}`;
            _M0MPB13StringBuilder13write__objectGiE(_string_builder$2, ev.step);
            const _p$15 = ",\"time\":";
            _string_builder$2.val = `${_string_builder$2.val}${_p$15}`;
            _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, ev.time);
            const _p$16 = ",\"kind\":\"";
            _string_builder$2.val = `${_string_builder$2.val}${_p$16}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP315white_2dbear2337moonrbd7contact20ContactModeEventKind5label(ev.kind));
            const _p$17 = "\",\"from\":\"";
            _string_builder$2.val = `${_string_builder$2.val}${_p$17}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(ev.from_mode));
            const _p$18 = "\",\"to\":\"";
            _string_builder$2.val = `${_string_builder$2.val}${_p$18}`;
            _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0MP315white_2dbear2337moonrbd7contact11ContactMode5label(ev.to_mode));
            const _p$19 = "\"}";
            _string_builder$2.val = `${_string_builder$2.val}${_p$19}`;
            const _p$20 = _string_builder$2.val;
            events_sb.val = `${events_sb.val}${_p$20}`;
            _tmp$7 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        q = res.q_next;
        v = res.v_next;
        prev_modes = res.pair_modes;
        _tmp = step + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(frames_sb, 93);
    _M0IPB13StringBuilderPB6Logger11write__char(events_sb, 93);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p$2 = "{\"ok\":true,\"mu\":";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, clamped_mu);
    const _p$3 = ",\"lateral_force\":";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, lateral_force);
    const _p$4 = ",\"dt\":";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, 0.0015);
    const _p$5 = ",\"frames\":";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, frames_sb.val);
    const _p$6 = ",\"events\":";
    _string_builder.val = `${_string_builder.val}${_p$6}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, events_sb.val);
    const _p$7 = "}";
    _string_builder.val = `${_string_builder.val}${_p$7}`;
    return _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC15error5ErrorE(_string_builder, _try_err);
  const _p$2 = "\"}";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return _string_builder.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN9read__vecS7400(_fobj, key, expected) {
  _L: {
    _L$2: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_fobj, key);
      if (_bind === undefined) {
        break _L$2;
      } else {
        const _Some = _bind;
        const _x = _Some;
        if (_x.$tag === 5) {
          const _Array = _x;
          const _xs = _Array._0;
          if (_xs.len === expected) {
            const v = new _M0TPB5ArrayGdE([], 0);
            const _bind$2 = _xs.len;
            const _bind$3 = _xs.buf;
            let _tmp = 0;
            while (true) {
              const _ = _tmp;
              if (_ < _bind$2) {
                const x = _bind$3[_];
                if (x.$tag === 3) {
                  const _Number = x;
                  const _d = _Number._0;
                  _M0MPC15array5Array4pushGdE(v, _d);
                } else {
                  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                  const _p = "non-numeric entry in '";
                  _string_builder.val = `${_string_builder.val}${_p}`;
                  _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
                  const _p$2 = "'";
                  _string_builder.val = `${_string_builder.val}${_p$2}`;
                  const _bind$4 = _string_builder.val;
                  const _bind$5 = _M0FPB4failGuE(new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length), "demo_bridge/bridge.mbt:436:16-436:53@white-bear233/moonrbd");
                  if (_bind$5.$tag === 1) {
                    const _ok = _bind$5;
                    _ok._0;
                  } else {
                    return _bind$5;
                  }
                }
                _tmp = _ + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            return new _M0DTPC16result6ResultGRPB5ArrayGdERPC15error5ErrorE2Ok(v);
          } else {
            break _L;
          }
        } else {
          break _L$2;
        }
      }
    }
    break _L;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "field '";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, key);
  const _p$2 = "' must be an array of length ";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  _M0MPB13StringBuilder13write__objectGiE(_string_builder, expected);
  const _bind = _string_builder.val;
  return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(new _M0TPC16string10StringView(_bind, 0, _bind.length), "demo_bridge/bridge.mbt:430:9-430:70@white-bear233/moonrbd");
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__frames(raw_json, nq, nv) {
  const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(raw_json, 0, raw_json.length), 128, false, false);
  let root;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    root = _ok._0;
  } else {
    return _bind;
  }
  if (root.$tag === 6) {
    const _Object = root;
    const _obj = _Object._0;
    const _bind$2 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "model");
    if (_bind$2 === undefined) {
    } else {
      const _Some = _bind$2;
      const _model = _Some;
      _L: {
        _L$2: {
          if (_model.$tag === 4) {
            const _String = _model;
            const _x = _String._0;
            if (_x === "push_cube") {
            } else {
              break _L$2;
            }
          } else {
            break _L$2;
          }
          break _L;
        }
        const _bind$3 = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7401, "demo_bridge/bridge.mbt:414:7-414:54@white-bear233/moonrbd");
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _ok._0;
        } else {
          return _bind$3;
        }
      }
    }
    const _bind$3 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "dt");
    let dt;
    if (_bind$3 === undefined) {
      dt = 0.005;
    } else {
      const _Some = _bind$3;
      const _x = _Some;
      if (_x.$tag === 3) {
        const _Number = _x;
        dt = _Number._0;
      } else {
        const _bind$4 = _M0FPB4failGdE(_M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7402, "demo_bridge/bridge.mbt:420:10-420:50@white-bear233/moonrbd");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          dt = _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    _L: {
      const _bind$4 = _M0MPB3Map3getGsRPC14json4JsonE(_obj, "frames");
      if (_bind$4 === undefined) {
        break _L;
      } else {
        const _Some = _bind$4;
        const _x = _Some;
        if (_x.$tag === 5) {
          const _Array = _x;
          const _arr = _Array._0;
          const out = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameE([], 0);
          const _bind$5 = _arr.len;
          let _tmp = 0;
          while (true) {
            const i = _tmp;
            if (i < _bind$5) {
              if (i < 0 || i >= _arr.len) {
                $panic();
              }
              const _bind$6 = _arr.buf[i];
              if (_bind$6.$tag === 6) {
                const _Object$2 = _bind$6;
                const _fobj = _Object$2._0;
                const _bind$7 = _M0MPB3Map3getGsRPC14json4JsonE(_fobj, "time");
                let t;
                if (_bind$7 === undefined) {
                  if (i === 0) {
                    t = 0;
                  } else {
                    if (0 >= out.len) {
                      $panic();
                    }
                    t = out.buf[0].time + (i + 0) * dt;
                  }
                } else {
                  const _Some$2 = _bind$7;
                  const _x$2 = _Some$2;
                  if (_x$2.$tag === 3) {
                    const _Number = _x$2;
                    t = _Number._0;
                  } else {
                    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                    const _p = "frame ";
                    _string_builder.val = `${_string_builder.val}${_p}`;
                    _M0MPB13StringBuilder13write__objectGiE(_string_builder, i);
                    const _p$2 = ": expected numeric 'time' in seconds";
                    _string_builder.val = `${_string_builder.val}${_p$2}`;
                    const _bind$8 = _string_builder.val;
                    const _bind$9 = _M0FPB4failGdE(new _M0TPC16string10StringView(_bind$8, 0, _bind$8.length), "demo_bridge/bridge.mbt:445:12-445:66@white-bear233/moonrbd");
                    if (_bind$9.$tag === 1) {
                      const _ok = _bind$9;
                      t = _ok._0;
                    } else {
                      return _bind$9;
                    }
                  }
                }
                const _bind$8 = _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN9read__vecS7400(_fobj, "q", nq);
                let _tmp$2;
                if (_bind$8.$tag === 1) {
                  const _ok = _bind$8;
                  _tmp$2 = _ok._0;
                } else {
                  return _bind$8;
                }
                const _tmp$3 = _tmp$2;
                const _bind$9 = _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN9read__vecS7400(_fobj, "v", nv);
                let _tmp$4;
                if (_bind$9.$tag === 1) {
                  const _ok = _bind$9;
                  _tmp$4 = _ok._0;
                } else {
                  return _bind$9;
                }
                const _tmp$5 = _tmp$4;
                const _bind$10 = _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN9read__vecS7400(_fobj, "tau", nv);
                let _tmp$6;
                if (_bind$10.$tag === 1) {
                  const _ok = _bind$10;
                  _tmp$6 = _ok._0;
                } else {
                  return _bind$10;
                }
                _M0MPC15array5Array4pushGRPB5ArrayGdEE(out, new _M0TP315white_2dbear2337moonrbd5audit12RolloutFrame(t, _tmp$3, _tmp$5, _tmp$6, new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0)));
              } else {
                const _bind$7 = _M0FPB4failGuE(_M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7404, "demo_bridge/bridge.mbt:427:41-427:70@white-bear233/moonrbd");
                if (_bind$7.$tag === 1) {
                  const _ok = _bind$7;
                  _ok._0;
                } else {
                  return _bind$7;
                }
              }
              _tmp = i + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return new _M0DTPC16result6ResultGUdRPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameEERPC15error5ErrorE2Ok({ _0: dt, _1: out });
        } else {
          break _L;
        }
      }
    }
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7403, "demo_bridge/bridge.mbt:423:5-423:36@white-bear233/moonrbd");
  } else {
    return _M0FPB4failGRP315white_2dbear2337moonrbd5model13JointDynamicsE(_M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__framesN6recordS7405, "demo_bridge/bridge.mbt:411:36-411:64@white-bear233/moonrbd");
  }
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__json() {
  let _try_err;
  _L: {
    const _bind = _M0FP315white_2dbear2337moonrbd6parser11parse__mjcf(_M0FP315white_2dbear2337moonrbd8fixtures16push__cube__mjcf);
    let push;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      push = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const d = _M0MP315white_2dbear2337moonrbd5model5Model4data(push);
    const step_cfg = _M0MP315white_2dbear2337moonrbd7contact10StepConfig15default_2einner(_M0MP315white_2dbear2337moonrbd7contact12SolverConfig7default(_M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__jsonN6constrS7465, _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__jsonN6constrS7466, _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__jsonN6constrS7467, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined), 0.002, 0.2, 1e-005, push.gravity, true);
    let q = _M0MP315white_2dbear2337moonrbd5model5Model7neutral(push);
    const _bind$2 = q;
    if (0 >= _bind$2.len) {
      $panic();
    }
    _bind$2.buf[0] = 1.4;
    let v = _M0MPC15array5Array4makeGdE(push.nv, 0);
    const sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"model\":\"push_cube\",\"dt\":";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGdE(_string_builder, 0.005);
    const _p$2 = ",\"frames\":[";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    const _p$3 = _string_builder.val;
    sb.val = `${sb.val}${_p$3}`;
    let _tmp = 0;
    while (true) {
      const step = _tmp;
      if (step < 40) {
        const tau = _M0MPC15array5Array4makeGdE(push.nv, 0);
        const _bind$3 = q;
        if (0 >= _bind$3.len) {
          $panic();
        }
        const _tmp$2 = 6 * (1.4 - _bind$3.buf[0]);
        const _bind$4 = v;
        if (0 >= _bind$4.len) {
          $panic();
        }
        const _bind$5 = _tmp$2 - 0.8 * _bind$4.buf[0];
        if (0 >= tau.len) {
          $panic();
        }
        tau.buf[0] = _bind$5;
        const _bind$6 = q;
        if (1 >= _bind$6.len) {
          $panic();
        }
        const _tmp$3 = -3 * _bind$6.buf[1];
        const _bind$7 = v;
        if (1 >= _bind$7.len) {
          $panic();
        }
        const _bind$8 = _tmp$3 - 0.3 * _bind$7.buf[1];
        if (1 >= tau.len) {
          $panic();
        }
        tau.buf[1] = _bind$8;
        const _bind$9 = q;
        if (2 >= _bind$9.len) {
          $panic();
        }
        const _tmp$4 = -0.2 * _bind$9.buf[2];
        const _bind$10 = v;
        if (2 >= _bind$10.len) {
          $panic();
        }
        const _bind$11 = _tmp$4 - 0.02 * _bind$10.buf[2];
        if (2 >= tau.len) {
          $panic();
        }
        tau.buf[2] = _bind$11;
        if (step >= 10 && step < 26) {
          if (3 >= tau.len) {
            $panic();
          }
          tau.buf[3] = 7;
        }
        const _bind$12 = _M0FP315white_2dbear2337moonrbd7contact18step__moreau__jean(push, d, q, v, tau, 0.005, step, new _M0DTPC16option6OptionGdE4Some((step + 0) * 0.005), undefined, step_cfg);
        let res;
        if (_bind$12.$tag === 1) {
          const _ok = _bind$12;
          res = _ok._0;
        } else {
          const _err = _bind$12;
          _try_err = _err._0;
          break _L;
        }
        const fq = _M0MPC15array5Array4copyGdE(q);
        const fv = _M0MPC15array5Array4copyGdE(v);
        if (step >= 14 && step <= 24) {
          if (5 >= fq.len) {
            $panic();
          }
          const _bind$13 = fq.buf[5] - 0.018;
          if (5 >= fq.len) {
            $panic();
          }
          fq.buf[5] = _bind$13;
          if (3 >= fv.len) {
            $panic();
          }
          const _bind$14 = fv.buf[3] + 1.6;
          if (3 >= fv.len) {
            $panic();
          }
          fv.buf[3] = _bind$14;
        }
        if (step > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(sb, 44);
        }
        const _string_builder$2 = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p$4 = "{\"time\":";
        _string_builder$2.val = `${_string_builder$2.val}${_p$4}`;
        _M0MPB13StringBuilder13write__objectGdE(_string_builder$2, (step + 0) * 0.005);
        const _p$5 = ",\"q\":";
        _string_builder$2.val = `${_string_builder$2.val}${_p$5}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP315white_2dbear2337moonrbd12demo__bridge11j__num__arr(fq));
        const _p$6 = ",\"v\":";
        _string_builder$2.val = `${_string_builder$2.val}${_p$6}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP315white_2dbear2337moonrbd12demo__bridge11j__num__arr(fv));
        const _p$7 = ",\"tau\":";
        _string_builder$2.val = `${_string_builder$2.val}${_p$7}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder$2, _M0FP315white_2dbear2337moonrbd12demo__bridge11j__num__arr(tau));
        const _p$8 = "}";
        _string_builder$2.val = `${_string_builder$2.val}${_p$8}`;
        const _p$9 = _string_builder$2.val;
        sb.val = `${sb.val}${_p$9}`;
        q = res.q_next;
        v = res.v_next;
        _tmp = step + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _p$4 = "]}";
    sb.val = `${sb.val}${_p$4}`;
    return sb.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":\"";
  _string_builder.val = `${_string_builder.val}${_p}`;
  _M0MPB13StringBuilder13write__objectGRPC15error5ErrorE(_string_builder, _try_err);
  const _p$2 = "\"}";
  _string_builder.val = `${_string_builder.val}${_p$2}`;
  return _string_builder.val;
}
function _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__audit(corrupt_pen, corrupt_slip, custom_json) {
  let _try_err;
  _L: {
    const _bind = _M0FP315white_2dbear2337moonrbd6parser11parse__mjcf(_M0FP315white_2dbear2337moonrbd8fixtures16push__cube__mjcf);
    let push;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      push = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const d = _M0MP315white_2dbear2337moonrbd5model5Model4data(push);
    const step_cfg = _M0MP315white_2dbear2337moonrbd7contact10StepConfig15default_2einner(_M0MP315white_2dbear2337moonrbd7contact12SolverConfig7default(_M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6constrS7497, _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6constrS7498, _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6constrS7499, _M0DTPC16option6OptionGdE4None__, _M0DTPC16option6OptionGdE4None__, undefined), 0.002, 0.2, 1e-005, push.gravity, true);
    let dt = 0.005;
    const ref_frames = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameE([], 0);
    const pred_frames = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd5audit12RolloutFrameE([], 0);
    if (_M0IP016_24default__implPB2Eq10not__equalGRPC16string10StringViewE(_M0MPC16string6String4trim(custom_json, undefined), _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6recordS7500)) {
      const _bind$2 = _M0FP315white_2dbear2337moonrbd12demo__bridge21parse__custom__frames(custom_json, push.nq, push.nv);
      let _bind$3;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _bind$3 = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L;
      }
      const _parsed_dt = _bind$3._0;
      const _custom_list = _bind$3._1;
      dt = _parsed_dt;
      const _bind$4 = _custom_list.len;
      const _bind$5 = _custom_list.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$4) {
          const f = _bind$5[_];
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(pred_frames, f);
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(ref_frames, f);
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    } else {
      let q = _M0MP315white_2dbear2337moonrbd5model5Model7neutral(push);
      const _bind$2 = q;
      if (0 >= _bind$2.len) {
        $panic();
      }
      _bind$2.buf[0] = 1.4;
      let v = _M0MPC15array5Array4makeGdE(push.nv, 0);
      let prev_modes = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([], 0);
      let _tmp = 0;
      while (true) {
        const step = _tmp;
        if (step < 45) {
          const tau = _M0MPC15array5Array4makeGdE(push.nv, 0);
          const _bind$3 = q;
          if (0 >= _bind$3.len) {
            $panic();
          }
          const _tmp$2 = 6 * (1.4 - _bind$3.buf[0]);
          const _bind$4 = v;
          if (0 >= _bind$4.len) {
            $panic();
          }
          const _bind$5 = _tmp$2 - 0.8 * _bind$4.buf[0];
          if (0 >= tau.len) {
            $panic();
          }
          tau.buf[0] = _bind$5;
          const _bind$6 = q;
          if (1 >= _bind$6.len) {
            $panic();
          }
          const _tmp$3 = -3 * _bind$6.buf[1];
          const _bind$7 = v;
          if (1 >= _bind$7.len) {
            $panic();
          }
          const _bind$8 = _tmp$3 - 0.3 * _bind$7.buf[1];
          if (1 >= tau.len) {
            $panic();
          }
          tau.buf[1] = _bind$8;
          const _bind$9 = q;
          if (2 >= _bind$9.len) {
            $panic();
          }
          const _tmp$4 = -0.2 * _bind$9.buf[2];
          const _bind$10 = v;
          if (2 >= _bind$10.len) {
            $panic();
          }
          const _bind$11 = _tmp$4 - 0.02 * _bind$10.buf[2];
          if (2 >= tau.len) {
            $panic();
          }
          tau.buf[2] = _bind$11;
          if (step >= 10 && step < 28) {
            if (3 >= tau.len) {
              $panic();
            }
            tau.buf[3] = 7.5;
          }
          const _bind$12 = _M0FP315white_2dbear2337moonrbd7contact26step__moreau__jean_2einner(push, d, q, v, tau, dt, step, (step + 0) * dt, prev_modes, step_cfg);
          let res;
          if (_bind$12.$tag === 1) {
            const _ok = _bind$12;
            res = _ok._0;
          } else {
            const _err = _bind$12;
            _try_err = _err._0;
            break _L;
          }
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(ref_frames, new _M0TP315white_2dbear2337moonrbd5audit12RolloutFrame((step + 0) * dt, _M0MPC15array5Array4copyGdE(q), _M0MPC15array5Array4copyGdE(v), tau, res.pair_modes));
          const pq = _M0MPC15array5Array4copyGdE(q);
          const pv = _M0MPC15array5Array4copyGdE(v);
          let p_exp = res.pair_modes;
          if (step >= 15 && step <= 26) {
            if (5 >= pq.len) {
              $panic();
            }
            const _bind$13 = pq.buf[5] - corrupt_pen;
            if (5 >= pq.len) {
              $panic();
            }
            pq.buf[5] = _bind$13;
            if (3 >= pv.len) {
              $panic();
            }
            const _bind$14 = pv.buf[3] + corrupt_slip;
            if (3 >= pv.len) {
              $panic();
            }
            pv.buf[3] = _bind$14;
            if (corrupt_pen > 0.005 || corrupt_slip > 0.4) {
              p_exp = new _M0TPB5ArrayGRP315white_2dbear2337moonrbd7contact8PairModeE([_M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__auditN6recordS7501], 1);
            }
          }
          _M0MPC15array5Array4pushGRPB5ArrayGdEE(pred_frames, new _M0TP315white_2dbear2337moonrbd5audit12RolloutFrame((step + 0) * dt, pq, pv, tau, p_exp));
          q = res.q_next;
          v = res.v_next;
          prev_modes = res.pair_modes;
          _tmp = step + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    const _bind$2 = _M0FP315white_2dbear2337moonrbd5audit22audit__rollout_2einner(push, pred_frames, dt, _M0MP315white_2dbear2337moonrbd5audit11AuditConfig15default_2einner(step_cfg, 0.005, 0.5, 0.05, 0.01));
    let report;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      report = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const vis_sb = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger11write__char(vis_sb, 91);
    const _bind$3 = pred_frames.len;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$3) {
        if (i > 0) {
          _M0IPB13StringBuilderPB6Logger11write__char(vis_sb, 44);
        }
        if (i < 0 || i >= ref_frames.len) {
          $panic();
        }
        const _bind$4 = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(push, d, ref_frames.buf[i].q, undefined, undefined);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          const _err = _bind$4;
          _try_err = _err._0;
          break _L;
        }
        const ref_geoms = _M0FP315white_2dbear2337moonrbd12demo__bridge16serialize__geoms(push, d);
        if (i < 0 || i >= pred_frames.len) {
          $panic();
        }
        const _bind$5 = _M0FP315white_2dbear2337moonrbd4algo19forward__kinematics(push, d, pred_frames.buf[i].q, undefined, undefined);
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _ok._0;
        } else {
          const _err = _bind$5;
          _try_err = _err._0;
          break _L;
        }
        const pred_geoms = _M0FP315white_2dbear2337moonrbd12demo__bridge16serialize__geoms(push, d);
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "{\"ref_geoms\":";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, ref_geoms);
        const _p$2 = ",\"pred_geoms\":";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        _M0MPB13StringBuilder13write__objectGsE(_string_builder, pred_geoms);
        const _p$3 = "}";
        _string_builder.val = `${_string_builder.val}${_p$3}`;
        const _p$4 = _string_builder.val;
        vis_sb.val = `${vis_sb.val}${_p$4}`;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0IPB13StringBuilderPB6Logger11write__char(vis_sb, 93);
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "{\"ok\":true,\"report\":";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MP315white_2dbear2337moonrbd5audit11AuditReport8to__json(report));
    const _p$2 = ",\"visuals\":";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGsE(_string_builder, vis_sb.val);
    const _p$3 = "}";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    return _string_builder.val;
  }
  const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _p = "{\"ok\":false,\"error\":";
  _string_builder.val = `${_string_builder.val}${_p}`;
  const _p$2 = _M0FP15Error10to__string(_try_err);
  _M0MPB13StringBuilder13write__objectGsE(_string_builder, _M0MPC14json4Json17stringify_2einner(new _M0DTPC14json4Json6String(_p$2), false, 0, undefined));
  const _p$3 = "}";
  _string_builder.val = `${_string_builder.val}${_p$3}`;
  return _string_builder.val;
}
export { _M0FP315white_2dbear2337moonrbd12demo__bridge13franka__probe as franka_probe, _M0FP315white_2dbear2337moonrbd12demo__bridge20push__cube__simulate as push_cube_simulate, _M0FP315white_2dbear2337moonrbd12demo__bridge23peg__in__hole__simulate as peg_in_hole_simulate, _M0FP315white_2dbear2337moonrbd12demo__bridge21sample__rollout__json as sample_rollout_json, _M0FP315white_2dbear2337moonrbd12demo__bridge19world__model__audit as world_model_audit }
