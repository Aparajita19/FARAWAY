# 🚚 AutoFleet AI
### Autonomous Multi-Agent Coordination System for Last-Mile Deliveries

---

## 📁 Project Structure

```
autofleet-ai/
├── backend/
│   ├── main.py          ← FastAPI app + /api/disrupt endpoint
│   ├── agents.py        ← 5 agents + chaining logic
│   ├── requirements.txt
│   └── .env.example     ← Copy to .env and add your API key
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── components/
│       │   ├── Dashboard.jsx       ← Main layout
│       │   ├── DeliveryCard.jsx    ← Delivery card
│       │   └── AgentFeed.jsx       ← Live agent feed
│       ├── hooks/
│       │   └── useAutoFleet.js     ← State + API calls
│       └── data/
│           └── deliveries.js       ← Mock data
```

---

## 🚀 How to Run

### Backend
```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
uvicorn main:app --reload
# Runs on http://localhost:8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

---

## 🎯 Demo Flow

1. Open the dashboard
2. See 4 active deliveries on the left
3. Click "Customer Unavailable" on any delivery
4. Watch 5 agents respond one by one on the right
5. Delivery card status updates to "Reassigned"
6. Click "Bike Breakdown" on another delivery
7. Same flow, different reasoning

---

## ⚠️ Notes

- Never commit `.env` to GitHub
- All delivery data is mock/hardcoded
- Agents run sequentially — each one sees previous outputs
- Adjust the 800ms delay in `useAutoFleet.js` if needed
