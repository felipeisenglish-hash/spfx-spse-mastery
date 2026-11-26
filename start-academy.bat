@echo off
title SPFx Mastery Academy (SPSE)
cd /d "%~dp0"
echo Starting SPFx Mastery Academy on http://127.0.0.1:3777 ...
start "" "http://127.0.0.1:3777"
node academy-app/server.mjs
pause
