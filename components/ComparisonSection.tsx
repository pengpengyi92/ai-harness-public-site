const tradingItems = [
  "Alpha signal",
  "Strategy logic",
  "Risk checks",
  "Order routing",
  "Execution",
  "Market feedback",
  "Logs",
  "PnL attribution",
  "Backtest",
  "Post-trade analysis"
];

const harnessItems = [
  "Model intelligence",
  "Task planning",
  "Permission checks",
  "Tool routing",
  "Task execution",
  "Execution feedback",
  "Logs",
  "Delivery attribution",
  "Benchmark",
  "Post-task evaluation"
];

function StackList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="card">
      <h3 className="text-2xl font-semibold text-white">{title}</h3>
      <div className="mt-6 grid gap-2">
        {items.map((item, index) => (
          <div key={item} className="flex items-center gap-3 rounded-md border border-white/10 bg-ink/60 px-3 py-2.5">
            <span className="font-mono text-xs text-zinc-500">{String(index + 1).padStart(2, "0")}</span>
            <span className="text-sm text-zinc-300">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ComparisonSection() {
  return (
    <section id="comparison" className="section-shell border-y border-white/10 bg-white/[0.018]">
      <div className="mx-auto max-w-4xl text-center">
        <p className="eyebrow">System analogy</p>
        <h2 className="section-title mx-auto">Trading system vs AI Harness</h2>
        <p className="section-copy mx-auto">
          Both systems transform abstract intelligence into concrete execution under real-world
          constraints.
        </p>
      </div>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        <StackList title="Quant / Trading System" items={tradingItems} />
        <StackList title="AI Agent Harness" items={harnessItems} />
      </div>
    </section>
  );
}
