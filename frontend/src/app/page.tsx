export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-14 text-slate-100">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-2xl border border-cyan-900/50 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-8">
          <p className="text-sm text-cyan-300">BTP Research Platform</p>
          <h1 className="mt-3 text-4xl font-bold text-cyan-100">
            Agentic Adaptive Control (AAC)
          </h1>
          <p className="mt-3 max-w-3xl text-slate-300">
            Augmenting cerebellar memory-based DD-PID using hierarchical reinforcement
            learning, uncertainty awareness, and edge-cloud orchestration for
            autonomous industrial control.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded bg-cyan-600 px-4 py-2 text-sm" href="/dashboard">
              Open Live Dashboard
            </a>
            <a className="rounded border border-cyan-700 px-4 py-2 text-sm" href="/research">
              View Research Insights
            </a>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-lg font-semibold text-cyan-200">Problem</h2>
            <p className="mt-2 text-sm text-slate-300">
              Traditional CMAC-DDPID controllers show jitter, context blindness, and low
              uncertainty awareness in dynamic cyber-physical environments.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-lg font-semibold text-cyan-200">Solution</h2>
            <p className="mt-2 text-sm text-slate-300">
              AAC combines contextual agents, adaptive resolution memory, and cloud policy
              optimization with safe fallback pipelines.
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <h2 className="text-lg font-semibold text-cyan-200">Features</h2>
            <p className="mt-2 text-sm text-slate-300">
              HRL-inspired adaptation, uncertainty quantification, edge-cloud deployment
              sync, adaptive deadband, and live telemetry visualization.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
