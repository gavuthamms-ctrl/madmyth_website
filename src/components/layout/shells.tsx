import * as React from "react";

import { Logo } from "@/components/brand/logo";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/layout/primitives";
import { SiteHeader, type SiteHeaderProps } from "@/components/navigation/site-header";
import { cn } from "@/lib/utils";

export interface MarketingShellProps {
  children: React.ReactNode;
  /** Reserved slot for Phase 4 3D canvas — NEVER mounted in ShopShell or AdminShell. */
  canvasSlot?: React.ReactNode;
  headerProps?: SiteHeaderProps;
  className?: string;
}

export function MarketingShell({
  children,
  canvasSlot,
  headerProps,
  className,
}: MarketingShellProps) {
  return (
    <div className={cn("relative flex min-h-dvh flex-col bg-ink-950 text-cream-50", className)}>
      {canvasSlot}
      <SiteHeader transparentOverHero {...headerProps} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export interface ShopShellProps {
  children: React.ReactNode;
  headerProps?: SiteHeaderProps;
  className?: string;
}

/**
 * ShopShell (Commerce & Catalogue Routes — zero 3D canvas or scroll-jacking).
 */
export function ShopShell({ children, headerProps, className }: ShopShellProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col bg-background text-foreground", className)}>
      <SiteHeader transparentOverHero={false} {...headerProps} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export interface DashboardShellProps {
  title: string;
  roleLabel?: string;
  sidebar?: React.ReactNode;
  headerActions?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/**
 * DashboardShell / AdminShell
 * Dense operational shell — strictly zero 3D code, zero marketing chrome, zero scroll-jacking.
 */
export function DashboardShell({
  title,
  roleLabel = "Operations",
  sidebar,
  headerActions,
  children,
  className,
}: DashboardShellProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col bg-ink-950 text-cream-50", className)}>
      <header className="z-header sticky top-0 border-b border-line bg-ink-950">
        <Container className="flex min-h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Logo variant="primary" kind="mark" size="sm" />
            <span className="text-label text-cream-400">{roleLabel}</span>
            <span aria-hidden="true" className="text-line">
              /
            </span>
            <span className="text-sm font-medium text-cream-50">{title}</span>
          </div>
          {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
        </Container>
      </header>

      <div className="mx-auto flex w-full max-w-site flex-1 flex-col lg:flex-row">
        {sidebar ? (
          <aside
            aria-label="Workspace navigation"
            className="w-full shrink-0 border-b border-line bg-ink-900 p-4 lg:w-64 lg:border-r lg:border-b-0"
          >
            {sidebar}
          </aside>
        ) : null}
        <main
          id="main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 p-6 focus:outline-none lg:p-8"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export const AdminShell = DashboardShell;
