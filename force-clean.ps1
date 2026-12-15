$git = "C:\Progra~1\Git\bin\git.exe"
$repo = "C:\Users\JOSANO~1\brujula-teen"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

Set-Location $repo

# Resetear al commit anterior a los que tienen el token (el commit "Initial commit")
& $git reset --hard a868c4d

# Forzar push para reescribir historial en remoto
& $git push $url main --force

Write-Host "¡Historial reescrito y push forzado!"