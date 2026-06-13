import React from "react";
import { disruptionTypes } from "../data/deliveries";

const statusStyles = {
  on_route: "border-cyan-300/30 bg-cyan-300/10 text-cyan-200",
  delayed: "border-amber-300/30 bg-amber-300/10 text-amber-200",
  reassigned: "border-blue-300/30 bg-blue-400/15 text-blue-100",
  delivered: "border-slate-400/20 bg-slate-400/10 text-slate-300",
};

const statusLabels = {
  on_route: "On Route",
  delayed: "Delayed",
  reassigned: "Reassigned",
  delivered: "Delivered",
};

export default function DeliveryCard({ delivery, isActive, isLoading, onDisrupt }) {
  return (
    <article
      className={`rounded-lg border bg-[#08111f] p-4 transition-all ${
        isActive
          ? "border-cyan-300/60 shadow-[0_0_36px_rgba(34,211,238,0.2)]"
          : "border-blue-400/15 hover:border-blue-300/35"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-black tracking-wide text-white">{delivery.id}</span>
            <span className="rounded bg-blue-500/10 px-2 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-blue-200">
              {delivery.vehicle}
            </span>
          </div>
          <p className="mt-2 text-sm font-semibold text-slate-300">{delivery.item}</p>
        </div>
        <span
          className={`shrink-0 rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${
            statusStyles[delivery.status]
          }`}
        >
          {statusLabels[delivery.status]}
        </span>
      </div>

      <div className="mt-4 grid gap-3 rounded-md border border-blue-400/10 bg-black/20 p-3 text-xs">
        <Info label="Driver" value={`${delivery.driver_name} / ${delivery.driver_id}`} />
        <Info label="Customer" value={delivery.customer_name} />
        <Info label="Current Zone" value={delivery.location} />
        <Info label="Destination" value={delivery.destination} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Stat label="ETA" value={delivery.eta} />
        <Stat label="Load" value={delivery.load} />
        <Stat label="Risk" value={delivery.risk} />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {disruptionTypes.map((type) => (
          <button
            key={type.id}
            disabled={isLoading}
            onClick={() => onDisrupt(delivery, type.id)}
            className={`rounded-md border px-3 py-3 text-left text-xs font-black uppercase tracking-[0.14em] transition ${
              isLoading
                ? "cursor-not-allowed border-slate-700 bg-slate-900/60 text-slate-600"
                : type.tone === "critical"
                  ? "border-rose-300/30 bg-rose-400/10 text-rose-100 hover:border-rose-200/70 hover:bg-rose-400/20"
                  : "border-amber-300/30 bg-amber-400/10 text-amber-100 hover:border-amber-200/70 hover:bg-amber-400/20"
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>
    </article>
  );
}

function Info({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-bold uppercase tracking-[0.16em] text-slate-500">{label}</span>
      <span className="truncate text-right font-semibold text-slate-200">{value}</span>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-md border border-blue-400/10 bg-[#06182d] px-3 py-2">
      <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">{label}</div>
      <div className="mt-1 truncate text-sm font-black text-white">{value}</div>
    </div>
  );
}
