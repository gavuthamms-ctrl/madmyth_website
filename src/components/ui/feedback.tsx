import * as React from "react";
import { AlertTriangle, CheckCircle2, Inbox, OctagonAlert } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export interface FeedbackStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  className?: string;
}

/**
 * Honest Empty State (e.g., "Reviews appear here after your first verified order.")
 */
export function EmptyState({ title, description, action, className }: FeedbackStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-start gap-3 rounded-md border border-border bg-card p-6",
        className,
      )}
    >
      <div className="inline-flex size-10 items-center justify-center rounded-sm border border-border bg-surface-elevated text-muted-foreground">
        <Icon icon={Inbox} size="md" />
      </div>
      <div className="space-y-1">
        <h3 className="text-h3 text-foreground">{title}</h3>
        <p className="text-body measure-body text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}

/**
 * Plain-English Error State — never displays stack traces or raw database errors.
 */
export function ErrorState({
  title,
  description,
  action,
  referenceId,
  className,
}: FeedbackStateProps & { referenceId?: string }) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-start gap-3 rounded-md border border-status-danger-border bg-status-danger-bg p-6",
        className,
      )}
    >
      <div className="inline-flex items-center gap-2 text-status-danger-fg">
        <Icon icon={OctagonAlert} size="md" />
        <span className="text-label">Action interrupted</span>
      </div>
      <div className="space-y-1">
        <h3 className="text-h3 text-foreground">{title}</h3>
        <p className="text-body measure-body text-muted-foreground">{description}</p>
        {referenceId ? (
          <p className="text-mono-data pt-1 text-muted-foreground">Reference: {referenceId}</p>
        ) : null}
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}

/**
 * Success State confirming recorded action and clear next step.
 */
export function SuccessState({ title, description, action, className }: FeedbackStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-start gap-3 rounded-md border border-status-success-border bg-status-success-bg p-6",
        className,
      )}
    >
      <div className="inline-flex items-center gap-2 text-status-success-fg">
        <Icon icon={CheckCircle2} size="md" />
        <span className="text-label">Recorded</span>
      </div>
      <div className="space-y-1">
        <h3 className="text-h3 text-foreground">{title}</h3>
        <p className="text-body measure-body text-muted-foreground">{description}</p>
      </div>
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}

/**
 * Partial Failure State when part of a request succeeded and part requires retry.
 */
export function PartialFailureState({
  title,
  description,
  items,
  action,
  className,
}: FeedbackStateProps & { items?: readonly string[] }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex flex-col items-start gap-3 rounded-md border border-status-warning-border bg-status-warning-bg p-6",
        className,
      )}
    >
      <div className="inline-flex items-center gap-2 text-status-warning-fg">
        <Icon icon={AlertTriangle} size="md" />
        <span className="text-label">Partial completion</span>
      </div>
      <div className="space-y-1">
        <h3 className="text-h3 text-foreground">{title}</h3>
        <p className="text-body measure-body text-muted-foreground">{description}</p>
      </div>
      {items && items.length > 0 ? (
        <ul className="list-disc space-y-1 pl-5 text-sm text-foreground">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {action ? <div className="pt-1">{action}</div> : null}
    </div>
  );
}

/**
 * Standard Skeleton Loading Block.
 */
export function LoadingBlock({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div
      role="status"
      aria-label="Loading content"
      className={cn("space-y-3 rounded-md border border-border bg-card p-6", className)}
    >
      <Skeleton className="h-5 w-1/3" />
      {Array.from({ length: lines }).map((_, idx) => (
        <Skeleton key={idx} className={cn("h-4", idx === lines - 1 ? "w-4/6" : "w-full")} />
      ))}
      <span className="sr-only">Loading content</span>
    </div>
  );
}
