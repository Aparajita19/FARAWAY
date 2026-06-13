const AGENT_COLORS = {
  "Customer Agent":     "#00F5FF",  // cyan
  "Route Agent":        "#7B2FFF",  // purple
  "Reallocation Agent": "#fb923c",  // orange
  "Driver Agent":       "#60a5fa",  // blue
  "Coordinator Agent":  "#ffffff",  // white
};

export default function AgentFeed({ agentFeed, isLoading, activeDelivery, resolvedDelivery }) {
  // Empty state
  if (!activeDelivery && agentFeed.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center gap-3 py-24">
        <span className="text-5xl">🤖</span>
        <p className="text-sm font-medium" style={{ color: "#A0A0B0" }}>
          No disruption triggered yet.
        </p>
        <p className="text-xs" style={{ color: "rgba(160,160,176,0.5)" }}>
          Click a button on any delivery card.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {activeDelivery && (
        <div
          className="text-xs font-semibold uppercase tracking-widest mb-1"
          style={{ color: "rgba(160,160,176,0.6)" }}
        >
          Handling disruption for {activeDelivery}
        </div>
      )}

      {agentFeed.map((agent, index) => {
        const accent = AGENT_COLORS[agent.name] || "#6b7280";
        return (
          <div
            key={index}
            className="animate-slide-up rounded-2xl p-4 flex gap-3"
            style={{
              backgroundColor: "#0D0D14",
              border: "1px solid rgba(255,255,255,0.06)",
              borderLeft: `3px solid ${accent}`,
            }}
          >
            <div className="text-2xl shrink-0">{agent.emoji}</div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-bold text-white">{agent.name}</span>
              <span className="text-sm leading-relaxed" style={{ color: "#A0A0B0" }}>
                {agent.response}
              </span>
            </div>
          </div>
        );
      })}

      {isLoading && (
        <div
          className="rounded-2xl p-4 flex gap-3 items-center animate-pulse"
          style={{
            backgroundColor: "#0D0D14",
            border: "1px dashed rgba(255,255,255,0.1)",
          }}
        >
          <div className="text-2xl">⏳</div>
          <span className="text-sm font-semibold" style={{ color: "#A0A0B0" }}>
            Agent thinking...
          </span>
        </div>
      )}

      {/* Resolved banner */}
      {!isLoading && resolvedDelivery && (
        <div
          className="animate-slide-up rounded-2xl p-4 flex gap-3 items-start mt-1"
          style={{
            background: "rgba(34,197,94,0.06)",
            border: "1px solid rgba(34,197,94,0.25)",
          }}
        >
          <span className="text-xl shrink-0">✅</span>
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-bold" style={{ color: "#4ade80" }}>
              Resolved
            </span>
            <span className="text-xs leading-relaxed" style={{ color: "#A0A0B0" }}>
              {resolvedDelivery}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
