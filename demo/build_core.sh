#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
moon build demo_bridge --target js --release
{
  cat demo/moonrbd_core.header.txt
  printf '\n'
  cat _build/js/release/build/demo_bridge/demo_bridge.js
} > demo/moonrbd_core.mjs
echo "Built demo/moonrbd_core.mjs with embedded upstream notices ($(wc -c < demo/moonrbd_core.mjs) bytes)"
