import { disruptionTypes } from "../data/deliveries";

const STATUS_STYLES = {
  on_route:   { bg: "rgba(34,197,94,0.08)",   text: "#4ade80", border: "rgba(34,197,94,0.3)",   label: "On Route"   },
  delayed:    { bg: "rgba(234,179,8,0.08)",   text: "#facc15", border: "rgba(234,179,8,0.3)",   label: "Delayed"    },
  reassigned: { bg: "rgba(0,245,255,0.08)",   text: "#00F5FF", border: "rgba(0,245,255,0.3)",   label: "Reassigned" },
  delivered:  { bg: "rgba(107,114,128,0.08)", text: "#9ca3af", border: "rgba(107,114,128,0.3)", label: "Delivered"  },
};

const BTN_COLORS = {
  orange: { bg: "rgba(249,115,22,0.08)",  border: "rgba(249,115,22,0.3)",  text: "#fb923c" },
  red:    { bg: "rgba(239,68,68,0.08)",   border: "rgba(239,68,68,0.3)",   text: "#f87171" },
  purple: { bg: "rgba(123,47,255,0.08)",  border: "rgba(123,47,255,0.3)",  text: "#c084fc" },
  yellow: { bg: "rgba(234,179,8,0.08)",   border: "rgba(234,179,8,0.3)",   text: "#facc15" },
};

export default function DeliveryCard({ delivery, isActive, isDimmed, isLoading, onDisrupt }) {
  const s = STATUS_STYLES[delivery.status] || STATUS_STYLES.on_route;

  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-3 transition-all duration-300"
      style={{
        backgroundColor: "#12121A",
        border: isActive ? "1px solid rgba(0,245,255,0.5)" : "1px solid #1E1E2E",
        boxShadow: isActive ? "0 0 24px rgba(0,245,255,0.12)" : "none",
        opacity: isDimmed ? 0.4 : 1,
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="font-bold text-sm tracking-wide" style={{ color: "#00F5FF" }}>
          {delivery.id}
        </span>
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ background: s.bg, color: s.text, border: `1px solid ${s.border}` }}
        >
          {s.label}
        </span>
      </div>

      {/* Item */}
      <p className="text-xs" style={{ color: "#A0A0B0" }}>
        {delivery.item}
      </p>

      {/* Info rows */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm">🚚</span>
          <span className="text-xs" style={{ color: "#FFFFFF" }}>{delivery.driver_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm">👤</span>
          <span className="text-xs" style={{ color: "#FFFFFF" }}>{delivery.customer_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm">📍</span>
          <span className="text-xs" style={{ color: "#A0A0B0" }}>{delivery.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm">⏱</span>
          <span className="text-xs font-medium" style={{ color: "#FFFFFF" }}>
            ETA: {delivery.eta}
          </span>
        </div>
      </div>

      {/* Disruption buttons grid */}
      <div className="grid grid-cols-2 gap-1.5 mt-1">
        {disruptionTypes.map((type) => {
          const c = BTN_COLORS[type.color] || BTN_COLORS.orange;
          return (
            <button
              key={type.id}
              disabled={isLoading}
              onClick={() => onDisrupt(delivery, type.id)}
              className="text-xs font-semibold py-1.5 px-2 rounded-xl transition-all duration-200"
              style={{
                background: isLoading ? "rgba(255,255,255,0.03)" : c.bg,
                border: isLoading ? "1px solid rgba(255,255,255,0.06)" : `1px solid ${c.border}`,
                color: isLoading ? "rgba(255,255,255,0.2)" : c.text,
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
            >
              {type.emoji} {type.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
