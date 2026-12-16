@echo off
set GIT=C:\Progra~1\Git\bin\git.exe
set REPO=C:\Users\JOSANO~1\brujula-teen
set URL=https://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@github.com/psicojose/LA_BRUJULA.git

cd /d %REPO%
%GIT% add -A
%GIT% commit -m "Fix SPA fallback for PWA install"
%GIT% push %URL% main
pause