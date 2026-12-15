cd "C:\Users\JOSANO~1\brujula-teen"
$git = "C:\Progra~1\Git\bin\git.exe"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

# Borra TODOS los scripts auxiliares
$filesToRemove = @(
    "build-cloudflare.ps1",
    "force-deploy.ps1",
    "push-new-token.ps1",
    "push-wrangler-removed.ps1",
    "remove-wrangler.ps1",
    "push-final.ps1",
    "push-fix.bat",
    "push-to-github.bat",
    "clean-push.ps1",
    "push-fix.bat",
    "clean-all.ps1"
)

foreach ($f in $filesToRemove) {
    if (Test-Path $f) { Remove-Item $f -Force }
}

& $git add -A
& $git commit -m "Build for Cloudflare Pages - Vite 6 config"
& $git push $url main

Write-Host "¡Push limpio completado!"