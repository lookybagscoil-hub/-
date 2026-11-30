@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
 start "LookyBags server" cmd /k "py -m http.server 8000"
) else (
 where python >nul 2>nul
 if errorlevel 1 (
  echo Install Python 3 from python.org, then try again.
  pause
  exit /b 1
 )
 start "LookyBags server" cmd /k "python -m http.server 8000"
)
timeout /t 2 /nobreak >nul
start "" "http://localhost:8000/index.html"
