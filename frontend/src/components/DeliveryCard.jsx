// ============================================================
// DeliveryCard.jsx — Single Delivery Card
// Shows one delivery with disruption trigger buttons
// ============================================================

import { disruptionTypes } from "../data/deliveries";

const statusColors = {
  on_route: "bg-green-100 text-green-700",
  delayed: "bg-yellow-100 text-yellow-700",
  reassigned: "bg-blue-100 text-blue-700",
  delivered: "bg-gray-100 text-gray-500",
};

const statusLabels = {
  on_route: "On Route",
  delayed: "Delayed",
  reassigned: "Reassigned",
  delivered: "Delivered",
};

export default function DeliveryCard({ delivery, isActive, isLoading, onDisrupt }) {
  return (
    <div className={`rounded-2xl border p-4 flex flex-col gap-3 transition-all
      ${isActive ? "border-blue-500 shadow-lg shadow-blue-100" : "border-gray-200"}
      bg-white`}
    >
      <div className="flex items-center justify-between">
        <span className="font-bold text-gray-800 text-sm">{delivery.id}</span>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${statusColors[delivery.status]}`}>
          {statusLabels[delivery.status]}
        </span>
      </div>

      <p className="text-gray-500 text-xs">{delivery.item}</p>

      <div className="flex flex-col gap-1 text-sm">
        <div className="flex items-center gap-2">
          <span>🚚</span>
          <span className="text-gray-700">{delivery.driver_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>👤</span>
          <span className="text-gray-700">{delivery.customer_name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>📍</span>
          <span className="text-gray-500 text-xs">{delivery.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <span>⏱</span>
          <span className="text-gray-700 font-medium">ETA: {delivery.eta}</span>
        </div>
      </div>

      <div className="flex gap-2 mt-1">
        {disruptionTypes.map((type) => (
          <button
            key={type.id}
            disabled={isLoading}
            onClick={() => onDisrupt(delivery, type.id)}
            className={`flex-1 text-xs font-semibold py-2 px-2 rounded-xl border transition-all
              ${isLoading
                ? "opacity-40 cursor-not-allowed bg-gray-100 border-gray-200 text-gray-400"
                : type.color === "red"
                  ? "bg-red-50 border-red-200 text-red-600 hover:bg-red-100"
                  : "bg-orange-50 border-orange-200 text-orange-600 hover:bg-orange-100"
              }`}
          >
            {type.emoji} {type.label}
          </button>
        ))}
      </div>
    </div>
  );
}
