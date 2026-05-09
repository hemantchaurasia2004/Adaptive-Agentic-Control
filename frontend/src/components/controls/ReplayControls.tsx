"use client";

import { useTelemetryStore } from "@/store/useTelemetryStore";

export function ReplayControls() {
  const replayMode = useTelemetryStore((s) => s.replayMode);
  const setReplayMode = useTelemetryStore((s) => s.setReplayMode);
  const speedMultiplier = useTelemetryStore((s) => s.speedMultiplier);
  const setSpeedMultiplier = useTelemetryStore((s) => s.setSpeedMultiplier);

  return (
    <div className="rounded-lg border border-indigo-900/50 bg-slate-950/70 p-3">
      <p className="mb-2 text-xs text-indigo-300">Replay & Speed</p>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setReplayMode(!replayMode)}
          className="rounded bg-indigo-700 px-3 py-1 text-xs text-white"
        >
          {replayMode ? "Disable Replay" : "Enable Replay"}
        </button>
        <input
          type="range"
          min={0.5}
          max={3}
          step={0.5}
          value={speedMultiplier}
          onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
        />
        <span className="text-xs text-slate-200">{speedMultiplier.toFixed(1)}x</span>
      </div>
    </div>
  );
}
