"use client";

export function EdgeCloudTopology({
  deploymentStatus,
  syncStatus,
}: {
  deploymentStatus?: string;
  syncStatus?: string;
}) {
  return (
    <div className="rounded-xl border border-purple-900/50 bg-slate-950/70 p-4">
      <h3 className="mb-3 text-sm font-semibold text-purple-200">Edge-Cloud Topology</h3>
      <div className="flex items-center justify-between text-xs">
        <div className="rounded bg-slate-900 px-3 py-2 text-cyan-200">EDGE NODE</div>
        <div className="text-slate-400">==== telemetry / policy ===={">"}</div>
        <div className="rounded bg-slate-900 px-3 py-2 text-indigo-200">CLOUD ORCHESTRATOR</div>
      </div>
      <p className="mt-3 text-xs text-slate-300">Deploy: {deploymentStatus ?? "idle"} | Sync: {syncStatus ?? "in-sync"}</p>
    </div>
  );
}
