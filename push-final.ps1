cd "C:\Users\JOSANO~1\brujula-teen"
$git = "C:\Progra~1\Git\bin\git.exe"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

& $git add -A
& $git commit -m "Remove wrangler.toml and helper scripts"
& $git push $url main