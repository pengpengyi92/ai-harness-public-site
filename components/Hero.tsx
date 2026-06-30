const executionStack = [
  ["Model", "reasoning"],
  ["Context", "state"],
  ["Plan", "steps"],
  ["Tools", "actions"],
  ["Feedback", "observations"],
  ["Evaluation", "checks"],
  ["Delivery", "artifacts"]
];

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center pt-24">
      <div className="section-shell w-full">
        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-6 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-acid" />
            public research-engineering thesis
          </div>
          <h1 className="text-6xl font-semibold tracking-normal text-white md:text-8xl">AI Harness</h1>
          <p className="mt-5 text-xl text-zinc-300 md:text-2xl">
            The execution system of model intelligence.
          </p>
          <blockquote className="mx-auto mt-10 max-w-4xl text-3xl font-semibold leading-tight text-white md:text-5xl">
            Trading systems convert alpha into PnL.
            <br />
            <span className="text-acid">AI Harness converts intelligence into delivery.</span>
          </blockquote>
          <p className="mx-auto mt-8 max-w-3xl text-base leading-8 text-zinc-300 md:text-lg">
            A strong model is only the beginning. To complete real-world tasks, model intelligence
            needs context, tools, files, terminals, tests, permissions, feedback, evaluation, and
            reliable execution loops.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#thesis"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:bg-acid"
            >
              Explore the Thesis
            </a>
            <a
              href="#architecture"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyanline/70 hover:bg-white/5"
            >
              View Architecture
            </a>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-6xl">
          <div className="surface rounded-lg p-4 md:p-5">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
              <span className="font-mono text-xs text-zinc-400">execution_stack.v1</span>
              <span className="font-mono text-xs text-acid">observable / verifiable / recoverable</span>
            </div>
            <div className="grid gap-3 md:grid-cols-7">
              {executionStack.map(([label, detail], index) => (
                <div key={label} className="relative rounded-md border border-white/10 bg-ink/70 p-4">
                  <div className="font-mono text-[11px] text-zinc-500">0{index + 1}</div>
                  <div className="mt-5 text-sm font-semibold text-white">{label}</div>
                  <div className="mt-1 font-mono text-xs text-zinc-400">{detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
