$ErrorActionPreference = "Stop"
Push-Location (Split-Path $PSScriptRoot -Parent)
moon build demo_bridge --target js --release
Copy-Item "_build\js\release\build\demo_bridge\demo_bridge.js" "demo\moonrbd_core.mjs" -Force
Write-Host "Built demo/moonrbd_core.mjs ($( (Get-Item demo\moonrbd_core.mjs).Length ) bytes)"
Pop-Location
