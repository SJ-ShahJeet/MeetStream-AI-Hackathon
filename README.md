# Meetstream AI - Sales Intelligence System

A complete AI-powered sales intelligence platform with:
- 🤖 **Multi-agent AI system** for company research & insights
- 💻 **Web Dashboard** for meeting preparation & prospect research
- 🎯 **Chrome Extension** for real-time insights during Google Meet calls
- 🔗 **LinkedIn Integration** via Apify for profile data
- 🔐 **Scalekit SSO** for enterprise authentication

Built with OpenAI GPT-4, FastAPI, React, and Chrome Extensions.

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     Google Meet (Browser)                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Chrome Extension (salesstream-extension/)                 │  │
│  │  - Glassmorphism Overlay UI                                │  │
│  │  - WebSocket Client                                        │  │
│  │  - Real-time Insight Display                               │  │
│  └───────────────┬───────────────────────────────────────────┘  │
└──────────────────┼──────────────────────────────────────────────┘
                   │ WebSocket
                   │
┌──────────────────▼──────────────────────────────────────────────┐
│              FastAPI Backend (backend/)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  WebSocket Server + Agent Orchestrator                    │   │
│  └────┬─────────────────────────────────────────────────────┘   │
│       │                                                          │
│  ┌────▼──────────────────────────────────────────────────────┐  │
│  │  Multi-Agent System (Claude-powered)                       │  │
│  │  ├─ Research Agent      → Web scraping + analysis          │  │
│  │  ├─ Social Intelligence → LinkedIn insights                │  │
│  │  ├─ Review Analysis     → Customer sentiment               │  │
│  │  ├─ Conversation Agent  → Real-time transcript analysis    │  │
│  │  └─ Strategy Agent      → Synthesizes all insights         │  │
│  └────┬─────────────────────────────────────────────────────┘   │
│       │                                                          │
│  ┌────▼──────────────────────────────────────────────────────┐  │
│  │  MCP Servers (Data Sources)                               │  │
│  │  ├─ Web Scraper MCP    → Playwright scraping              │  │
│  │  ├─ LinkedIn MCP       → Professional network data         │  │
│  │  ├─ Review Sites MCP   → G2, Capterra, Reddit              │  │
│  │  └─ Meetstream MCP     → Transcript webhooks               │  │
│  └──────────────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────────────┘
                   │
              ┌────▼────┐
              │ OpenAI  │
              │ GPT-4o  │
              └─────────┘
```

## Features

### ✅ **Current Implementation**

**1. Web Dashboard (`frontend/`)**
- **Authentication:** Email login + Scalekit SSO (fully integrated)
- **Dashboard:** Quick actions, stats, recent activity
- **Profile Setup:** Configure your company information
- **Meeting Prep:** AI-powered prospect research with LinkedIn integration
- **Past Meetings:** Review insights and follow-ups

**2. Multi-Agent AI System (`backend/`)**
- **Research Agent:** Analyzes company websites
- **Social Intelligence:** LinkedIn data extraction (via Apify)
- **Review Analysis:** Customer sentiment from review sites
- **Conversation Agent:** Real-time transcript analysis
- **Strategy Agent:** Synthesizes insights into battle cards

**3. Chrome Extension (`salesstream-extension/`)**
- Beautiful glassmorphism overlay in Google Meet
- WebSocket connection to backend
- Real-time insight display during calls
- Draggable, minimizable interface

**4. Integrations**
- **OpenAI GPT-4o:** All AI agents
- **Apify:** LinkedIn profile & company scraping (ready to enable)
- **Scalekit:** Enterprise SSO authentication (fully integrated - needs credentials)
- **Playwright:** Web scraping with MCP protocol

### Roadmap (Future Phases)

🔄 **Phase 2: Meetstream Integration**
- Real-time transcription from Google Meet
- Conversation agent triggers on transcript events
- Objection detection and handling

🔄 **Phase 3: Enhanced Data Sources**
- Full LinkedIn API integration
- G2/Capterra/Reddit scraping
- Knowledge base integration (battle cards, playbooks)

✅ **Phase 4: Scalekit Authentication - COMPLETED**
- ✅ OAuth2 SSO flow implemented
- ✅ Token management (access + refresh)
- ✅ User session handling
- 🔄 Multi-tenant organization support (ready)
- 🔄 CRM integrations (Salesforce, HubSpot) - future
- 🔄 Deal history context - future

🔄 **Phase 5: Advanced Features**
- Post-call analysis and summaries
- Next steps automation
- CRM auto-logging

## Getting Started

### Prerequisites

- Python 3.9+
- Node.js (optional, for extension development)
- Chrome browser
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Quick Start (All Services)

```bash
# Start everything at once (Backend + Frontend)
./start-all.sh
```

This will start:
- ✅ Backend API on `http://localhost:8000`
- ✅ Frontend Dashboard on `http://localhost:5173`

**Then:**
- Open `http://localhost:5173` in browser
- Login with any email
- Start preparing meetings!

---

### Manual Setup (Individual Services)

#### 1. Backend Setup

```bash
cd backend

# Create .env file
cp .env.example .env

# Add your OpenAI API key
nano .env  # Add: OPENAI_API_KEY=sk-proj-...

# Start backend
./start.sh  # Mac/Linux
# OR
start.bat   # Windows
```

Backend runs on: `http://localhost:8000`

#### 2. Frontend Dashboard Setup

```bash
cd frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

Frontend runs on: `http://localhost:5173`

#### 3. Chrome Extension Setup (Optional)

1. Open Chrome → `chrome://extensions/`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `salesstream-extension/` folder
5. Pin extension to toolbar

### Usage

#### Step 1: Start the Backend

```bash
cd backend
./start.sh
```

Wait for the message: `✅ Starting FastAPI server on http://localhost:8000`

#### Step 2: Configure Research

1. Click the Meetstream AI extension icon in Chrome toolbar
2. Enter the target company's website URL (e.g., `https://example.com`)
3. (Optional) Add competitor URLs, one per line
4. Click "Start Research"

#### Step 3: Join a Google Meet

1. Navigate to `meet.google.com` and join any meeting
2. The glassmorphism overlay will appear automatically
3. As agents complete their research, insights will populate in real-time

#### Step 4: View Insights

The overlay shows three sections:

- **Real-time Insights**: Company research, competitor analysis, social intelligence
- **Suggested Responses**: Battle cards and talking points
- **Next Steps**: Recommended follow-up actions

You can:
- Drag the overlay anywhere on screen
- Minimize it with the `−` button
- Close it with the `×` button

## Project Structure

```
meetstream-ai/
├── backend/
│   ├── agents/                   # AI agents
│   │   ├── research_agent.py
│   │   ├── conversation_agent.py
│   │   ├── social_intelligence_agent.py
│   │   ├── review_analysis_agent.py
│   │   └── strategy_agent.py
│   ├── mcp_servers/              # MCP protocol servers
│   │   ├── web_scraper_mcp/
│   │   ├── linkedin_mcp/
│   │   ├── review_sites_mcp/
│   │   └── meetstream_mcp/
│   ├── services/                 # Core services
│   │   ├── claude_client.py
│   │   ├── websocket_manager.py
│   │   └── agent_orchestrator.py
│   ├── main.py                   # FastAPI app entry point
│   ├── requirements.txt
│   ├── .env.example
│   └── start.sh / start.bat
│
├── salesstream-extension/        # Chrome extension
│   ├── manifest.json
│   ├── content.js                # Overlay + WebSocket client
│   ├── popup.html                # Extension popup
│   ├── popup.js
│   ├── styles.css
│   └── icons/
│
└── README.md                     # This file
```

## API Endpoints

### WebSocket

**`ws://localhost:8000/ws`**

Connected Chrome extensions communicate via WebSocket for real-time updates.

**Messages from Extension to Backend:**
```json
{
  "type": "start_research",
  "company_url": "https://example.com",
  "competitor_urls": ["https://competitor.com"]
}
```

**Messages from Backend to Extension:**
```json
{
  "type": "insight",
  "insight_type": "company_research",
  "title": "Company Analysis: Example Inc",
  "content": "Analysis summary...",
  "priority": "high",
  "source": "Research Agent"
}
```

### REST API

**`GET /`** - Health check
**`GET /health`** - Detailed health check with active connections
**`POST /api/research`** - Trigger research job (alternative to WebSocket)
**`POST /webhook/meetstream`** - Receive Meetstream transcription webhooks

## Configuration

### Environment Variables (.env)

```env
# Required
OPENAI_API_KEY=sk-proj-...

# Server
HOST=0.0.0.0
PORT=8000
DEBUG=True

# Scalekit SSO Authentication (Optional)
# Get these from https://app.scalekit.com/
SCALEKIT_ENVIRONMENT_URL=https://your-environment.scalekit.com
SCALEKIT_CLIENT_ID=your_client_id_here
SCALEKIT_CLIENT_SECRET=your_client_secret_here

# Apify LinkedIn Scraping (Optional)
APIFY_TOKEN=your_apify_token_here

# Meetstream Transcription (Optional)
MEETSTREAM_WEBHOOK_SECRET=your_webhook_secret_here
```

### Setting Up Scalekit SSO

Scalekit is now fully integrated! To enable enterprise SSO authentication:

**1. Create Scalekit Account**
- Sign up at https://www.scalekit.com/
- Create a new environment for your application

**2. Get Credentials**
- Go to your Scalekit dashboard
- Navigate to: Settings → Environment Details
- Copy these three values:
  - Environment URL (e.g., `https://yourcompany.scalekit.com`)
  - Client ID
  - Client Secret

**3. Configure Backend**
Add to `backend/.env`:
```env
SCALEKIT_ENVIRONMENT_URL=https://yourcompany.scalekit.com
SCALEKIT_CLIENT_ID=skc_test_xxxxxxxxxxxxx
SCALEKIT_CLIENT_SECRET=sks_test_xxxxxxxxxxxxx
```

**4. Install Scalekit SDK**
```bash
cd backend
source venv/bin/activate
pip install -r requirements.txt  # Includes scalekit-sdk-python
```

**5. Configure Redirect URIs**
In your Scalekit dashboard, add these redirect URIs:
- `http://localhost:5173/auth/callback` (development)
- `https://yourdomain.com/auth/callback` (production)

**6. Test SSO Flow**
- Start backend and frontend
- Go to http://localhost:5173/login
- Click "SSO with Scalekit" button
- Complete authentication
- Get redirected back to dashboard

**Backend Endpoints:**
- `GET /auth/scalekit/login` - Initiates SSO flow
- `GET /auth/scalekit/callback` - Handles OAuth callback
- `POST /auth/scalekit/refresh` - Refreshes access token
- `GET /auth/scalekit/logout` - Returns logout URL

**Frontend Pages:**
- `src/pages/Login.jsx` - SSO button with redirect
- `src/pages/AuthCallback.jsx` - Handles OAuth callback

### Extension Configuration

The extension connects to `ws://localhost:8000/ws` by default.

To change the backend URL, edit `content.js`:

```javascript
class WebSocketManager {
  constructor() {
    this.backendUrl = 'ws://your-server.com/ws';  // Change this
    // ...
  }
}
```

## Development

### Adding a New Agent

1. Create `backend/agents/your_agent.py`:

```python
class YourAgent:
    def __init__(self, claude_client):
        self.claude_client = claude_client
        self.system_prompt = "You are..."

    async def analyze(self, data):
        # Your agent logic
        result = await self.claude_client.simple_prompt(...)
        return result
```

2. Register in `agent_orchestrator.py`:

```python
from agents.your_agent import YourAgent

self.agents = {
    "your_agent": YourAgent(self.claude_client),
    # ... other agents
}
```

3. Use in orchestration workflows

### Adding a New MCP Server

1. Create `backend/mcp_servers/your_mcp/server.py`
2. Implement MCP protocol methods
3. Connect to agents as needed

## Troubleshooting

### Extension shows "Disconnected"

- Check that the backend is running: `curl http://localhost:8000/health`
- Check browser console for WebSocket errors (F12 → Console)
- Verify CORS settings in `.env`

### "OPENAI_API_KEY not found" error

- Edit `backend/.env` and add your API key
- Restart the backend server

### Playwright installation fails

```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
playwright install chromium
```

### Extension not appearing in Google Meet

- Reload the extension in `chrome://extensions/`
- Hard refresh the Google Meet page (Ctrl+Shift+R)
- Check console for errors (F12)

## API Costs

This system uses OpenAI GPT-4o for all AI agents. Approximate costs:

- **Research Agent**: ~2,000 tokens/company ($0.005 per company with GPT-4o)
- **Strategy Agent**: ~3,000 tokens/synthesis ($0.008 per research job)
- **Conversation Agent**: ~500 tokens/transcript snippet ($0.001 per message)

**Estimated**: $0.015-0.03 per company research, $0.001 per transcript analysis

Use GPT-4o-mini for cheaper costs (~15x cheaper than GPT-4o).

## Contributing

This is a custom project for sales intelligence. Future contributions welcome for:

- Additional MCP servers (Salesforce, HubSpot, etc.)
- Enhanced UI/UX in extension
- Post-call analysis features
- Multi-language support

## License

Proprietary - Internal use only

## Support

For issues or questions:
1. Check the Troubleshooting section above
2. Review backend logs (`backend/` terminal output)
3. Check browser console (F12) for extension errors

---

**Built with** ❤️ **using OpenAI GPT-4, FastAPI, and Chrome Extensions**
