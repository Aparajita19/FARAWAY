import os
import asyncio
from dotenv import load_dotenv
from pathlib import Path

# Load .env located next to this file (backend/.env)
base_dir = Path(__file__).resolve().parent
load_dotenv(dotenv_path=base_dir / '.env')

# Try import fallbacks to avoid common 'google' namespace issues across envs
try:
    import google.generativeai as genai
except Exception:
    try:
        import generativeai as genai
    except Exception as e:
        raise ImportError(
            "Google Generative AI SDK not found. Install with: `pip install google-generative-ai` "
            "or `pip install generativeai`. Original error: " + str(e)
        )

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))
model = genai.GenerativeModel("gemini-1.5-flash")

# Fail fast with a clear message when the API key is missing
if not os.getenv("GEMINI_API_KEY"):
    raise RuntimeError(
        "GEMINI_API_KEY is not set. Create a backend/.env with GEMINI_API_KEY=your_key "
        "or set the environment variable before starting the app. See backend/.env.example."
    )


async def call_claude(system_prompt: str, user_message: str) -> str:
    prompt = system_prompt + "\n\n" + user_message
    try:
        response = await asyncio.to_thread(model.generate_content, prompt)
        return response.text
    except Exception as e:
        # Log the error and return a safe fallback so the API doesn't 500.
        # This keeps the frontend from hanging when the configured model is unavailable.
        print("Model call error:", repr(e))
        return f"[agent-error] Model call failed: {e}"


async def customer_agent(event: dict) -> str:
    system_prompt = (
        "You are the Customer Agent in AutoFleet AI's autonomous resolution system. "
        "Your role: determine the exact action to take for customer communication — "
        "notify, reschedule, or redirect. Respond in 1-2 sentences. "
        "Be direct and decisive. You are an autonomous system, not an assistant."
    )
    user_message = (
        f"Disruption: {event['event_type']}\n"
        f"Customer: {event['customer_name']}\n"
        f"Delivery: {event['delivery_id']} at {event['location']}\n"
        f"What is the customer action?"
    )
    return await call_claude(system_prompt, user_message)


async def route_agent(event: dict, customer_response: str) -> str:
    system_prompt = (
        "You are the Route Agent in AutoFleet AI's autonomous resolution system. "
        "Your role: assess route impact and state the optimal rerouting decision. "
        "Include estimated time impact. Respond in 1-2 sentences. Be specific and final."
    )
    user_message = (
        f"Disruption: {event['event_type']}\n"
        f"Location: {event['location']}\n"
        f"Customer Agent: {customer_response}\n"
        f"What is the route decision?"
    )
    return await call_claude(system_prompt, user_message)


async def reallocation_agent(event: dict, customer_response: str, route_response: str) -> str:
    system_prompt = (
        "You are the Reallocation Agent in AutoFleet AI's autonomous resolution system. "
        "Your role: identify and assign the best available nearby driver. "
        "Always name a specific driver with their distance. Respond in 1-2 sentences. "
        "State the reassignment as a done decision, not a recommendation."
    )
    user_message = (
        f"Disruption: {event['event_type']}\n"
        f"Current driver: {event['driver_name']} ({event['driver_id']})\n"
        f"Customer Agent: {customer_response}\n"
        f"Route Agent: {route_response}\n"
        f"Available nearby: Driver #8 Suresh (0.4km), Driver #12 Arjun (0.7km), Driver #15 Meena (1.1km)\n"
        f"Who takes over?"
    )
    return await call_claude(system_prompt, user_message)


async def driver_agent(event: dict, reallocation_response: str) -> str:
    system_prompt = (
        "You are the Driver Agent in AutoFleet AI's autonomous resolution system. "
        "Your role: update the original driver's status and assign their next action. "
        "Respond in 1-2 sentences. State what has been done, not what should be done."
    )
    user_message = (
        f"Disruption: {event['event_type']}\n"
        f"Driver: {event['driver_name']} ({event['driver_id']})\n"
        f"Reallocation Agent: {reallocation_response}\n"
        f"What is the driver status update?"
    )
    return await call_claude(system_prompt, user_message)


async def coordinator_agent(
    event: dict,
    customer_response: str,
    route_response: str,
    reallocation_response: str,
    driver_response: str,
) -> str:
    system_prompt = (
        "You are the Coordinator Agent — the final authority in AutoFleet AI's autonomous resolution system. "
        "You have full context from all agents. State the final resolution in 2-3 sentences: "
        "what was done, who is now responsible, and the updated ETA. "
        "This is the system's binding decision. Be confident and specific."
    )
    user_message = (
        f"Disruption: {event['event_type']} on delivery {event['delivery_id']}\n\n"
        f"Customer Agent: {customer_response}\n"
        f"Route Agent: {route_response}\n"
        f"Reallocation Agent: {reallocation_response}\n"
        f"Driver Agent: {driver_response}\n\n"
        f"Final resolution?"
    )
    return await call_claude(system_prompt, user_message)


async def run_agent_chain(event: dict) -> dict:
    customer_res    = await customer_agent(event)
    route_res       = await route_agent(event, customer_res)
    realloc_res     = await reallocation_agent(event, customer_res, route_res)
    driver_res      = await driver_agent(event, realloc_res)
    coordinator_res = await coordinator_agent(event, customer_res, route_res, realloc_res, driver_res)

    return {
        "delivery_id": event["delivery_id"],
        "event_type":  event["event_type"],
        "agents": [
            {"name": "Customer Agent",     "emoji": "👤", "response": customer_res},
            {"name": "Route Agent",        "emoji": "📍", "response": route_res},
            {"name": "Reallocation Agent", "emoji": "🔄", "response": realloc_res},
            {"name": "Driver Agent",       "emoji": "🚚", "response": driver_res},
            {"name": "Coordinator Agent",  "emoji": "🧠", "response": coordinator_res},
        ],
        "final_decision": coordinator_res,
    }
