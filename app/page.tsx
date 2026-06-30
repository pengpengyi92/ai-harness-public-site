import ArchitectureSection from "../components/ArchitectureSection";
import ComparisonSection from "../components/ComparisonSection";
import ComponentsGrid from "../components/ComponentsGrid";
import DirectionsSection from "../components/DirectionsSection";
import Footer from "../components/Footer";
import FutureNotesSection from "../components/FutureNotesSection";
import Hero from "../components/Hero";
import ThesisSection from "../components/ThesisSection";

const navItems = [
  { label: "Thesis", href: "#thesis" },
  { label: "Architecture", href: "#architecture" },
  { label: "Components", href: "#components" },
  { label: "Directions", href: "#directions" },
  { label: "Notes", href: "#notes" }
];

export default function Home() {
  return (
    <>
      <nav
        className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/80 backdrop-blur-xl"
        aria-label="Primary navigation"
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#top" className="font-mono text-sm font-semibold tracking-normal text-white">
            AI Harness
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <main id="top" className="relative min-h-screen overflow-hidden">
        <Hero />
        <ThesisSection />
        <ComparisonSection />
        <ArchitectureSection />
        <ComponentsGrid />
        <DirectionsSection />
        <FutureNotesSection />
      </main>
      <Footer />
    </>
  );
}
