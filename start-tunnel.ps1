$ErrorActionPreference = 'Continue'
Set-Location $PSScriptRoot

if (-not (Test-Path '.env')) {
  Write-Host "Missing .env file in $PSScriptRoot." -ForegroundColor Red
  Write-Host 'Run: Copy-Item .env.example .env' -ForegroundColor Yellow
  Write-Host 'Then set POSTGRES_PASSWORD and Jwt__Secret (at least 32 characters) in .env.' -ForegroundColor Yellow
  exit 1
}

docker info --format '{{.ServerVersion}}' *> $null
if ($LASTEXITCODE -ne 0) {
  Write-Host 'Docker Engine is not running. Open Docker Desktop and wait until Engine is running.' -ForegroundColor Red
  exit 1
}

$judgeImages = @('gcc:14', 'python:3.12-slim', 'eclipse-temurin:21-jdk')
foreach ($image in $judgeImages) {
  docker image inspect $image *> $null
  if ($LASTEXITCODE -ne 0) {
    Write-Host "Pulling judge image $image..." -ForegroundColor Cyan
    docker pull $image
    if ($LASTEXITCODE -ne 0) {
      Write-Host "Failed to pull $image." -ForegroundColor Red
      exit $LASTEXITCODE
    }
  }
}

Write-Host 'Starting CodeForge containers (postgres, api, frontend)...' -ForegroundColor Cyan
docker compose up -d --build
if ($LASTEXITCODE -ne 0) {
  exit $LASTEXITCODE
}

docker compose ps

$cloudflared = Join-Path $PSScriptRoot 'tools\cloudflared.exe'
if (-not (Test-Path $cloudflared)) {
  Write-Host "Missing $cloudflared." -ForegroundColor Red
  exit 1
}

Write-Host ''
Write-Host 'Opening Cloudflare Quick Tunnel for http://127.0.0.1:8080 ...' -ForegroundColor Green
Write-Host 'Copy the https://*.trycloudflare.com URL below to share.' -ForegroundColor Green
Write-Host 'Press Ctrl+C to close the tunnel, then run .\stop-tunnel.ps1 to stop containers.' -ForegroundColor Yellow
Write-Host ''

& $cloudflared tunnel --url http://127.0.0.1:8080
