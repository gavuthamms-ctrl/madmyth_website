import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * MADMYTH Site Container (max 1440px, 24px mobile / 48px desktop horizontal padding).
 */
export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-site px-6 lg:px-12", className)} {...props} />;
}

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  spacing?: "sm" | "md" | "lg";
  bordered?: boolean;
}

const SECTION_SPACING = {
  sm: "py-8 lg:py-12",
  md: "py-12 lg:py-16",
  lg: "py-16 lg:py-24",
} as const;

export function Section({ spacing = "md", bordered = false, className, ...props }: SectionProps) {
  return (
    <section
      className={cn(SECTION_SPACING[spacing], bordered && "border-b border-border", className)}
      {...props}
    />
  );
}

export interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: 4 | 8 | 12;
  gap?: "sm" | "md" | "lg";
}

const GRID_COLUMNS = {
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  8: "grid-cols-1 md:grid-cols-4 lg:grid-cols-8",
  12: "grid-cols-4 md:grid-cols-8 lg:grid-cols-12",
} as const;

const GRID_GAPS = {
  sm: "gap-4",
  md: "gap-6",
  lg: "gap-8",
} as const;

export function Grid({ columns = 12, gap = "md", className, ...props }: GridProps) {
  return (
    <div className={cn("grid", GRID_COLUMNS[columns], GRID_GAPS[gap], className)} {...props} />
  );
}

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "vertical" | "horizontal";
  gap?: "xs" | "sm" | "md" | "lg";
}

const STACK_GAPS = {
  xs: "gap-2",
  sm: "gap-3",
  md: "gap-4",
  lg: "gap-6",
} as const;

export function Stack({ direction = "vertical", gap = "md", className, ...props }: StackProps) {
  return (
    <div
      className={cn(
        "flex",
        direction === "vertical" ? "flex-col" : "flex-row flex-wrap items-center",
        STACK_GAPS[gap],
        className,
      )}
      {...props}
    />
  );
}

export interface PageHeaderProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb?: React.ReactNode;
  actions?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  actions,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header className={cn("space-y-4 border-b border-border pb-8", className)} {...props}>
      {breadcrumb}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          {eyebrow ? <p className="text-label text-signal-text">{eyebrow}</p> : null}
          <h1 className="text-h1 text-foreground">{title}</h1>
          {description ? (
            <p className="text-body measure-body text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div>
        ) : null}
      </div>
    </header>
  );
}

/**
 * LightSection Wrapper (Scoped Light Cream Surface)
 * POLICY: Permitted ONLY for the Components marketplace and long-form reading sections.
 * Applies [data-surface="light"] so text, borders, and functional tokens invert cleanly
 * with WCAG AA >= 4.5:1 contrast.
 */
export function LightSection({ spacing = "md", className, children, ...props }: SectionProps) {
  return (
    <section
      data-surface="light"
      className={cn(
        "border-y border-border bg-background text-foreground",
        SECTION_SPACING[spacing],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
