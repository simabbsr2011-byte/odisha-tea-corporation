@echo off
set "PATH=C:\Users\simab\AppData\Local\Programs\MinGit\cmd;%PATH%"
cd /d "%~dp0"
echo ========================================================
echo  Pushing Odisha Tea Corporation to GitHub Repository
echo  Target: https://github.com/simabbsr2011-byte/odisha-tea-corporation.git
echo ========================================================
echo.
git push -u origin main
echo.
echo ========================================================
pause
