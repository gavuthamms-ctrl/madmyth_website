import * as React from "react";
import { UploadCloud } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { PriceDisplay } from "@/components/commerce/price-display";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusChip } from "@/components/ui/status-chip";
import { cn } from "@/lib/utils";
import type { DomainStatus } from "@/types/status";

export interface StatCardProps {
  label: string;
  value: string;
  helper?: string;
  className?: string;
}

export function StatCard({ label, value, helper, className }: StatCardProps) {
  return (
    <Card className={cn("p-5", className)}>
      <p className="text-label text-muted-foreground">{label}</p>
      <p className="text-mono-data mt-2 text-2xl font-semibold text-foreground">{value}</p>
      {helper ? <p className="mt-1.5 text-xs text-muted-foreground">{helper}</p> : null}
    </Card>
  );
}

export interface KeyValueItem {
  key: string;
  value: React.ReactNode;
  mono?: boolean;
}

export interface KeyValueListProps {
  items: readonly KeyValueItem[];
  className?: string;
}

export function KeyValueList({ items, className }: KeyValueListProps) {
  return (
    <dl className={cn("divide-y divide-border rounded-md border border-border bg-card", className)}>
      {items.map((item) => (
        <div
          key={item.key}
          className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
        >
          <dt className="text-label text-muted-foreground">{item.key}</dt>
          <dd className={cn("text-sm text-foreground", item.mono && "text-mono-data")}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export interface TimelineEntry {
  id: string;
  timestamp: string;
  status: DomainStatus;
  note?: string;
  actor?: string;
}

export interface TimelineProps {
  entries: readonly TimelineEntry[];
  className?: string;
}

export function Timeline({ entries, className }: TimelineProps) {
  return (
    <ol
      aria-label="Status history"
      className={cn("relative space-y-4 border-l border-border pl-6", className)}
    >
      {entries.map((entry, idx) => (
        <li key={entry.id} className="relative space-y-1.5">
          <span
            aria-hidden="true"
            className={cn(
              "absolute top-1.5 -left-7 block size-2.5 rounded-pill border",
              idx === 0 ? "border-signal bg-signal" : "border-border bg-surface",
            )}
          />
          <div className="flex flex-wrap items-center gap-2">
            <StatusChip status={entry.status} />
            <span className="text-mono-data text-muted-foreground">{entry.timestamp}</span>
          </div>
          {entry.note ? <p className="text-sm text-foreground">{entry.note}</p> : null}
          {entry.actor ? (
            <p className="text-xs text-muted-foreground">Updated by {entry.actor}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

export interface FileUploadShellProps {
  id?: string;
  label?: string;
  acceptHint?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
}

/**
 * FileUpload Dropzone UI Shell (Visual & Accessibility Contract Only — no upload wiring in Phase 3).
 */
export function FileUploadShell({
  id = "file-upload-shell",
  label = "Upload schematic, BOM, or UPI payment screenshot",
  acceptHint = "PDF, PNG, JPG, STEP, or ZIP up to 10 MB · UI shell only (upload wired in later phase)",
  disabled = false,
  error,
  className,
}: FileUploadShellProps) {
  const hintId = `${id}-hint`;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={cn("space-y-2", className)}>
      <label
        htmlFor={id}
        className={cn(
          "flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-md border border-dashed border-border bg-surface p-6 text-center transition-colors duration-fast focus-within:ring-2 focus-within:ring-signal focus-within:ring-offset-2 focus-within:ring-offset-background hover:border-muted-foreground",
          disabled && "cursor-not-allowed opacity-50",
          error && "border-status-danger-fg",
        )}
      >
        <input
          id={id}
          type="file"
          disabled={disabled}
          aria-describedby={[hintId, errorId].filter(Boolean).join(" ")}
          aria-invalid={error ? true : undefined}
          className="sr-only"
        />
        <Icon icon={UploadCloud} size="lg" className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">{label}</span>
        <span id={hintId} className="text-xs text-muted-foreground">
          {acceptHint}
        </span>
        <span className="text-label mt-1 rounded-sm border border-border bg-surface-elevated px-2.5 py-1 text-muted-foreground">
          UI shell — upload disabled in Phase 3
        </span>
      </label>
      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-status-danger-fg">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export interface ProvisionalEstimateProps {
  minPaise: number;
  maxPaise: number;
  leadTimeDays: string;
  notes?: string;
  className?: string;
}

/**
 * Customer-facing provisional budget range for Custom Project Builder.
 * Mandatory legal/clarity disclaimer: "Estimate, not a final quotation".
 * SECURITY POLICY: Contains zero supplier cost or internal margin fields.
 */
export function ProvisionalEstimate({
  minPaise,
  maxPaise,
  leadTimeDays,
  notes,
  className,
}: ProvisionalEstimateProps) {
  return (
    <Card className={cn("border-status-warning-border", className)}>
      <CardHeader className="space-y-2 pb-3">
        <p className="text-label text-status-warning-fg">Estimate, not a final quotation</p>
        <CardTitle>Provisional build range</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex flex-wrap items-baseline gap-2">
          <PriceDisplay paise={minPaise} size="lg" />
          <span className="text-muted-foreground">–</span>
          <PriceDisplay paise={maxPaise} size="lg" />
        </div>
        <p className="text-mono-data text-muted-foreground">Estimated turnaround: {leadTimeDays}</p>
        {notes ? <p className="text-sm text-muted-foreground">{notes}</p> : null}
      </CardContent>
    </Card>
  );
}
