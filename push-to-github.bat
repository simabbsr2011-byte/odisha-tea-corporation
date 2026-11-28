@echo off
set "PATH=C:\Users\simab\AppData\Local\Programs\MinGit\cmd;C:\Users\simab\AppData\Local\Programs\gh\bin;%PATH%"
cd /d "%~dp0"
echo ========================================================
echo   ODISHA TEA CORPORATION - GITHUB PUSH LAUNCHER
echo   Repository: https://github.com/simabbsr2011-byte/odisha-tea-corporation.git
echo ========================================================
echo.

echo [1/3] Checking GitHub authentication status...
gh auth status >nul 2>&1
if %errorlevel% neq 0 (
    echo.
    echo ----------------------------------------------------
    echo  You are not logged in yet.
    echo  A one-time code will be shown below.
    echo  Press Enter to open your browser and click Authorize.
    echo ----------------------------------------------------
    echo.
    gh auth login --web -h github.com -p https
)

echo.
echo [2/3] Configuring Git credentials...
gh auth setup-git

echo.
echo [3/3] Uploading all website files to branch 'main'...
git push -u origin main --force

echo.
echo ========================================================
echo  SUCCESS! All project files are now live on GitHub!
echo  Now go to Vercel and click 'Deploy'.
echo ========================================================
echo.
pause
