"use client";

import { useEffect } from "react";

import { Button } from "@/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error);
    }
  }, [error]);

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center px-6 py-16">
      <p className="text-label text-danger">Runtime Error</p>
      <h1 className="text-h1 mt-3 text-cream-50">Something went wrong</h1>
      <p className="text-body measure-body mt-4 text-cream-400">
        An unexpected error occurred while rendering this view. No internal details were exposed.
      </p>
      {error.digest ? (
        <p className="text-mono-data mt-3 text-cream-400">Reference: {error.digest}</p>
      ) : null}
      <div className="mt-8">
        <Button type="button" variant="primary" onClick={reset}>
          Try again
        </Button>
      </div>
    </main>
  );
}
