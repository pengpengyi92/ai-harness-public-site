const whyCards = [
  {
    title: "Models Need Execution",
    body: "A strong model that cannot act inside real workflows remains limited. Harness gives the model a body."
  },
  {
    title: "Tasks Need Verification",
    body: "Real-world tasks require tests, checks, logs, benchmarks, review, and measurable completion."
  },
  {
    title: "Agents Need Risk Control",
    body: "Tool-using agents need permissions, sandboxing, audit trails, rollback, and human approval."
  },
  {
    title: "Long-Horizon Work Needs State",
    body: "Useful agents must manage context, memory, files, intermediate results, and multi-step progress."
  },
  {
    title: "AI Products Need Infrastructure",
    body: "The next generation of AI products will be built on execution infrastructure, not just chat interfaces."
  }
];

export default function ThesisSection() {
  return (
    <section id="thesis" className="section-shell">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="eyebrow">Core thesis</p>
          <h2 className="section-title">AI Harness is the trading system of model intelligence.</h2>
        </div>
        <div className="space-y-6 text-base leading-8 text-zinc-300 md:text-lg">
          <p>
            AI Agent Harness can be understood as the trading system of model intelligence. In
            quantitative trading, a trading system turns alpha signals into reliable order
            execution under constraints such as latency, concurrency, risk limits, state
            consistency, logging, and post-trade evaluation. Similarly, an AI harness turns model
            intelligence into reliable task execution through tool use, file-system interaction,
            terminal commands, tests, permissions, checkpoints, rollback, logging, and benchmarks.
          </p>
          <p>
            This analogy is especially important for the next generation of frontier AI systems.
            Strong model capability alone is like alpha without execution. To become useful in
            coding, research, enterprise, and quant workflows, the model needs an execution layer
            that can plan tasks, call tools, manage context, observe feedback, recover from errors,
            and produce verifiable deliverables. In this sense, AI Harness is not merely a product
            wrapper; it is the execution infrastructure that converts intelligence into production.
          </p>
        </div>
      </div>

      <div className="mt-20 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <p className="eyebrow">What it is</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">The system layer for task environments.</h3>
          <p className="mt-4 leading-7 text-zinc-300">
            AI Harness is the system layer that connects a model to real-world task environments.
            It gives the model access to tools, memory, files, terminals, APIs, browsers, tests,
            sandboxes, logs, permissions, and evaluation loops.
          </p>
          <p className="mt-4 leading-7 text-zinc-300">
            It is the execution layer that turns model capability into reliable, observable, and
            verifiable task completion.
          </p>
        </div>
        <div className="card">
          <p className="eyebrow">What it is not</p>
          <h3 className="mt-4 text-2xl font-semibold text-white">Not just a wrapper.</h3>
          <div className="mt-5 grid gap-3">
            {["Not just a chatbot UI.", "Not just a prompt wrapper.", "Not just an IDE plugin.", "Not just a demo layer."].map(
              (item) => (
                <div key={item} className="rounded-md border border-white/10 bg-ink/55 px-4 py-3 text-zinc-300">
                  {item}
                </div>
              )
            )}
          </div>
        </div>
      </div>

      <div className="mt-20">
        <p className="eyebrow">Why it matters</p>
        <h2 className="section-title">Execution infrastructure is the missing layer.</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {whyCards.map((card) => (
            <article key={card.title} className="card">
              <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400">{card.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
