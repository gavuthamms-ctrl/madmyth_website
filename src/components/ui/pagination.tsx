"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ currentPage, totalPages, onPageChange, className }: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex flex-wrap items-center justify-between gap-3", className)}
    >
      <p className="text-mono-data text-muted-foreground">
        Page {currentPage} of {totalPages}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          aria-label="Previous page"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border bg-surface px-3 text-sm text-foreground transition-colors duration-fast hover:border-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isCurrent ? "page" : undefined}
              aria-label={`Page ${page}`}
              className={cn(
                "text-mono-data inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border px-3 transition-colors duration-fast focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none",
                isCurrent
                  ? "border-signal bg-signal font-semibold text-ink-950"
                  : "border-border bg-surface text-foreground hover:border-muted-foreground hover:bg-muted",
              )}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border border-border bg-surface px-3 text-sm text-foreground transition-colors duration-fast hover:border-muted-foreground hover:bg-muted focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"
        >
          <ChevronRight className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
