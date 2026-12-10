import * as React from "react";

import { cn } from "@/lib/utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
}

export function Progress({
  value,
  max = 100,
  label,
  showValue = false,
  className,
  ...props
}: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const clamped = Math.min(Math.max(value, 0), safeMax);
  const percent = Math.round((clamped / safeMax) * 100);

  return (
    <div className={cn("w-full space-y-1.5", className)} {...props}>
      {label || showValue ? (
        <div className="flex items-center justify-between gap-2">
          {label ? <span className="text-label text-muted-foreground">{label}</span> : <span />}
          {showValue ? <span className="text-mono-data text-foreground">{percent}%</span> : null}
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-label={label ?? "Progress"}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={clamped}
        className="h-2 w-full overflow-hidden rounded-pill border border-border bg-surface-elevated"
      >
        <div
          className="h-full rounded-pill bg-signal transition-transform duration-base ease-mm-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
