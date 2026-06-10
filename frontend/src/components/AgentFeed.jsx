// ============================================================
// AgentFeed.jsx — Live Agent Response Feed
// Shows agent responses appearing one by one
// ============================================================

export default function AgentFeed({ agentFeed, isLoading, activeDelivery }) {
  if (!activeDelivery && agentFeed.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center text-gray-400 gap-3 py-16">
        <span className="text-5xl">🤖</span>
        <p className="text-sm font-medium">No disruption triggered yet</p>
        <p className="text-xs">Click a disruption button on any delivery card to watch the agents respond in real time.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      {activeDelivery && (
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-1">
          Handling disruption for {activeDelivery}
        </div>
      )}

      {agentFeed.map((agent, index) => (
        <div
          key={index}
          className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-3"
        >
          <div className="text-2xl">{agent.emoji}</div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-gray-800">{agent.name}</span>
            <span className="text-sm text-gray-600">{agent.response}</span>
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="bg-white border border-dashed border-gray-300 rounded-2xl p-4 flex gap-3 items-center">
          <div className="text-2xl animate-pulse">⏳</div>
          <span className="text-sm font-semibold text-gray-400">Agent thinking...</span>
        </div>
      )}
    </div>
  );
}
