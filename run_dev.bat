@echo off
echo ===================================================
echo   PneumoVision AI - Development Server Launcher
echo ===================================================
echo.
echo [1/2] Starting FastAPI Backend on http://127.0.0.1:8000...
start "PneumoVision Backend" cmd /k "C:\Users\vasug\anaconda3\envs\pneumonia\python.exe -m uvicorn webapp.backend.main:app --host 127.0.0.1 --port 8000"
echo.
echo [2/2] Starting React Dev Server on http://localhost:5173...
cd webapp\frontend
start "PneumoVision Frontend" cmd /k "npm run dev"
echo.
echo ===================================================
echo Both servers have been launched in separate windows.
echo - Backend API: http://127.0.0.1:8000
echo - Frontend Dev: http://localhost:5173
echo ===================================================
echo.
pause
