# Build script for Cloudflare Pages - copies to temp dir without accents
$sourceDir = "C:\Users\JOSANO~1\brujula-teen"
$tempDir = "C:\build-brujula"
$git = "C:\Progra~1\Git\bin\git.exe"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

# Limpia y crea directorio temporal
if (Test-Path $tempDir) { Remove-Item $tempDir -Recurse -Force }
New-Item -ItemType Directory -Path $tempDir -Force | Out-Null

# Copia todo excepto node_modules, dist, .git
$exclude = @('node_modules', 'dist', '.git', '*.log', '*.bat', '*.ps1')
Get-ChildItem $sourceDir | Where-Object { $exclude -notcontains $_.Name } | Copy-Item -Destination $tempDir -Recurse -Force

# Copia node_modules si existe (para no reinstalar)
if (Test-Path "$sourceDir\node_modules") {
    Copy-Item "$sourceDir\node_modules" "$tempDir\node_modules" -Recurse -Force
}

# Build en directorio temporal
Set-Location $tempDir
$env:PATH = "C:\Program Files\nodejs;" + $env:PATH
npm run build

# Copia dist de vuelta
if (Test-Path "$tempDir\dist") {
    if (Test-Path "$sourceDir\dist") { Remove-Item "$sourceDir\dist" -Recurse -Force }
    Copy-Item "$tempDir\dist" "$sourceDir\dist" -Recurse -Force
    Write-Host "Build copiado a $sourceDir\dist"
}

# Commit y push desde directorio original
Set-Location $sourceDir
& $git add -A
& $git commit -m "Build with content.json in public"
& $git push https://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@github.com/psicojose/LA_BRUJULA.git main

Write-Host "¡Build y push completados!"