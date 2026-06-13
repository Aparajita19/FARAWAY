# ============================================================
# main.py — AutoFleet AI Backend
# WHAT IT DOES:
#   - Sets up the FastAPI app
#   - Defines the /api/disrupt endpoint
#   - Receives disruption events from the frontend
#   - Calls the agent chain from agents.py
#   - Returns all agent responses to the frontend
# ============================================================

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from .agents import run_agent_chain

app = FastAPI()

# Allow frontend (React on port 5173) to talk to backend
app.add_middleware(
    CORSMiddleware,
    # Allow both Vite dev ports used locally
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------------------------------------------
# REQUEST MODEL
# This is the shape of data the frontend sends
# -----------------------------------------------------------
class DisruptionEvent(BaseModel):
    event_type: str       # e.g. "customer_unavailable" or "bike_breakdown"
    delivery_id: str      # e.g. "D-104"
    driver_id: str        # e.g. "DR-12"
    driver_name: str      # e.g. "Ravi Kumar"
    location: str         # e.g. "Koramangala, Bangalore"
    customer_name: str    # e.g. "Priya Sharma"

# -----------------------------------------------------------
# MAIN ENDPOINT
# Frontend calls POST /api/disrupt with a DisruptionEvent
# Backend runs the full agent chain and returns all responses
# -----------------------------------------------------------
@app.post("/api/disrupt")
async def handle_disruption(event: DisruptionEvent):
    result = await run_agent_chain(event.dict())
    return result

# -----------------------------------------------------------
# HEALTH CHECK
# -----------------------------------------------------------
@app.get("/")
def root():
    return {"status": "AutoFleet AI backend is running"}
