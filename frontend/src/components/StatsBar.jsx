export default function StatsBar({ deliveries, stats }) {
  const activeCount = deliveries.filter(
    (d) => d.status === "on_route" || d.status === "delayed"
  ).length;

  const cards = [
    { label: "Active Deliveries",    value: activeCount,                                          icon: "🚚", color: "#00F5FF" },
    { label: "Disruptions Resolved", value: stats.totalResolved,                                  icon: "✅", color: "#7B2FFF" },
    { label: "Avg Resolution Time",  value: stats.avgResolutionTime > 0 ? `${stats.avgResolutionTime}s` : "--", icon: "⏱", color: "#00F5FF" },
    { label: "Agents Online",        value: 5,                                                    icon: "🤖", color: "#4ade80" },
  ];

  return (
    <div
      className="flex gap-4 px-8 py-4"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.07)" }}
    >
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex-1 rounded-xl px-4 py-3 flex items-center gap-3"
          style={{ backgroundColor: "#12121A", border: "1px solid #1E1E2E" }}
        >
          <span className="text-xl">{card.icon}</span>
          <div>
            <div className="text-2xl font-bold" style={{ color: card.color }}>
              {card.value}
            </div>
            <div className="text-xs" style={{ color: "#A0A0B0" }}>
              {card.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
