@echo off
set GIT=C:\Progra~1\Git\bin\git.exe
set REPO=C:\Users\JOSANO~1\brujula-teen
set URL=https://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@github.com/psicojose/LA_BRUJULA.git

cd /d %REPO%
%GIT% add -A
%GIT% commit -m "Remove wrangler.toml"
%GIT% push %URL% main
pause