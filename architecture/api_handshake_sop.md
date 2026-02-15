# SOP: API Handshake & Health Check
**Version:** 1.0

## 🎯 Goal
Verify connectivity between the application layers and the local Ollama service.

## 🏗️ Layered Execution
1. **Tool**: `tools/handshake.py`
2. **Logic**: Send a "READY" check request.
3. **Success Criteria**: HTTP 200 + valid JSON response containing `{"status": "READY"}`.
