"use client";

import * as React from "react";

import {
  readReduce3dPreference,
  subscribeReduce3dPreference,
  writeReduce3dPreference,
} from "@/lib/scene-preferences";

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Accessible Footer toggle allowing any visitor to disable the 3D WebGL canvas
 * and view lightweight static posters instead. Persists via localStorage without PII.
 */
export function Reduce3dToggle() {
  const reduced = React.useSyncExternalStore(
    subscribeReduce3dPreference,
    readReduce3dPreference,
    getServerSnapshot,
  );

  return (
    <button
      type="button"
      role="switch"
      aria-checked={reduced}
      data-testid="reduce-3d-toggle"
      onClick={() => writeReduce3dPreference(!reduced)}
      className="inline-flex min-h-11 items-center gap-2.5 rounded-sm border border-border bg-card px-3 py-2 text-xs font-medium text-foreground transition-colors duration-fast ease-mm-out hover:border-muted-foreground hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
    >
      <span
        aria-hidden="true"
        className={`inline-flex h-4 w-7 items-center rounded-pill border p-0.5 transition-colors duration-fast ${
          reduced ? "border-signal bg-signal" : "border-border bg-background"
        }`}
      >
        <span
          className={`block size-2.5 rounded-pill transition-transform duration-fast ${
            reduced ? "translate-x-3 bg-ink-950" : "translate-x-0 bg-muted-foreground"
          }`}
        />
      </span>
      <span className="text-mono-data">Reduce 3D: {reduced ? "ON" : "OFF"}</span>
    </button>
  );
}
