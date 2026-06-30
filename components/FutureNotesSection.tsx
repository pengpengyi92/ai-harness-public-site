const notes = [
  "DeepSeek Harness Thesis",
  "Claude Code / Codex Deconstruction",
  "Mini Harness 001",
  "Harness Evaluation Benchmarks",
  "Trading System Analogy",
  "Agent Risk Control",
  "Research Workflow Harness",
  "Quant Workflow Harness"
];

export default function FutureNotesSection() {
  return (
    <section id="notes" className="section-shell border-t border-white/10">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Public notes / future work</p>
          <h2 className="section-title">Future Notes</h2>
          <p className="section-copy">
            These notes are placeholders for public research artifacts. Each topic can later become
            a Markdown note, demo, or technical write-up.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {notes.map((note) => (
            <div key={note} className="rounded-lg border border-white/10 bg-white/[0.035] p-4">
              <div className="font-medium text-white">{note}</div>
              <div className="mt-2 font-mono text-xs text-zinc-500">planned</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
