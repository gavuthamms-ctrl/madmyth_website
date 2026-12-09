import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center px-6 py-16">
      <p className="font-mono text-xs tracking-[0.2em] text-signal uppercase">404 · Not Found</p>
      <h1 className="type-h1 mt-3 text-cream-50">Page not found</h1>
      <p className="type-body mt-4 text-cream-400">
        The resource you requested does not exist on {SITE_CONFIG.name} or is unavailable in this
        environment.
      </p>
      <div className="mt-8">
        <Button asChild variant="primary">
          <Link href="/">Return to {SITE_CONFIG.name}</Link>
        </Button>
      </div>
    </main>
  );
}
