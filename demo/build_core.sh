#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
moon build demo_bridge --target js --release
cp _build/js/release/build/demo_bridge/demo_bridge.js demo/moonrbd_core.mjs
echo "Built demo/moonrbd_core.mjs ($(wc -c < demo/moonrbd_core.mjs) bytes)"
