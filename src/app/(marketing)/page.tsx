import { SITE_CONFIG } from "@/config/site";

export default function MarketingPlaceholderPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-between px-6 py-12 sm:px-10">
      <header className="flex items-center justify-between border-b border-line pb-6">
        <span className="font-mono text-sm font-semibold tracking-[0.22em] text-cream-50">
          {SITE_CONFIG.name}
        </span>
        <span className="font-mono text-xs text-cream-400">INDIA · INR</span>
      </header>

      <section className="my-auto py-16">
        <p className="mb-4 font-mono text-xs tracking-[0.2em] text-signal uppercase">
          Site under construction
        </p>
        <h1 className="type-display text-cream-50">{SITE_CONFIG.name}</h1>
        <p className="type-h2 mt-4 text-cream-400">{SITE_CONFIG.tagline}</p>
        <p className="type-body mt-6 max-w-xl text-cream-400">
          We are building India&apos;s engineering project marketplace and electronics workbench.
          The platform foundation is online; commerce and custom build workflows are currently in
          active development.
        </p>
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-xs text-cream-400">
        <span>{SITE_CONFIG.name}</span>
        <span>Foundation Milestone · M2</span>
      </footer>
    </main>
  );
}
