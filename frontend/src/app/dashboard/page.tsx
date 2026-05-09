"use client";

import { useMemo } from "react";
import { useTelemetrySocket } from "@/hooks/useTelemetrySocket";
import { useTelemetryStore } from "@/store/useTelemetryStore";
import { LiveLineChart } from "@/components/charts/LiveLineChart";
import { ResolutionHeatmap } from "@/components/charts/ResolutionHeatmap";
import { ProcessSimulationPanel } from "@/components/panels/ProcessSimulationPanel";
import { AgentActivityPanel } from "@/components/panels/AgentActivityPanel";
import { MetricsPanel } from "@/components/panels/MetricsPanel";
import { ScenarioControls } from "@/components/controls/ScenarioControls";
import { ReplayControls } from "@/components/controls/ReplayControls";
import { EdgeCloudTopology } from "@/components/visuals/EdgeCloudTopology";

export default function DashboardPage() {
  useTelemetrySocket();
  const latest = useTelemetryStore((s) => s.latest);
  const frames = useTelemetryStore((s) => s.frames);
  const connected = useTelemetryStore((s) => s.connected);

  const chartData = useMemo(
    () =>
      frames.map((f) => ({
        t: f.ts.toFixed(1),
        setpoint: f.setpoint,
        output_aac: f.output_aac,
        output_baseline: f.output_baseline,
        kp: f.kp,
        ki: f.ki,
        kd: f.kd,
        jitter: f.jitter_metric,
        confidence: f.confidence,
        reward: f.reward,
        latency: f.latency_ms,
        control: f.control_aac,
      })),
    [frames],
  );

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto max-w-[1400px] space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-cyan-100">Agentic Adaptive Control Command Center</h1>
          <span className={`rounded px-3 py-1 text-xs ${connected ? "bg-emerald-700" : "bg-rose-700"}`}>
            {connected ? "LIVE CONNECTED" : "DISCONNECTED"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <ScenarioControls />
          <ReplayControls />
          <EdgeCloudTopology deploymentStatus={latest?.deployment_status} syncStatus={latest?.policy_sync_status} />
        </div>

        <ProcessSimulationPanel latest={latest} />
        <MetricsPanel latest={latest} />

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <LiveLineChart
            title="System Output vs Setpoint"
            data={chartData}
            series={[
              { key: "setpoint", color: "#22d3ee", name: "Setpoint" },
              { key: "output_aac", color: "#a78bfa", name: "AAC" },
              { key: "output_baseline", color: "#f43f5e", name: "Baseline" },
            ]}
          />
          <LiveLineChart
            title="PID Gain Adaptation"
            data={chartData}
            series={[
              { key: "kp", color: "#22d3ee", name: "Kp" },
              { key: "ki", color: "#34d399", name: "Ki" },
              { key: "kd", color: "#f59e0b", name: "Kd" },
            ]}
          />
          <LiveLineChart title="Jitter Visualization" data={chartData} series={[{ key: "jitter", color: "#f43f5e", name: "Noise/Jitter" }]} />
          <LiveLineChart title="UQ / Confidence" data={chartData} series={[{ key: "confidence", color: "#60a5fa", name: "Confidence" }]} />
          <LiveLineChart title="RL Reward" data={chartData} series={[{ key: "reward", color: "#a78bfa", name: "Reward" }]} />
          <LiveLineChart title="Control Latency" data={chartData} series={[{ key: "latency", color: "#f97316", name: "Latency (ms)" }]} />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <LiveLineChart title="Context Switching Timeline" data={chartData} series={[{ key: "control", color: "#22c55e", name: "Control Signal Proxy" }]} />
          <ResolutionHeatmap level={latest?.resolution_level ?? 4} />
          <AgentActivityPanel logs={latest?.agent_logs ?? []} />
        </div>
      </div>
    </main>
  );
}
