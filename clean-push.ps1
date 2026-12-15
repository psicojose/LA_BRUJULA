$git = "C:\Progra~1\Git\bin\git.exe"
$repo = "C:\Users\JOSANO~1\brujula-teen"
$url = "https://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@github.com/psicojose/LA_BRUJULA.git"

Set-Location $repo
& $git rm --cached push-to-github.bat, push-fix.bat -ErrorAction SilentlyContinue
& $git commit -m "Remove bat files with token"
& $git push $url main