# SOP: Local Deployment
**Version:** 1.0

## 🎯 Goal
Ensure the AI Testcase Generator Studio is accessible via fixed ports (3000/8000) consistently.

## 🏗️ Deployment Specification
- **Frontend**: Served on `http://localhost:3000` via Python `http.server`.
- **Backend**: Served on `http://localhost:8000` via FastAPI (`uvicorn`).

## ⚙️ Launch Procedure
1. Run `start_studio.bat` in the root directory.
2. The script will automatically:
   - Identify and kill stale processes on target ports.
   - Launch Backend in a minimized window.
   - Launch Frontend in a minimized window.
3. Access UI at `http://localhost:3000`.

## 🚨 Troubleshooting
- If "Access Denied", run the `.bat` as Administrator.
- If Ollama is not detected, check if `ollama serve` is running in another terminal.
