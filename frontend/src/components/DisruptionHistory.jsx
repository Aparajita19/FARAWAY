const EVENT_LABELS = {
  customer_unavailable: "Customer Unavailable",
  bike_breakdown:       "Bike Breakdown",
  wrong_address:        "Wrong Address",
  traffic_block:        "Traffic Block",
  package_damaged:      "Package Damaged",
};

const EVENT_COLORS = {
  customer_unavailable: "#fb923c",
  bike_breakdown:       "#f87171",
  wrong_address:        "#c084fc",
  traffic_block:        "#facc15",
  package_damaged:      "#f87171",
};

export default function DisruptionHistory({ history }) {
  if (history.length === 0) return null;

  return (
    <div className="mt-6">
      <div
        className="text-xs font-bold uppercase tracking-widest mb-3"
        style={{ color: "#A0A0B0" }}
      >
        Session History
      </div>
      <div className="flex flex-col gap-2">
        {history.map((item, index) => {
          const accent = EVENT_COLORS[item.eventType] || "#A0A0B0";
          return (
            <div
              key={index}
              className="rounded-xl px-4 py-3"
              style={{
                backgroundColor: "#0D0D14",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs" style={{ color: "#A0A0B0" }}>
                  {item.timestamp}
                </span>
                <span className="text-xs font-bold" style={{ color: "#00F5FF" }}>
                  {item.deliveryId}
                </span>
                <span
                  className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{
                    background: `${accent}18`,
                    color: accent,
                    border: `1px solid ${accent}40`,
                  }}
                >
                  {EVENT_LABELS[item.eventType]}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "#A0A0B0" }}>
                {item.summary.length > 130
                  ? item.summary.slice(0, 130) + "…"
                  : item.summary}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
