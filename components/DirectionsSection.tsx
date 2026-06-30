const directions = [
  {
    title: "Coding Harness",
    body: "Repo understanding, file editing, terminal commands, test execution, error recovery, diff generation, and PR workflow.",
    tag: "software"
  },
  {
    title: "Research Harness",
    body: "Paper reading, method extraction, literature graphing, code reproduction, experiment tracking, and research note generation.",
    tag: "research"
  },
  {
    title: "Quant Harness",
    body: "Data ingestion, factor research, backtesting, risk reporting, strategy diagnostics, and execution monitoring.",
    tag: "quant"
  },
  {
    title: "Enterprise Workflow Harness",
    body: "Document processing, internal tools, approval flows, database actions, reporting, and human-in-the-loop operations.",
    tag: "enterprise"
  }
];

export default function DirectionsSection() {
  return (
    <section id="directions" className="section-shell">
      <p className="eyebrow">Research / engineering directions</p>
      <h2 className="section-title">Four practical surfaces for harness research.</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {directions.map((direction) => (
          <article key={direction.title} className="card">
            <span className="mono-chip">{direction.tag}</span>
            <h3 className="mt-6 text-2xl font-semibold text-white">{direction.title}</h3>
            <p className="mt-4 leading-7 text-zinc-300">{direction.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
