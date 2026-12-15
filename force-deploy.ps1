cd "C:\Users\JOSANO~1\brujula-teen"
$git = "C:\Progra~1\Git\bin\git.exe"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

# Commit vacío para forzar nuevo deployment
& $git commit --allow-empty -m "Trigger Cloudflare Pages deploy"
& $git push $url main

Write-Host "¡Commit vacío empujado para forzar deploy!"