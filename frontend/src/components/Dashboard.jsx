// ============================================================
// Dashboard.jsx — Main Dashboard Layout
// Top navbar + delivery cards on left + agent feed on right
// ============================================================

import { useAutoFleet } from "../hooks/useAutoFleet";
import DeliveryCard from "./DeliveryCard";
import AgentFeed from "./AgentFeed";

export default function Dashboard() {
  const {
    deliveries,
    agentFeed,
    isLoading,
    activeDelivery,
    triggerDisruption,
  } = useAutoFleet();

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <nav className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🚚</span>
          <span className="text-xl font-bold text-gray-900">AutoFleet AI</span>
          <span className="text-xs bg-blue-100 text-blue-600 font-semibold px-2 py-1 rounded-full">
            LIVE
          </span>
        </div>
        <div className="text-sm text-gray-400">
          Autonomous Multi-Agent Delivery Coordination
        </div>
      </nav>

      <div className="flex gap-6 p-8 max-w-7xl mx-auto">
        <div className="flex flex-col gap-4 w-[420px] shrink-0">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest">
            Active Deliveries ({deliveries.length})
          </h2>
          {deliveries.map((delivery) => (
            <DeliveryCard
              key={delivery.id}
              delivery={delivery}
              isActive={activeDelivery === delivery.id}
              isLoading={isLoading}
              onDisrupt={triggerDisruption}
            />
          ))}
        </div>

        <div className="flex-1 bg-gray-100 rounded-2xl p-6 min-h-[500px]">
          <h2 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">
            Agent Activity Feed
          </h2>
          <AgentFeed
            agentFeed={agentFeed}
            isLoading={isLoading}
            activeDelivery={activeDelivery}
          />
        </div>
      </div>
    </div>
  );
}
