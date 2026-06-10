// ============================================================
// useAutoFleet.js — Custom React Hook
// Manages all app state and API calls
// ============================================================

import { useState } from "react";
import { mockDeliveries } from "../data/deliveries";

export function useAutoFleet() {
  const [deliveries, setDeliveries] = useState(mockDeliveries);
  const [agentFeed, setAgentFeed] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDelivery, setActiveDelivery] = useState(null);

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

      const data = await response.json();

      // Show agents one by one with a delay for live feel
      data.agents.forEach((agent, index) => {
        setTimeout(() => {
          setAgentFeed((prev) => [...prev, agent]);
        }, index * 800);
      });

      setTimeout(() => {
        setDeliveries((prev) =>
          prev.map((d) =>
            d.id === delivery.id
              ? { ...d, status: "reassigned", eta: "Updated" }
              : d
          )
        );
        setIsLoading(false);
      }, data.agents.length * 800 + 500);

    } catch (error) {
      console.error("Backend error:", error);
      setIsLoading(false);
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
