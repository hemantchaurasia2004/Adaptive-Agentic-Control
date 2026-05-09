"use client";

export function ArchitectureDiagram() {
  return (
    <div className="rounded-xl border border-cyan-900/50 bg-slate-950/70 p-4">
      <h3 className="mb-3 text-sm font-semibold text-cyan-200">AAC Architecture</h3>
      <div className="grid grid-cols-3 gap-2 text-xs text-slate-200">
        <div className="rounded bg-slate-900 p-3">Edge Agents: Control, Jitter, Confidence</div>
        <div className="rounded bg-slate-900 p-3">Mid Agent: Resolution Adaptation</div>
        <div className="rounded bg-slate-900 p-3">Cloud: Orchestration + Policy Deploy</div>
      </div>
    </div>
  );
}
