# AutoFleet AI
### Autonomous multi-agent coordination system for last-mile delivery disruptions

---

## Problem It Solves

Last-mile delivery is the most expensive and failure-prone part of logistics. When a disruption happens — driver breakdown, customer unavailable, wrong address — human dispatchers scramble to coordinate across multiple systems. AutoFleet AI replaces that scramble with 5 specialized AI agents that automatically coordinate, decide, and resolve any disruption in seconds.

---

## How the Agent Chain Works

```
Disruption Event (POST /api/disrupt)
        ↓
 [👤] Customer Agent   →  Decides customer communication action
        ↓
 [📍] Route Agent      →  Assesses route impact, picks optimal path
        ↓
 [🔄] Reallocation Agent → Assigns the nearest available driver
        ↓
 [🚚] Driver Agent     →  Updates original driver status
        ↓
 [🧠] Coordinator Agent →  Sees ALL above outputs, issues final binding decision
        ↓
   Dashboard updates — delivery marked Reassigned, history logged
```

Each agent is a separate Claude API call with a focused system prompt. Every agent receives all previous agents' outputs as context before deciding, so the Coordinator Agent has full situational awareness.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18 + Tailwind CSS + Vite    |
| Backend   | Python FastAPI + Uvicorn          |
| AI        | Anthropic Claude API (claude-sonnet-4-6) |
| State     | In-memory (no database)           |
| Transport | REST API (no WebSockets)          |

---

## Setup

### 1. Backend

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
uvicorn main:app --reload
# Runs on http://localhost:8000
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## Demo Flow

1. Open **http://localhost:5173**
2. See 4 active deliveries on the left and live stats at the top
3. Click any disruption button on a delivery card:
   - **🚫 Customer Unavailable** — triggers customer re-scheduling flow
   - **🔧 Bike Breakdown** — triggers driver reassignment
   - **🏠 Wrong Address** — triggers address resolution
   - **🚦 Traffic Block** — triggers route recalculation
   - **📦 Package Damaged** — triggers damage protocol
4. Watch 5 agents respond sequentially on the right panel (800ms apart)
5. Green **✅ Resolved** banner appears with the coordinator's final decision
6. Delivery card status updates to **Reassigned**
7. Stats bar updates (Disruptions Resolved, Avg Resolution Time)
8. Disruption logged in Session History below the feed

---

## Project Structure

```
autofleet-ai/
├── backend/
│   ├── main.py          ← FastAPI app + /api/disrupt endpoint
│   ├── agents.py        ← 5 agents + sequential chain logic
│   ├── requirements.txt
│   └── .env.example     ← Copy to .env and add ANTHROPIC_API_KEY
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── components/
│   │   │   ├── Dashboard.jsx          ← Main layout
│   │   │   ├── DeliveryCard.jsx       ← Delivery card + disruption buttons
│   │   │   ├── AgentFeed.jsx          ← Live agent response feed
│   │   │   ├── StatsBar.jsx           ← 4 live stat cards
│   │   │   └── DisruptionHistory.jsx  ← Session disruption log
│   │   ├── hooks/
│   │   │   └── useAutoFleet.js        ← State + API + stats + history
│   │   └── data/
│   │       └── deliveries.js          ← Mock deliveries + disruption types
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

---

## Notes

- Never commit `.env` — it contains your API key
- All delivery data is mock/hardcoded — no database required
- Agents run sequentially; each one sees all previous outputs
- Adjust the 800ms reveal delay in `useAutoFleet.js` if needed
