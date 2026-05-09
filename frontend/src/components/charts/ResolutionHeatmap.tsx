"use client";

export function ResolutionHeatmap({ level }: { level: number }) {
  return (
    <div className="rounded-xl border border-indigo-900/50 bg-slate-950/70 p-3">
      <h3 className="mb-2 text-sm font-semibold text-indigo-200">Resolution Adaptation Heatmap</h3>
      <div className="grid grid-cols-8 gap-1">
        {Array.from({ length: 64 }, (_, idx) => {
          const intensity = ((idx % 8) + 1) / 8;
          const active = idx < level * 4;
          return (
            <div
              key={idx}
              className="h-5 rounded-sm"
              style={{
                background: active
                  ? `rgba(99,102,241,${Math.max(0.2, intensity)})`
                  : "rgba(30,41,59,0.6)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
