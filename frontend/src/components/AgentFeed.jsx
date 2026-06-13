import React from "react";
const agentMeta = {
  "Customer Agent": { code: "CUST", accent: "text-cyan-200", bar: "bg-cyan-300" },
  "Route Agent": { code: "ROUTE", accent: "text-blue-200", bar: "bg-blue-300" },
  "Reallocation Agent": { code: "ALLOC", accent: "text-violet-200", bar: "bg-violet-300" },
  "Driver Agent": { code: "DRVR", accent: "text-amber-200", bar: "bg-amber-300" },
  "Coordinator Agent": { code: "COORD", accent: "text-emerald-200", bar: "bg-emerald-300" },
};

const fallbackMeta = { code: "NODE", accent: "text-slate-200", bar: "bg-slate-300" };

export default function AgentFeed({ agentFeed, isLoading, activeDelivery }) {
  if (!activeDelivery && agentFeed.length === 0) {
    return (
      <div className="grid min-h-0 flex-1 place-items-center p-6 text-center">
        <div className="max-w-md">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg border border-cyan-300/25 bg-cyan-300/10 text-2xl font-black text-cyan-200">
            AI
          </div>
          <h3 className="mt-5 text-xl font-black text-white">Awaiting first disruption</h3>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Select Customer Unavailable or Bike Breakdown on a delivery card to activate the
            five-agent resolution chain.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-0 flex-1 overflow-y-auto p-5">
      <div className="mb-5 flex flex-col gap-2 rounded-md border border-blue-400/10 bg-black/20 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-[10px] font-black uppercase tracking-[0.26em] text-slate-500">
            Incident Target
          </div>
          <div className="mt-1 text-lg font-black text-white">{activeDelivery || "Resolved"}</div>
        </div>
        <div className="text-xs font-semibold text-slate-400">
          {agentFeed.length}/5 agents reported
        </div>
      </div>

      <div className="grid gap-4">
        {agentFeed.map((agent, index) => {
          const meta = agentMeta[agent.name] || fallbackMeta;

          return (
            <article
              key={`${agent.name}-${index}`}
              className="relative overflow-hidden rounded-lg border border-blue-400/15 bg-[#050a13] p-4"
            >
              <div className={`absolute left-0 top-0 h-full w-1 ${meta.bar}`} />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className={`text-[10px] font-black uppercase tracking-[0.26em] ${meta.accent}`}>
                    {meta.code}
                  </div>
                  <h3 className="mt-1 text-base font-black text-white">{agent.name}</h3>
                </div>
                <span className="rounded border border-blue-400/20 bg-blue-500/10 px-2 py-1 text-[10px] font-black text-blue-100">
                  Step {index + 1}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-300">{agent.response}</p>
            </article>
          );
        })}

        {isLoading && (
          <article className="rounded-lg border border-dashed border-cyan-300/30 bg-cyan-300/5 p-4">
            <div className="flex items-center gap-3">
              <span className="h-3 w-3 animate-pulse rounded-full bg-cyan-300 shadow-[0_0_18px_#67e8f9]" />
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.24em] text-cyan-200">
                  Processing
                </div>
                <p className="mt-1 text-sm font-semibold text-slate-300">
                  Next agent is evaluating the incident context.
                </p>
              </div>
            </div>
          </article>
        )}
      </div>
    </div>
  );
}

