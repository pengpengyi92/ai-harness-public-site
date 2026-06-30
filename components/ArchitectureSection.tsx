const architecture = [
  {
    title: "Model Intelligence",
    body: "The base reasoning, coding, language, and domain capability of the model."
  },
  {
    title: "Context System",
    body: "Manages task context, repo context, memory, files, user intent, and long-horizon state."
  },
  {
    title: "Planning System",
    body: "Turns vague goals into executable steps, checkpoints, and recovery paths."
  },
  {
    title: "Tool Router",
    body: "Selects and calls tools such as shell, file editor, browser, API, test runner, database, or search."
  },
  {
    title: "Execution Environment",
    body: "Runs actions in a controlled environment with sandboxing, permissions, observability, and rollback."
  },
  {
    title: "Feedback Loop",
    body: "Reads test results, terminal output, errors, user feedback, logs, and intermediate state."
  },
  {
    title: "Evaluation System",
    body: "Measures task completion, correctness, latency, cost, reliability, safety, and recovery ability."
  },
  {
    title: "Delivery",
    body: "Produces verifiable outputs such as diffs, reports, PRs, benchmark results, research notes, or workflow artifacts."
  }
];

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="section-shell">
      <p className="eyebrow">Core architecture</p>
      <h2 className="section-title">From model intelligence to delivery.</h2>
      <p className="section-copy">
        The harness turns a capable model into a system that can act, observe, recover, and ship
        outputs that can be checked.
      </p>

      <div className="mt-12 overflow-hidden rounded-lg border border-white/10 bg-panel/70">
        <div className="grid border-b border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-zinc-400 md:grid-cols-4">
          <span>pipeline</span>
          <span className="hidden md:block">control</span>
          <span className="hidden md:block">feedback</span>
          <span className="hidden md:block">artifact</span>
        </div>
        <div className="grid gap-px bg-white/10 md:grid-cols-4">
          {architecture.map((step, index) => (
            <article key={step.title} className="bg-ink p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-cyanline">0{index + 1}</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>
              <h3 className="mt-7 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
