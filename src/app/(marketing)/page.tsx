import { Logo } from "@/components/brand/logo";
import { SITE_CONFIG } from "@/config/site";

export default function MarketingPlaceholderPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-4xl flex-col justify-between px-6 py-12 sm:px-10">
      <header className="flex items-center justify-between border-b border-line pb-6">
        <Logo variant="accent" kind="wordmark" size="sm" />
        <span className="text-mono-data text-cream-400">INDIA · INR</span>
      </header>

      <section className="my-auto py-16">
        <p className="text-label mb-4 text-signal">Site under construction</p>
        <h1 className="text-display-l text-cream-50">{SITE_CONFIG.name}</h1>
        <p className="text-h2 mt-4 text-cream-400">{SITE_CONFIG.tagline}</p>
        <p className="text-body measure-body mt-6 text-cream-400">
          We are building India&apos;s engineering project marketplace and electronics workbench.
          The platform foundation is online; commerce and custom build workflows are currently in
          active development.
        </p>
      </section>

      <footer className="text-mono-data flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-cream-400">
        <span>{SITE_CONFIG.name}</span>
        <span>Design System · M3</span>
      </footer>
    </main>
  );
}
