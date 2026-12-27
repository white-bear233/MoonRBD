#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
site=_build/pages
mkdir -p "$site/vendor"
cp -R demo/models "$site/"
cp demo/{app.js,import.js,style.css,moonrbd_core.mjs,LICENSE,NOTICE,THIRD_PARTY_NOTICES.md,THIRD_PARTY_NOTICES.txt} "$site/"
# Serve the ES modules from the same origin even when a visitor cannot reach a CDN.
npm install --prefix _build/pages-deps --ignore-scripts --no-audit --no-fund --no-save three@0.170.0
three=_build/pages-deps/node_modules/three
cp "$three/build/three.module.js" "$three/examples/jsm/controls/OrbitControls.js" "$site/vendor/"
cp "$three/LICENSE" "$site/vendor/THREE-LICENSE.txt"
sed -e 's|https://cdn.jsdelivr.net/npm/three@0.170.0/build/|./vendor/|' \
    -e 's|https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/|./vendor/|' \
    -e 's|three/addons/": "./vendor/|three/addons/controls/": "./vendor/|' \
    demo/index.html > "$site/index.html"
grep -q '"three": "./vendor/three.module.js"' "$site/index.html"
grep -q '"three/addons/controls/": "./vendor/"' "$site/index.html"
