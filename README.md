<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/10dfb53b-01e5-4827-b831-c16382bedd2a

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`


Here are the exact commands and environment variable setups to start both the Python Forensic Engine and the Frontend/Express Gateway in two separate terminals.

Prerequisites: Environment Configuration (.env)

Your root file .env is configured with:

env
# Gemini API Key
GEMINI_API_KEY="YOUR_GEMINI_API_KEY"
# App & Server URLs
APP_URL="MY_APP_URL"
VITE_BACKEND_URL=http://localhost:3000
# AI Detection Threshold (30%)
AI_DETECTION_THRESHOLD=0.30
# Python Forensic Engine Port
FORENSIC_ENGINE_PORT=5050
Terminal 1: Python Forensic Engine (Start This First)

Open your first terminal (PowerShell) and run:

powershell
# 1. Navigate to the forensic engine folder
cd d:\ForenXAI-New-main\forensic-engine
# 2. (Optional) Activate your virtual environment if you created one
# .\venv\Scripts\activate
# 3. Set environment variables
$env:PORT="5050"
$env:AI_DETECTION_THRESHOLD="0.30"
# 4. Start the engine
python main.py

(Alternatively with uvicorn: uvicorn main:app --host 127.0.0.1 --port 5050)

NOTE

Do not add --reload on Windows, as file writes to temp_maps can trigger child process locks with PyTorch.

Terminal 2: Frontend & Express Gateway (Start This Second)

Open a second terminal (PowerShell) in the project root and run:

powershell
# 1. Ensure you are in the root directory
cd d:\ForenXAI-New-main
# 2. Set environment variables (also loaded automatically from .env)
$env:PORT="3000"
$env:FORENSIC_ENGINE_PORT="5050"
$env:VITE_BACKEND_URL="http://localhost:3000"
# 3. Start the unified development server
npm run dev
Access the Application
Web UI & Investigation Workspace: http://localhost:3000
Express Backend Health Check: http://localhost:3000/api/health
Python Engine Docs (Swagger UI): http://127.0.0.1:5050/docs