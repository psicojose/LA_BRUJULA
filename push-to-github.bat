@echo off
set GIT_PATH=C:\Progra~1\Git\bin\git.exe
set REPO_PATH=C:\Users\JOSANO~1\brujula-teen

cd /d %REPO_PATH%

%GIT_PATH% add -A
%GIT_PATH% commit -m "Remove wrangler.toml - not needed for Cloudflare Pages"
%GIT_PATH% push

echo.
echo ¡Push completado!
pause