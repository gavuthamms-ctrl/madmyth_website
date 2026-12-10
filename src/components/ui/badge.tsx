import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-0.5 text-label transition-colors duration-fast",
  {
    variants: {
      variant: {
        default: "border-status-neutral-border bg-status-neutral-bg text-status-neutral-fg",
        signal: "border-status-signal-border bg-status-signal-bg text-status-signal-fg",
        success: "border-status-success-border bg-status-success-bg text-status-success-fg",
        warning: "border-status-warning-border bg-status-warning-bg text-status-warning-fg",
        danger: "border-status-danger-border bg-status-danger-bg text-status-danger-fg",
        info: "border-status-info-border bg-status-info-bg text-status-info-fg",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
