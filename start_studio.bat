@echo off
echo 🚀 AI Testcase Generator Studio - Deployment Launcher
echo --------------------------------------------------

:: Kill any existing processes on ports 8000 and 3000
echo 🔍 Cleaning up existing ports...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8000') do taskkill /f /pid %%a >nul 2>&1
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :3000') do taskkill /f /pid %%a >nul 2>&1

:: Start Backend (FastAPI) on Port 8000
echo 📦 Starting Backend on port 8000...
set PYTHONPATH=.
start /min "Studio-Backend" python backend/main.py

:: Start Frontend (PyServer) on Port 3000
echo 🎨 Starting Frontend on port 3000...
cd frontend
start /min "Studio-Frontend" python -m http.server 3000

echo --------------------------------------------------
echo ✅ Studio is now running!
echo 🌐 Frontend: http://localhost:3000
echo ⚙️  Backend : http://localhost:8000
echo --------------------------------------------------
pause
