import { useState } from "react";
import { mockDeliveries } from "../data/deliveries";

const fallbackAgents = {
  customer_unavailable: [
    {
      name: "Customer Agent",
      response:
        "Customer is unavailable at the destination. Send an automated confirmation request and hold the handoff window for five minutes.",
    },
    {
      name: "Route Agent",
      response:
        "Current route can be paused without blocking nearby orders. Keep the vehicle within the same service zone for a fast retry.",
    },
    {
      name: "Reallocation Agent",
      response:
        "Assign the nearest flexible driver to cover follow-up delivery while the original driver continues with the next queued stop.",
    },
    {
      name: "Driver Agent",
      response:
        "Original driver should mark the attempt as customer unavailable and proceed to the next delivery after proof-of-arrival is logged.",
    },
    {
      name: "Coordinator Agent",
      response:
        "Final decision: reassign the delivery, notify the customer, and schedule a retry from the same zone once contact is restored.",
    },
  ],
  bike_breakdown: [
    {
      name: "Customer Agent",
      response:
        "Customer should receive a proactive delay message with a revised handoff estimate and an apology for the operational interruption.",
    },
    {
      name: "Route Agent",
      response:
        "Breakdown creates a hard stop on the current path. Dispatch from the nearest available route node to avoid cross-zone delay.",
    },
    {
      name: "Reallocation Agent",
      response:
        "Driver DR-12 is the best takeover candidate based on proximity and available load capacity.",
    },
    {
      name: "Driver Agent",
      response:
        "Original driver should switch to support status and wait for roadside assistance while package custody is transferred.",
    },
    {
      name: "Coordinator Agent",
      response:
        "Final decision: transfer the package to DR-12, update ETA, and keep the original driver out of rotation until vehicle status clears.",
    },
  ],
};

export function useAutoFleet() {
  const [deliveries, setDeliveries] = useState(mockDeliveries);
  const [agentFeed, setAgentFeed] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDelivery, setActiveDelivery] = useState(null);

  const completeDisruption = (delivery, agents) => {
    agents.forEach((agent, index) => {
      window.setTimeout(() => {
        setAgentFeed((prev) => [...prev, agent]);
      }, index * 800);
    });

    window.setTimeout(() => {
      setDeliveries((prev) =>
        prev.map((item) =>
          item.id === delivery.id
            ? { ...item, status: "reassigned", eta: "Updated", risk: "Resolved" }
            : item
        )
      );
      setIsLoading(false);
    }, agents.length * 800 + 500);
  };

  const triggerDisruption = async (delivery, eventType) => {
    setIsLoading(true);
    setAgentFeed([]);
    setActiveDelivery(delivery.id);

    try {
      const response = await fetch("http://localhost:8000/api/disrupt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_type: eventType,
          delivery_id: delivery.id,
          driver_id: delivery.driver_id,
          driver_name: delivery.driver_name,
          location: delivery.location,
          customer_name: delivery.customer_name,
        }),
      });

      if (!response.ok) {
        throw new Error("Backend returned an unsuccessful response.");
      }

      const data = await response.json();
      completeDisruption(delivery, data.agents);
    } catch (error) {
      console.error("Backend error:", error);
      completeDisruption(delivery, fallbackAgents[eventType]);
    }
  };

  return {
    deliveries,
    agentFeed,
    isLoading,
    activeDelivery,
    triggerDisruption,
  };
}
