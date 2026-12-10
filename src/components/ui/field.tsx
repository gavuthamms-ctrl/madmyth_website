import * as React from "react";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export interface FieldProps {
  /** HTML id linking label, control, helper, and error via aria-describedby. */
  id: string;
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  className?: string;
  /** Render prop receiving accessible ARIA bindings for the form control. */
  children: (controlProps: {
    id: string;
    "aria-describedby": string | undefined;
    "aria-invalid": true | undefined;
    required: boolean | undefined;
  }) => React.ReactNode;
}

/**
 * Standalone FormField wrapper (Server Component compatible) providing
 * accessible label, helper copy, and inline error linked via aria-describedby.
 */
export function Field({ id, label, helperText, error, required, className, children }: FieldProps) {
  const helperId = helperText ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [helperId, errorId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className={cn(error && "text-status-danger-fg")}>
        <span>{label}</span>
        {required ? (
          <span className="ml-1 text-signal-text" aria-hidden="true">
            *
          </span>
        ) : null}
      </Label>

      {children({
        id,
        "aria-describedby": describedBy,
        "aria-invalid": error ? true : undefined,
        required: required || undefined,
      })}

      {helperText ? (
        <p id={helperId} className="text-xs text-muted-foreground">
          {helperText}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} role="alert" className="text-xs font-medium text-status-danger-fg">
          {error}
        </p>
      ) : null}
    </div>
  );
}
