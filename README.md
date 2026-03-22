# SmartDesk AI — Productivity Command Center

Built with **Google Gemini**, **ADK (Agent Development Kit)**, and **Cloud Run**.

---

## Features

- 📧 **Gmail** — Summarize unread emails, read threads, create drafts
- 📅 **Calendar** — List upcoming events, create and delete meetings
- 📁 **Drive** — Search files, list recent documents
- 🔍 **Web Search** — Real-time information lookup via Google Search

---

## Project Structure

```
smartdesk/
├── backend/           # FastAPI + ADK agents
│   ├── agent/         # Orchestrator + 4 sub-agents
│   ├── auth/          # Google OAuth 2.0
│   ├── main.py        # FastAPI entry point
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/          # React + Vite chat UI
│   └── src/
│       ├── App.jsx
│       └── components/
├── docker-compose.yml
└── README.md
```

---

## Setup

### 1. Google Cloud Setup

```bash
# Create project & enable APIs
gcloud services enable gmail.googleapis.com calendar-json.googleapis.com \
  drive.googleapis.com run.googleapis.com cloudbuild.googleapis.com

# Download OAuth credentials from GCP Console
# → APIs & Services → Credentials → OAuth 2.0 Client ID (Desktop)
# Save as backend/credentials.json
```

### 2. Environment Variables

```bash
cp backend/.env.example backend/.env
# Fill in: GOOGLE_API_KEY, GOOGLE_CLOUD_PROJECT
```

### 3. Run Locally

```bash
# Backend
cd backend
pip install -r requirements.txt
python main.py   # Opens browser for OAuth first run

# Frontend (new terminal)
cd frontend
npm install
npm run dev
```

### 4. Deploy to Cloud Run

```bash
cd backend
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/smartdesk-backend
gcloud run deploy smartdesk-backend \
  --image gcr.io/YOUR_PROJECT_ID/smartdesk-backend \
  --platform managed \
  --region asia-south1 \
  --allow-unauthenticated \
  --port 8080
```

---

## Usage Examples

| You say | SmartDesk does |
|---|---|
| "Summarize my unread emails" | Lists & summarizes inbox |
| "Schedule a meeting tomorrow at 3pm" | Creates Calendar event |
| "Find my project proposal in Drive" | Searches Drive files |
| "What's the latest news on AI?" | Google web search |

---

## Tech Stack

- **Backend**: Python, FastAPI, Google ADK, Gemini 1.5 Pro
- **Frontend**: React 18, Vite
- **Auth**: Google OAuth 2.0
- **Deploy**: Docker, Google Cloud Run
