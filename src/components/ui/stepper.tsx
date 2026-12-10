import * as React from "react";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface StepItem {
  id: string;
  label: string;
  description?: string;
}

/**
 * Canonical 6-step sequence for the MADMYTH Custom Project Builder.
 */
export const CUSTOM_PROJECT_BUILDER_STEPS: readonly StepItem[] = [
  { id: "idea", label: "Idea" },
  { id: "specs", label: "Specs" },
  { id: "components", label: "Components" },
  { id: "files", label: "Files" },
  { id: "budget", label: "Budget & timeline" },
  { id: "review", label: "Review" },
] as const;

export interface StepperProps {
  steps: readonly StepItem[];
  /** Zero-based index of the active step. */
  currentStep: number;
  onStepSelect?: (index: number) => void;
  ariaLabel?: string;
  className?: string;
}

export function Stepper({
  steps,
  currentStep,
  onStepSelect,
  ariaLabel = "Progress steps",
  className,
}: StepperProps) {
  return (
    <nav aria-label={ariaLabel} className={cn("w-full", className)}>
      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isInteractive = Boolean(onStepSelect) && index <= currentStep;

          const inner = (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  "text-mono-data inline-flex size-7 shrink-0 items-center justify-center rounded-sm border",
                  isCompleted &&
                    "border-status-success-border bg-status-success-bg text-status-success-fg",
                  isCurrent && "border-signal bg-signal font-semibold text-ink-950",
                  !isCompleted &&
                    !isCurrent &&
                    "border-border bg-surface-elevated text-muted-foreground",
                )}
              >
                {isCompleted ? <Check className="size-4" strokeWidth={2} /> : index + 1}
              </span>
              <span className="min-w-0 text-left">
                <span
                  className={cn(
                    "block truncate text-sm font-medium",
                    isCurrent ? "text-foreground" : "text-muted-foreground",
                  )}
                >
                  {step.label}
                </span>
                {step.description ? (
                  <span className="block truncate text-xs text-muted-foreground">
                    {step.description}
                  </span>
                ) : null}
              </span>
            </>
          );

          const sharedClasses = cn(
            "flex min-h-11 w-full items-center gap-3 rounded-sm border px-3 py-2 transition-colors duration-fast",
            isCurrent ? "border-signal bg-surface" : "border-border bg-card",
            isInteractive &&
              "hover:border-muted-foreground focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
          );

          return (
            <li key={step.id} aria-current={isCurrent ? "step" : undefined}>
              {isInteractive ? (
                <button
                  type="button"
                  onClick={() => onStepSelect?.(index)}
                  className={sharedClasses}
                >
                  {inner}
                </button>
              ) : (
                <div className={sharedClasses}>{inner}</div>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
