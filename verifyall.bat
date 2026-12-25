@echo off
node "%~dp0verifyall.mjs" %*
exit /b %errorlevel%
