export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
        <p>
          AI Harness is a public research-engineering note on turning model intelligence into
          reliable execution.
        </p>
        <p className="font-mono text-zinc-500">Built by Pengyi.</p>
      </div>
    </footer>
  );
}
