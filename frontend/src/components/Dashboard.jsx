import { useAutoFleet } from "../hooks/useAutoFleet";
import DeliveryCard from "./DeliveryCard";
import AgentFeed from "./AgentFeed";
import StatsBar from "./StatsBar";
import DisruptionHistory from "./DisruptionHistory";

export default function Dashboard() {
  const {
    deliveries,
    agentFeed,
    isLoading,
    activeDelivery,
    resolvedDelivery,
    stats,
    history,
    triggerDisruption,
  } = useAutoFleet();

  return (
    <div className="min-h-screen font-sans" style={{ backgroundColor: "#0A0A0F" }}>
      {/* Navbar */}
      <nav
        className="px-8 py-4 flex items-center justify-between"
        style={{ backgroundColor: "#0A0A0F", borderBottom: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🚚</span>
          <span className="text-xl font-bold text-white">AutoFleet AI</span>
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(0,245,255,0.08)",
              border: "1px solid rgba(0,245,255,0.3)",
              boxShadow: "0 0 10px rgba(0,245,255,0.2)",
              color: "#00F5FF",
            }}
          >
            LIVE
          </span>
        </div>
        <div className="text-sm" style={{ color: "#A0A0B0" }}>
          Autonomous Multi-Agent Delivery Coordination
        </div>
      </nav>

      {/* Stats bar */}
      <StatsBar deliveries={deliveries} stats={stats} />

      {/* Main layout */}
      <div className="flex gap-6 p-8 max-w-7xl mx-auto">
        {/* Left column — delivery cards */}
        <div className="flex flex-col gap-4 w-[360px] shrink-0">
          <h2
            className="text-xs font-bold uppercase tracking-widest"
            style={{ color: "#A0A0B0" }}
          >
            Active Deliveries ({deliveries.length})
          </h2>
          {deliveries.map((delivery) => (
            <DeliveryCard
              key={delivery.id}
              delivery={delivery}
              isActive={activeDelivery === delivery.id}
              isDimmed={activeDelivery !== null && activeDelivery !== delivery.id}
              isLoading={isLoading}
              onDisrupt={triggerDisruption}
            />
          ))}
        </div>

        {/* Right column — agent feed + history */}
        <div
          className="flex-1 rounded-2xl p-6"
          style={{ backgroundColor: "#12121A", minHeight: "600px" }}
        >
          <h2
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: "#A0A0B0" }}
          >
            Agent Activity Feed
          </h2>
          <AgentFeed
            agentFeed={agentFeed}
            isLoading={isLoading}
            activeDelivery={activeDelivery}
            resolvedDelivery={resolvedDelivery}
          />
          <DisruptionHistory history={history} />
        </div>
      </div>
    </div>
  );
}
