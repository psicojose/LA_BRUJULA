$git = "C:\Progra~1\Git\bin\git.exe"
$repo = "C:\Users\JOSANO~1\brujula-teen"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

Set-Location $repo

# wrangler.toml ya fue borrado del working tree, solo commit y push
& $git add -A
& $git commit -m "Remove wrangler.toml - not needed for Cloudflare Pages"
& $git push $url main

Write-Host "¡Push final completado!"