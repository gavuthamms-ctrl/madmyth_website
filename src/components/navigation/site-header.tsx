"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Search, ShoppingCart, User } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/primitives";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href?: string;
  comingSoon?: boolean;
}

/**
 * Customer navigation links.
 * POLICY: Admin links are strictly prohibited from customer navigation.
 * Unbuilt routes are marked explicitly as comingSoon (no dead links).
 */
export const CUSTOMER_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Explore Projects", comingSoon: true },
  { label: "Components", comingSoon: true },
  { label: "Custom Project", comingSoon: true },
  { label: "About", comingSoon: true },
  { label: "Contact", comingSoon: true },
] as const;

export interface SiteHeaderProps {
  currentPath?: string;
  cartCount?: number;
  transparentOverHero?: boolean;
  onSearchClick?: () => void;
  onAccountClick?: () => void;
  onCartClick?: () => void;
  /** Disable fixed positioning when rendered inside documentation showcase previews. */
  previewMode?: boolean;
  className?: string;
}

export function SiteHeader({
  currentPath = "/",
  cartCount = 0,
  transparentOverHero = false,
  onSearchClick,
  onAccountClick,
  onCartClick,
  previewMode = false,
  className,
}: SiteHeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const sentinelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!transparentOverHero || previewMode) return;
    const sentinel = sentinelRef.current;
    if (!sentinel || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setScrolled(!entry.isIntersecting);
        }
      },
      { threshold: 0 },
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [transparentOverHero, previewMode]);

  const isSolid = !transparentOverHero || scrolled;

  return (
    <>
      {!previewMode ? (
        <a
          href="#main-content"
          className="focus:z-tooltip sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-sm focus:bg-signal focus:px-4 focus:text-sm focus:font-medium focus:text-ink-950 focus:outline-none"
        >
          Skip to content
        </a>
      ) : null}

      {transparentOverHero && !previewMode ? (
        <div ref={sentinelRef} aria-hidden="true" className="pointer-events-none h-px w-full" />
      ) : null}

      <header
        data-scrolled={scrolled ? "true" : "false"}
        className={cn(
          "z-header w-full transition-colors duration-fast ease-mm-out",
          !previewMode && "sticky top-0",
          isSolid
            ? "border-b border-border bg-ink-950 text-cream-50"
            : "bg-transparent text-cream-50",
          className,
        )}
      >
        <Container className="flex min-h-16 items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="MADMYTH Home"
            className="inline-flex min-h-11 shrink-0 items-center rounded-sm focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <Logo variant="accent" kind="wordmark" size="sm" label="" />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {CUSTOMER_NAV_ITEMS.map((item) => {
              const isActive = Boolean(item.href && currentPath === item.href);
              if (item.href && !item.comingSoon) {
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "inline-flex min-h-11 items-center rounded-sm px-3 text-sm font-medium whitespace-nowrap transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                      isActive
                        ? "text-cream-50 underline underline-offset-8"
                        : "text-cream-400 hover:text-cream-50",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <span
                  key={item.label}
                  aria-disabled="true"
                  title="Coming soon"
                  className="inline-flex min-h-11 cursor-not-allowed items-center gap-1.5 px-3 text-sm whitespace-nowrap text-cream-400"
                >
                  <span>{item.label}</span>
                  <span className="text-mono-data rounded-sm border border-line px-1.5 py-0.5 text-xs text-cream-400 uppercase">
                    Soon
                  </span>
                </span>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={onSearchClick}
              disabled={!onSearchClick}
              aria-label={onSearchClick ? "Search catalogue" : "Search (coming soon)"}
              className="inline-flex size-11 items-center justify-center rounded-sm text-cream-400 transition-colors duration-fast hover:bg-ink-800 hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon icon={Search} size="md" />
            </button>

            <button
              type="button"
              onClick={onAccountClick}
              disabled={!onAccountClick}
              aria-label={onAccountClick ? "Account" : "Account (coming soon)"}
              className="inline-flex size-11 items-center justify-center rounded-sm text-cream-400 transition-colors duration-fast hover:bg-ink-800 hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon icon={User} size="md" />
            </button>

            <button
              type="button"
              onClick={onCartClick}
              disabled={!onCartClick}
              aria-label={
                onCartClick ? `Cart, ${cartCount} items` : `Cart (${cartCount} items, coming soon)`
              }
              className="relative inline-flex size-11 items-center justify-center rounded-sm text-cream-400 transition-colors duration-fast hover:bg-ink-800 hover:text-cream-50 focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon icon={ShoppingCart} size="md" />
              {cartCount > 0 ? (
                <span
                  aria-hidden="true"
                  className="text-mono-data absolute top-1 right-1 inline-flex min-w-4 items-center justify-center rounded-pill bg-signal px-1 text-xs leading-none font-semibold text-ink-950"
                >
                  {cartCount}
                </span>
              ) : null}
            </button>

            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  aria-expanded={mobileOpen}
                  className="inline-flex size-11 items-center justify-center rounded-sm border border-line bg-ink-900 text-cream-50 transition-colors duration-fast hover:bg-ink-800 focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none lg:hidden"
                >
                  <Icon icon={Menu} size="md" />
                </button>
              </SheetTrigger>

              <SheetContent side="full" closeLabel="Close navigation menu">
                <SheetHeader>
                  <SheetTitle>
                    <Logo variant="accent" kind="wordmark" size="sm" />
                  </SheetTitle>
                  <SheetDescription>
                    Engineering projects, components, and custom hardware builds across India.
                  </SheetDescription>
                </SheetHeader>

                <nav aria-label="Mobile navigation" className="mt-4 flex flex-1 flex-col gap-1">
                  {CUSTOMER_NAV_ITEMS.map((item) => {
                    const isActive = Boolean(item.href && currentPath === item.href);
                    if (item.href && !item.comingSoon) {
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex min-h-12 items-center justify-between border-b border-border py-3 text-base font-medium transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none",
                            isActive ? "text-signal" : "text-foreground hover:text-signal",
                          )}
                        >
                          <span>{item.label}</span>
                        </Link>
                      );
                    }
                    return (
                      <div
                        key={item.label}
                        aria-disabled="true"
                        className="flex min-h-12 items-center justify-between border-b border-border py-3 text-base text-muted-foreground"
                      >
                        <span>{item.label}</span>
                        <span className="text-label">Coming soon</span>
                      </div>
                    );
                  })}
                </nav>

                <p className="text-mono-data border-t border-border pt-4 text-muted-foreground">
                  Press Esc to close menu
                </p>
              </SheetContent>
            </Sheet>
          </div>
        </Container>
      </header>
    </>
  );
}
