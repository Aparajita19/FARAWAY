# ============================================================
# agents.py — AutoFleet AI Agent Logic
# WHAT IT DOES:
#   - Defines 5 agents, each as a function
#   - Each agent calls Claude API with a specific system prompt
#   - run_agent_chain() calls them in sequence, passing
#     each agent's output to the next one
# ============================================================

import anthropic
import os

client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

# -----------------------------------------------------------
# HELPER: Call Claude API
# Takes a system prompt and a user message, returns a string
# -----------------------------------------------------------
async def call_claude(system_prompt: str, user_message: str) -> str:
    message = client.messages.create(
        model="claude-sonnet-4-20250514",
        max_tokens=300,
        system=system_prompt,
        messages=[{"role": "user", "content": user_message}]
    )
    return message.content[0].text

# -----------------------------------------------------------
# AGENT 1: CUSTOMER AGENT
# Job: Figure out what the customer wants / their availability
# -----------------------------------------------------------
async def customer_agent(event: dict) -> str:
    system_prompt = """
    You are the Customer Agent in an autonomous delivery coordination system.
    Your job is to assess the customer's situation and suggest how to handle
    communication with them. Be brief — 1-2 sentences only.
    """
    user_message = f"""
    Disruption: {event['event_type']}
    Customer: {event['customer_name']}
    Delivery ID: {event['delivery_id']}
    Location: {event['location']}
    What should we communicate to the customer?
    """
    return await call_claude(system_prompt, user_message)

# -----------------------------------------------------------
# AGENT 2: ROUTE AGENT
# Job: Assess route impact of the disruption
# -----------------------------------------------------------
async def route_agent(event: dict, customer_response: str) -> str:
    system_prompt = """
    You are the Route Agent in an autonomous delivery coordination system.
    Your job is to assess the route impact and suggest rerouting if needed.
    Be brief — 1-2 sentences only.
    """
    user_message = f"""
    Disruption: {event['event_type']}
    Location: {event['location']}
    Customer Agent said: {customer_response}
    What is the route impact and what do you suggest?
    """
    return await call_claude(system_prompt, user_message)

# -----------------------------------------------------------
# AGENT 3: REALLOCATION AGENT
# Job: Find nearby drivers to take over if needed
# -----------------------------------------------------------
async def reallocation_agent(event: dict, customer_response: str, route_response: str) -> str:
    system_prompt = """
    You are the Reallocation Agent in an autonomous delivery coordination system.
    Your job is to find the best available nearby driver to take over a delivery.
    Always suggest a specific driver from the available list.
    Be brief — 1-2 sentences only.
    """
    user_message = f"""
    Disruption: {event['event_type']}
    Current Driver: {event['driver_name']} ({event['driver_id']})
    Customer Agent said: {customer_response}
    Route Agent said: {route_response}
    Available nearby drivers: Driver #8 (Suresh, 0.4km), Driver #12 (Arjun, 0.7km), Driver #15 (Meena, 1.1km)
    Who should take over this delivery?
    """
    return await call_claude(system_prompt, user_message)

# -----------------------------------------------------------
# AGENT 4: DRIVER AGENT
# Job: Handle the original driver's status
# -----------------------------------------------------------
async def driver_agent(event: dict, reallocation_response: str) -> str:
    system_prompt = """
    You are the Driver Agent in an autonomous delivery coordination system.
    Your job is to handle the original driver's status update.
    Be brief — 1-2 sentences only.
    """
    user_message = f"""
    Disruption: {event['event_type']}
    Driver: {event['driver_name']} ({event['driver_id']})
    Reallocation Agent decided: {reallocation_response}
    What is the status update for the original driver?
    """
    return await call_claude(system_prompt, user_message)

# -----------------------------------------------------------
# AGENT 5: COORDINATOR AGENT
# Job: Make the final decision based on all other agents
# -----------------------------------------------------------
async def coordinator_agent(event: dict, customer_response: str, route_response: str, reallocation_response: str, driver_response: str) -> str:
    system_prompt = """
    You are the Coordinator Agent — the final decision maker in an autonomous
    delivery coordination system. You receive inputs from all other agents
    and make the final call. State the final decision clearly and confidently.
    Be brief — 2-3 sentences max.
    """
    user_message = f"""
    Disruption: {event['event_type']}
    Delivery: {event['delivery_id']}

    Customer Agent: {customer_response}
    Route Agent: {route_response}
    Reallocation Agent: {reallocation_response}
    Driver Agent: {driver_response}

    What is your final decision?
    """
    return await call_claude(system_prompt, user_message)

# -----------------------------------------------------------
# MAIN CHAIN FUNCTION
# Called by main.py — runs all 5 agents in sequence
# Returns a dict with every agent's response
# -----------------------------------------------------------
async def run_agent_chain(event: dict) -> dict:
    customer_res = await customer_agent(event)
    route_res = await route_agent(event, customer_res)
    realloc_res = await reallocation_agent(event, customer_res, route_res)
    driver_res = await driver_agent(event, realloc_res)
    coordinator_res = await coordinator_agent(event, customer_res, route_res, realloc_res, driver_res)

    return {
        "delivery_id": event["delivery_id"],
        "event_type": event["event_type"],
        "agents": [
            {"name": "Customer Agent", "emoji": "👤", "response": customer_res},
            {"name": "Route Agent", "emoji": "📍", "response": route_res},
            {"name": "Reallocation Agent", "emoji": "🔄", "response": realloc_res},
            {"name": "Driver Agent", "emoji": "🚚", "response": driver_res},
            {"name": "Coordinator Agent", "emoji": "🧠", "response": coordinator_res},
        ],
        "final_decision": coordinator_res
    }
