"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { StatusChip } from "@/components/ui/status-chip";
import { formatINR } from "@/lib/money";
import { cn } from "@/lib/utils";
import type { StockStatus } from "@/types/status";

export interface PriceDisplayProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Exact monetary amount in integer paise (1 INR = 100 paise). */
  paise: number;
  showPaise?: boolean;
  prefix?: string;
  size?: "sm" | "md" | "lg";
}

const PRICE_SIZES = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
} as const;

/**
 * Formats integer paise to INR using src/lib/money.ts with tabular numerals.
 */
export function PriceDisplay({
  paise,
  showPaise = false,
  prefix,
  size = "md",
  className,
  ...props
}: PriceDisplayProps) {
  return (
    <span
      className={cn(
        "text-mono-data inline-flex items-baseline gap-1 font-semibold text-foreground",
        PRICE_SIZES[size],
        className,
      )}
      {...props}
    >
      {prefix ? (
        <span className="font-sans text-xs font-normal text-muted-foreground">{prefix}</span>
      ) : null}
      <span>{formatINR(paise, { showPaise })}</span>
    </span>
  );
}

export interface QuantityStepperProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (nextValue: number) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function QuantityStepper({
  value,
  min = 1,
  max = 99,
  onChange,
  disabled = false,
  label = "Quantity",
  className,
}: QuantityStepperProps) {
  const canDecrement = !disabled && value > min;
  const canIncrement = !disabled && value < max;

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex items-center rounded-sm border border-border bg-surface-elevated",
        className,
      )}
    >
      <button
        type="button"
        onClick={() => canDecrement && onChange(value - 1)}
        disabled={!canDecrement}
        aria-label={`Decrease ${label.toLowerCase()}`}
        className="inline-flex size-11 items-center justify-center rounded-l-sm text-foreground transition-colors duration-fast hover:bg-muted focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Icon icon={Minus} size="sm" />
      </button>
      <span
        aria-live="polite"
        className="text-mono-data min-w-10 px-2 text-center font-medium text-foreground"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={() => canIncrement && onChange(value + 1)}
        disabled={!canIncrement}
        aria-label={`Increase ${label.toLowerCase()}`}
        className="inline-flex size-11 items-center justify-center rounded-r-sm text-foreground transition-colors duration-fast hover:bg-muted focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Icon icon={Plus} size="sm" />
      </button>
    </div>
  );
}

export interface AvailabilityBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: StockStatus;
}

export function AvailabilityBadge({ status, ...props }: AvailabilityBadgeProps) {
  return <StatusChip status={status} {...props} />;
}
