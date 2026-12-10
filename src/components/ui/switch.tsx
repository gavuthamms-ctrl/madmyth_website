"use client";

import * as React from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";

import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
  <span className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center">
    <SwitchPrimitive.Root
      ref={ref}
      className={cn(
        "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-pill border border-input bg-surface-elevated p-0.5 transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-signal data-[state=checked]:bg-signal",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb className="pointer-events-none block size-4.5 rounded-pill bg-foreground transition-transform duration-fast ease-mm-out data-[state=checked]:translate-x-5 data-[state=checked]:bg-ink-950 data-[state=unchecked]:translate-x-0" />
    </SwitchPrimitive.Root>
  </span>
));
Switch.displayName = SwitchPrimitive.Root.displayName;

export { Switch };
