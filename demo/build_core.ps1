$ErrorActionPreference = "Stop"
Push-Location (Split-Path $PSScriptRoot -Parent)
try {
    moon build demo_bridge --target js --release
    if ($LASTEXITCODE -ne 0) { throw "MoonBit JS build failed" }
    $header = Get-Content -Raw -Encoding UTF8 "demo\moonrbd_core.header.txt"
    $body = Get-Content -Raw -Encoding UTF8 "_build\js\release\build\demo_bridge\demo_bridge.js"
    $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
    [System.IO.File]::WriteAllText((Join-Path (Get-Location) "demo\moonrbd_core.mjs"), ($header + "`n" + $body), $utf8NoBom)
    Write-Host "Built demo/moonrbd_core.mjs with embedded upstream notices ($( (Get-Item demo\moonrbd_core.mjs).Length ) bytes)"
} finally {
    Pop-Location
}
