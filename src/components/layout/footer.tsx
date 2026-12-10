import * as React from "react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/layout/primitives";
import { Reduce3dToggle } from "@/components/layout/reduce-3d-toggle";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/utils";

interface FooterLinkItem {
  label: string;
  href?: string;
  comingSoon?: boolean;
}

const FOOTER_GROUPS: readonly { heading: string; items: readonly FooterLinkItem[] }[] = [
  {
    heading: "Navigation",
    items: [
      { label: "Home", href: "/" },
      { label: "Explore Projects", comingSoon: true },
      { label: "Components", comingSoon: true },
      { label: "Custom Project", comingSoon: true },
      { label: "About", comingSoon: true },
    ],
  },
  {
    heading: "Categories",
    items: [
      { label: "IoT & Wireless", comingSoon: true },
      { label: "Embedded Systems", comingSoon: true },
      { label: "Robotics", comingSoon: true },
      { label: "Sensors & Modules", comingSoon: true },
    ],
  },
  {
    heading: "Support",
    items: [
      { label: "Contact Bench", comingSoon: true },
      { label: "UPI Payment Verification", comingSoon: true },
      { label: "Shipping Across India", comingSoon: true },
      { label: "Returns & Warranty", comingSoon: true },
    ],
  },
  {
    heading: "Legal & Social",
    items: [
      { label: "Privacy Policy", comingSoon: true },
      { label: "Terms of Service", comingSoon: true },
      { label: "GitHub", comingSoon: true },
      { label: "YouTube", comingSoon: true },
    ],
  },
] as const;

export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  surface?: "dark" | "light";
}

export function Footer({ surface = "dark", className, ...props }: FooterProps) {
  return (
    <footer
      className={cn("border-t border-border bg-background text-foreground", className)}
      {...props}
    >
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-4">
            <Logo variant={surface === "light" ? "inverse" : "primary"} kind="wordmark" size="sm" />
            <p className="text-body measure-body text-sm text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
            <p className="text-mono-data text-muted-foreground">
              India · INR · Built on the bench, tested before dispatch.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-3">
                <h2 className="text-label text-muted-foreground">{group.heading}</h2>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      {item.href && !item.comingSoon ? (
                        <Link
                          href={item.href}
                          className="inline-flex min-h-11 items-center text-sm text-foreground transition-colors duration-fast hover:text-signal-text focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span
                          aria-disabled="true"
                          className="inline-flex min-h-9 items-center gap-2 text-sm text-muted-foreground"
                        >
                          <span>{item.label}</span>
                          <span className="text-mono-data text-xs opacity-75">Soon</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-mono-data text-muted-foreground">
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <p className="text-mono-data text-muted-foreground">
              No loose wires. Manual UPI confirmation on MVP orders.
            </p>
            <Reduce3dToggle />
          </div>
        </div>
      </Container>
    </footer>
  );
}
