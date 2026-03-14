param(
  [int]$Port = 3000
)

$ErrorActionPreference = "Stop"
$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

$env:WATCHPACK_POLLING = "true"
$env:CHOKIDAR_USEPOLLING = "1"

Write-Host "[dev:always] Project: $projectRoot"
Write-Host "[dev:always] Port: $Port"
Write-Host "[dev:always] Polling watch: enabled"

while ($true) {
  $stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
  Write-Host "[$stamp] Starting Next.js dev server..."

  npm.cmd run dev:once -- --hostname localhost --port $Port
  $exitCode = $LASTEXITCODE

  $stamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
  Write-Warning "[$stamp] Dev server exited with code $exitCode. Restarting in 2 seconds..."
  Start-Sleep -Seconds 2
}
