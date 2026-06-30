const components = [
  ["Context Management", "Keeps task, repo, memory, and user intent visible across long workflows."],
  ["Tool Use", "Routes model decisions into concrete tool calls and observable actions."],
  ["Terminal Execution", "Runs commands, reads output, and recovers from failures."],
  ["File-System Interaction", "Reads, edits, creates, and verifies files with clear scope control."],
  ["Codebase Understanding", "Builds a map of local architecture, contracts, tests, and dependencies."],
  ["Task Planning", "Turns a goal into steps, checkpoints, and completion criteria."],
  ["Checkpointing", "Records progress so the system can resume or audit intermediate states."],
  ["Rollback", "Protects workflows by making risky actions reversible where possible."],
  ["Permission Control", "Defines what the agent may do and when human approval is required."],
  ["Sandboxing", "Runs actions inside bounded execution environments."],
  ["Logging", "Keeps traces of actions, outputs, assumptions, and decisions."],
  ["Observability", "Makes task progress and failure modes inspectable."],
  ["Testing", "Uses automated checks to verify behavior and reduce silent errors."],
  ["Benchmarking", "Measures repeatable performance across tasks and environments."],
  ["Evaluation", "Scores completion, correctness, latency, cost, reliability, and recovery."],
  ["Human Review", "Keeps humans in the loop for judgment, safety, and final approval."],
  ["Delivery Artifacts", "Produces diffs, PRs, reports, notes, benchmarks, or workflow outputs."],
  ["Workflow Memory", "Preserves reusable context and lessons across sessions."]
];

export default function ComponentsGrid() {
  return (
    <section id="components" className="section-shell border-y border-white/10 bg-white/[0.018]">
      <p className="eyebrow">Components</p>
      <h2 className="section-title">The harness is a stack, not a prompt.</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {components.map(([title, body]) => (
          <article key={title} className="card">
            <h3 className="text-base font-semibold text-white">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-zinc-400">{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
