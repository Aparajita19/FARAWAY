import React from "react";
import { useAutoFleet } from "../hooks/useAutoFleet";
import DeliveryCard from "./DeliveryCard";
import AgentFeed from "./AgentFeed";

const navItems = [
  { label: "Live Ops", active: true },
  { label: "Agent Intelligence" },
  { label: "Resolution Log" },
];

export default function Dashboard() {
  const {
    deliveries,
    agentFeed,
    isLoading,
    activeDelivery,
    triggerDisruption,
  } = useAutoFleet();

  const reassignedCount = deliveries.filter((d) => d.status === "reassigned").length;
  const activeCount = deliveries.filter((d) => d.status !== "delivered").length;
  const showResolutionPanel = Boolean(activeDelivery || isLoading || agentFeed.length);
  const numericEtas = deliveries
    .map((delivery) => Number.parseInt(delivery.eta, 10))
    .filter((eta) => Number.isFinite(eta));
  const avgEta = numericEtas.length
    ? Math.round(numericEtas.reduce((sum, eta) => sum + eta, 0) / numericEtas.length)
    : 0;

  return (
    <div className="min-h-screen bg-[#030914] text-slate-100 font-sans">
      <div className="flex min-h-screen">
        <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-blue-400/10 bg-[#080b14]">
          <div className="border-b border-blue-400/10 px-5 py-5">
            <div className="text-lg font-black tracking-tight text-white">AutoFleet AI</div>
            <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.32em] text-cyan-300">
              Command Center
            </div>
          </div>

          <div className="px-5 py-5">
            <div className="rounded-lg border border-blue-400/15 bg-blue-950/30 p-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-500">
                Active Nodes
              </div>
              <div className="mt-2 flex items-end gap-2">
                <span className="text-3xl font-black text-white">{activeCount}</span>
                <span className="mb-1 text-xs font-semibold text-cyan-300">online</span>
              </div>
            </div>
          </div>

          <nav className="flex flex-1 flex-col gap-1 px-3">
            {navItems.map((item) => (
              <button
                key={item.label}
                className={`flex items-center justify-between rounded-md px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.2em] transition ${
                  item.active
                    ? "bg-blue-500/15 text-cyan-200 ring-1 ring-blue-400/20"
                    : "text-slate-500 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                {item.label}
                {item.active && <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_#67e8f9]" />}
              </button>
            ))}
          </nav>

          <div className="px-5 py-5">
            <button className="w-full rounded-md bg-cyan-300 px-4 py-3 text-xs font-black uppercase tracking-[0.22em] text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.22)]">
              Deploy Agent
            </button>
            <div className="mt-5 grid grid-cols-2 gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500">
              <span>Diagnostics</span>
              <span>Help</span>
            </div>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col md:pr-[390px] lg:pr-[430px]">
          <header className="sticky top-0 z-20 border-b border-blue-400/10 bg-[#050914]/95 px-4 py-4 backdrop-blur sm:px-6 xl:px-8">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded border border-cyan-300/40 bg-cyan-300/10 px-2 py-1 text-[10px] font-black uppercase tracking-[0.28em] text-cyan-200">
                    Real-time Ops
                  </span>
                  <span className="rounded border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-blue-200">
                    Mumbai Grid
                  </span>
                </div>
                <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                  Fleet Disruption Console
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
                  Monitor active deliveries, trigger disruption scenarios, and watch the
                  autonomous agent chain coordinate a resolution in sequence.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <Metric label="Active" value={activeCount} />
                <Metric label="Reassigned" value={reassignedCount} />
                <Metric label="Avg ETA" value={`${avgEta}m`} />
              </div>
            </div>
          </header>

          <section className="flex-1 p-4 sm:p-6 xl:p-8">
            <div className="mx-auto max-w-[820px]">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-black uppercase tracking-[0.22em] text-white">
                    Live Fleet Queue
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-500">
                    {deliveries.length} deliveries awaiting incident simulation
                  </p>
                </div>
                <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] text-cyan-200">
                  Online
                </span>
              </div>

              <div className="flex flex-col gap-4">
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
            </div>
          </section>
        </main>

        <aside
          className={`fixed bottom-0 right-0 top-0 z-30 flex w-[390px] max-w-[92vw] flex-col border-l border-blue-400/15 bg-[#07111f] shadow-[0_0_44px_rgba(14,165,233,0.12)] transition-transform duration-300 ease-out md:w-[430px] ${
            showResolutionPanel ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="border-b border-blue-400/10 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-black tracking-tight text-white">
                    Resolution Chain
                  </h2>
                </div>
                <div className="flex items-center gap-2 rounded-md border border-blue-400/20 bg-black/20 px-3 py-2">
                  <span className={`h-2 w-2 rounded-full ${isLoading ? "bg-amber-300" : "bg-cyan-300"}`} />
                  <span className="text-[10px] font-black uppercase tracking-[0.22em] text-slate-300">
                    {isLoading ? "Processing" : "Standing By"}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-5 text-slate-500">
                Live agent responses stay pinned here while the fleet queue remains usable.
              </p>
            </div>

            <AgentFeed
              agentFeed={agentFeed}
              isLoading={isLoading}
              activeDelivery={activeDelivery}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Metric({ label, value }) {
  return (
    <div className="min-w-24 rounded-lg border border-blue-400/15 bg-[#08182a] px-4 py-3">
      <div className="text-[10px] font-bold uppercase tracking-[0.24em] text-slate-500">
        {label}
      </div>
      <div className="mt-1 text-2xl font-black text-white">{value}</div>
    </div>
  );
}
