import * as React from "react";

import { cn } from "@/lib/utils";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: "sm" | "md" | "lg";
  label?: string;
}

const SPINNER_SIZES = {
  sm: "size-4 border-2",
  md: "size-5 border-2",
  lg: "size-7 border-2",
} as const;

/**
 * Reduced-motion aware Spinner.
 * Under prefers-reduced-motion: reduce, halts rotation and relies on static border + accessible status label.
 */
export function Spinner({ size = "md", label = "Loading", className, ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-live="polite"
      className={cn("inline-flex items-center gap-2", className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block rounded-pill border-border border-t-signal motion-safe:animate-spin",
          SPINNER_SIZES[size],
        )}
      />
      <span className="sr-only">{label}</span>
    </span>
  );
}
