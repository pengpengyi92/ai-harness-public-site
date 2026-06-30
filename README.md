# AI Harness Public Site

This repository hosts a public website about AI Harness: the execution system of model intelligence.

> Trading systems convert alpha into PnL.  
> AI Harness converts intelligence into delivery.

## Thesis

AI Harness is the system layer that connects model intelligence to real-world task environments. It gives models the ability to work with context, tools, files, terminals, APIs, tests, logs, permissions, feedback loops, and evaluation systems.

The central analogy is simple:

- Quant trading systems convert alpha signals into executable orders and measurable PnL.
- AI harness systems convert model intelligence into reliable task execution and verifiable delivery.

Strong models are only the beginning. Useful AI systems need an execution layer that can plan, act, observe, recover, evaluate, and produce artifacts that humans can inspect.

## Site Structure

```text
ai-harness-public-site/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    Hero.tsx
    ThesisSection.tsx
    ComparisonSection.tsx
    ArchitectureSection.tsx
    ComponentsGrid.tsx
    DirectionsSection.tsx
    FutureNotesSection.tsx
    Footer.tsx
  content/
    thesis.md
    future-notes.md
```

## Local Development

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

The site will be available at `http://localhost:3000`.

## Build

Build the static site:

```bash
npm run build
```

For GitHub Pages project deployment:

```bash
npm run build:github
```

On Windows PowerShell, if you do not use `build:github`, set the environment variable manually:

```powershell
$env:GITHUB_PAGES = "true"
npm run build
```

## Deployment

Recommended options:

- Vercel: import the repository and deploy as a Next.js static site.
- GitHub Pages: use the included workflow in `.github/workflows/pages.yml`.

The site is configured for static export through `next.config.js`.

## Copyright

© 2026 Pengyi Peng. All rights reserved.

Original concept, architecture, writing, and implementation by Pengyi Peng.

Unauthorized copying, scraping, redistribution, or derivative use without attribution is prohibited.

## Future Work

- Add public notes pages for DeepSeek Harness Thesis.
- Add Claude Code / Codex deconstruction notes.
- Add Mini Harness 001 prototype documentation.
- Add harness evaluation benchmark notes.
- Add research, coding, quant, and enterprise workflow harness case studies.
