Write-Host "========================================" -ForegroundColor Cyan
Write-Host "BrowserStack Pre-Execution Cleanup" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "[1/3] Killing BrowserStack processes..." -ForegroundColor Yellow
$killed = $false
$processes = @("BrowserStackLocal.exe", "BrowserStackLocalApp.exe", "binary-win-x64.exe")
foreach ($proc in $processes) {
    taskkill /F /IM $proc 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "  Terminated $proc" -ForegroundColor Green
        $killed = $true
    }
}
if ($killed) {
    Write-Host "  Waiting for processes to fully terminate..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
} else {
    Write-Host "  No processes found" -ForegroundColor Green
}

Write-Host ""
Write-Host "[2/3] Removing BrowserStack cache and locks..." -ForegroundColor Yellow
$cachePath = "$env:USERPROFILE\.browserstack"
if (Test-Path $cachePath) {
    Get-ChildItem -Path $cachePath -Recurse -Force | Where-Object {
        -not $_.PSIsContainer -and $_.Name -notmatch "\.exe$"
    } | Remove-Item -Force -ErrorAction SilentlyContinue
    Write-Host "  Cache files cleaned" -ForegroundColor Green
} else {
    Write-Host "  Cache directory not found" -ForegroundColor Green
}

Write-Host ""
Write-Host "[3/3] Verifying cleanup..." -ForegroundColor Yellow
$check = Get-Process -Name "*BrowserStack*" -ErrorAction SilentlyContinue
if ($check) {
    Write-Host "  Warning: Some processes still running" -ForegroundColor Yellow
} else {
    Write-Host "  All processes terminated" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Cleanup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "You can now run: npm run bs_poc_desktop" -ForegroundColor Cyan
Write-Host ""
