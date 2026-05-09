"use client";

export function AgentActivityPanel({ logs = [] }: { logs: string[] }) {
  return (
    <div className="rounded-xl border border-violet-900/50 bg-slate-950/70 p-3">
      <h3 className="mb-2 text-sm font-semibold text-violet-200">Agent Activity</h3>
      <div className="space-y-2 text-xs">
        {logs.slice(-6).map((log, idx) => (
          <div key={`${log}-${idx}`} className="rounded bg-slate-900/90 px-2 py-1 text-slate-200">
            {log}
          </div>
        ))}
      </div>
    </div>
  );
}
