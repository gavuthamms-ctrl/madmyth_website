"use client";

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-dvh bg-ink-950 font-sans text-cream-50 antialiased">
        <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-start justify-center px-6 py-16">
          <p className="text-label text-danger">Application Error</p>
          <h1 className="text-h1 mt-3 text-cream-50">Unable to load MADMYTH</h1>
          <p className="text-body measure-body mt-4 text-cream-400">
            A critical application error occurred. Please retry or refresh the page.
          </p>
          {error.digest ? (
            <p className="text-mono-data mt-3 text-cream-400">Reference: {error.digest}</p>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-sm bg-signal px-5 py-2.5 text-sm font-medium text-ink-950 hover:bg-signal-hover"
          >
            Reload application
          </button>
        </main>
      </body>
    </html>
  );
}
