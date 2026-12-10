"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

import { cn } from "@/lib/utils";

export interface ComboboxOption {
  value: string;
  label: string;
  meta?: string;
  disabled?: boolean;
}

export interface ComboboxProps {
  id?: string;
  options: readonly ComboboxOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  invalid?: boolean;
  ariaLabel?: string;
  ariaDescribedBy?: string;
  className?: string;
}

export function Combobox({
  id,
  options,
  value,
  onValueChange,
  placeholder = "Select an option",
  searchPlaceholder = "Filter options...",
  emptyText = "No matching options.",
  disabled = false,
  invalid = false,
  ariaLabel,
  ariaDescribedBy,
  className,
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [activeIndex, setActiveIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);
  const listboxId = React.useId();

  const selected = options.find((opt) => opt.value === value);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.value.toLowerCase().includes(q) ||
        (opt.meta?.toLowerCase().includes(q) ?? false),
    );
  }, [options, query]);

  const safeActiveIndex = filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  React.useEffect(() => {
    if (open) {
      searchInputRef.current?.focus();
    }
  }, [open]);

  React.useEffect(() => {
    if (!open) return;
    function handleOutsideClick(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  function selectOption(option: ComboboxOption) {
    if (option.disabled) return;
    onValueChange?.(option.value);
    setOpen(false);
    setQuery("");
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length,
      );
      return;
    }
    if (event.key === "Enter" && open) {
      event.preventDefault();
      const current = filtered[safeActiveIndex];
      if (current) {
        selectOption(current);
      }
    }
  }

  return (
    <div ref={containerRef} className={cn("relative w-full", className)} onKeyDown={handleKeyDown}>
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-haspopup="listbox"
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={() => {
          setActiveIndex(0);
          setOpen((prev) => !prev);
        }}
        className={cn(
          "flex min-h-11 w-full items-center justify-between gap-2 rounded-sm border border-input bg-surface-elevated px-3.5 py-2.5 text-left text-sm text-foreground transition-colors duration-fast focus-visible:border-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          invalid && "border-status-danger-fg",
        )}
      >
        <span className={cn("truncate", !selected && "text-muted-foreground")}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronsUpDown
          className="size-4 shrink-0 text-muted-foreground"
          strokeWidth={1.5}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div className="z-dropdown absolute top-full left-0 mt-1.5 w-full rounded-md border border-border bg-popover p-1.5 text-popover-foreground">
          <div className="flex items-center gap-2 border-b border-border px-2.5 pb-1.5">
            <Search
              className="size-4 shrink-0 text-muted-foreground"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActiveIndex(0);
              }}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              className="h-9 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          <ul
            id={listboxId}
            role="listbox"
            className="mt-1 max-h-60 overflow-y-auto"
            aria-label={ariaLabel ?? placeholder}
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-3 text-sm text-muted-foreground">{emptyText}</li>
            ) : (
              filtered.map((option, index) => {
                const isSelected = option.value === value;
                const isActive = index === safeActiveIndex;
                return (
                  <li key={option.value} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      disabled={option.disabled}
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => selectOption(option)}
                      className={cn(
                        "flex min-h-11 w-full items-center justify-between gap-2 rounded-sm px-3 py-2 text-left text-sm transition-colors duration-fast disabled:pointer-events-none disabled:opacity-50",
                        isActive ? "bg-muted text-foreground" : "text-popover-foreground",
                      )}
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate">{option.label}</span>
                        {option.meta ? (
                          <span className="text-mono-data truncate text-muted-foreground">
                            {option.meta}
                          </span>
                        ) : null}
                      </span>
                      {isSelected ? (
                        <Check
                          className="size-4 shrink-0 text-signal-text"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ) : null}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
