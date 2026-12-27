#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
moon build demo_bridge --target js --release
node demo/bundle.mjs
