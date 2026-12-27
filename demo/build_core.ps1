$ErrorActionPreference = "Stop"
Push-Location (Split-Path $PSScriptRoot -Parent)
try {
    moon build demo_bridge --target js --release
    if ($LASTEXITCODE -ne 0) { throw "MoonBit JS build failed" }
    node demo/bundle.mjs
    if ($LASTEXITCODE -ne 0) { throw "Browser bundle assembly failed" }
} finally {
    Pop-Location
}
