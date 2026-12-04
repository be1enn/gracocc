@echo off
setlocal
cd /d "%~dp0"
node -e "const [m,n]=process.versions.node.split('.').map(Number);process.exit(m===26&&n>=14?0:1)" >nul 2>&1
if errorlevel 1 (
  echo Instala Node.js 26 LTS, version 26.14.0 o posterior de la rama 26.x y vuelve a ejecutar este archivo.
  pause
  exit /b 1
)
where npm.cmd >nul 2>&1
if errorlevel 1 (
  echo No se encontro npm. Reinstala Node.js con npm habilitado.
  pause
  exit /b 1
)
if not exist "node_modules\astro\astro.js" (
  call npm.cmd ci --install-strategy=shallow --no-audit --no-fund
  if errorlevel 1 goto error
)
set "GRACOCC_REVIEW=1"
set "ASTRO_TELEMETRY_DISABLED=1"
set "SITE_URL="
set "SITE_BASE=/"
if not defined GRACOCC_PORT set "GRACOCC_PORT=4321"
set "OPEN_FLAG=--open"
if "%GRACOCC_NO_OPEN%"=="1" set "OPEN_FLAG="
call npm.cmd run dev -- --host 127.0.0.1 --port %GRACOCC_PORT% %OPEN_FLAG% %*
if errorlevel 1 goto error
exit /b 0
:error
echo No se pudo iniciar GRACOCC. Revisa el mensaje anterior.
pause
exit /b 1
