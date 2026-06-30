export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink px-5 py-10 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 text-sm text-zinc-400 md:flex-row md:items-start md:justify-between">
        <div className="max-w-2xl space-y-3">
          <p>
          AI Harness is a public research-engineering note on turning model intelligence into
          reliable execution.
          </p>
          <p className="text-zinc-500">
            Original concept, architecture, writing, and implementation by Pengyi Peng.
            Unauthorized copying, scraping, redistribution, or derivative use without attribution is
            prohibited.
          </p>
        </div>
        <p className="font-mono text-zinc-500">© 2026 Pengyi Peng. All rights reserved.</p>
      </div>
    </footer>
  );
}
