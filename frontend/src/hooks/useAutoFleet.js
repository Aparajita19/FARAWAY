import { useState, useRef } from "react";
import { mockDeliveries } from "../data/deliveries";

export function useAutoFleet() {
  const [deliveries, setDeliveries] = useState(mockDeliveries);
  const [agentFeed, setAgentFeed] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeDelivery, setActiveDelivery] = useState(null);
  const [resolvedDelivery, setResolvedDelivery] = useState(null);
  const [stats, setStats] = useState({ totalResolved: 0, avgResolutionTime: 0 });
  const [history, setHistory] = useState([]);
  const startTimeRef = useRef(null);

  const triggerDisruption = async (delivery, eventType) => {
    setIsLoading(true);
    setAgentFeed([]);
    setActiveDelivery(delivery.id);
    setResolvedDelivery(null);
    startTimeRef.current = Date.now();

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

      // Reveal agents one by one with 800ms stagger
      data.agents.forEach((agent, index) => {
        setTimeout(() => {
          setAgentFeed((prev) => [...prev, agent]);
          if (index === data.agents.length - 1) {
            setIsLoading(false);
            setResolvedDelivery(data.final_decision);
          }
        }, (index + 1) * 800);
      });

      // After all agents, update delivery + stats + history
      setTimeout(() => {
        const duration = Math.round((Date.now() - startTimeRef.current) / 1000);

        setDeliveries((prev) =>
          prev.map((d) =>
            d.id === delivery.id ? { ...d, status: "reassigned", eta: "18 mins" } : d
          )
        );

        setStats((prev) => {
          const newTotal = prev.totalResolved + 1;
          const newAvg = Math.round(
            (prev.avgResolutionTime * prev.totalResolved + duration) / newTotal
          );
          return { totalResolved: newTotal, avgResolutionTime: newAvg };
        });

        setHistory((prev) => [
          {
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            deliveryId: delivery.id,
            eventType,
            summary: data.final_decision,
          },
          ...prev,
        ]);
      }, data.agents.length * 800 + 600);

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
    resolvedDelivery,
    stats,
    history,
    triggerDisruption,
  };
}
