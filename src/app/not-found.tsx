import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center px-6 py-16">
      <p className="text-label text-signal">404 · Open Circuit</p>
      <h1 className="text-h1 mt-3 text-cream-50">Page not found</h1>
      <p className="text-body measure-body mt-4 text-cream-400">
        The route you requested is not wired on {SITE_CONFIG.name} or is unavailable in this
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
