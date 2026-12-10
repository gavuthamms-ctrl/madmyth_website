"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export type SortDirection = "asc" | "desc";

export interface DataTableColumn<T> {
  id: string;
  header: string;
  accessor: (row: T) => React.ReactNode;
  sortValue?: (row: T) => string | number;
  align?: "left" | "right";
  mono?: boolean;
}

export interface DataTableProps<T> {
  columns: readonly DataTableColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  caption?: string;
  loading?: boolean;
  error?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  renderRowActions?: (row: T) => React.ReactNode;
  onRowSelect?: (row: T) => void;
  className?: string;
}

/**
 * Dense Admin-Ready DataTable (Presentational).
 * Sticky header, tabular mono numerals, keyboard-accessible sorting & row activation,
 * explicit loading, empty, and error rows.
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  caption,
  loading = false,
  error,
  emptyTitle = "No records found",
  emptyDescription = "Records will appear here once created.",
  renderRowActions,
  onRowSelect,
  className,
}: DataTableProps<T>) {
  const [sortState, setSortState] = React.useState<{ id: string; direction: SortDirection } | null>(
    null,
  );

  const sortedRows = React.useMemo(() => {
    if (!sortState) return rows;
    const col = columns.find((c) => c.id === sortState.id);
    if (!col?.sortValue) return rows;
    const getter = col.sortValue;
    return [...rows].sort((a, b) => {
      const av = getter(a);
      const bv = getter(b);
      const cmp =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sortState.direction === "asc" ? cmp : -cmp;
    });
  }, [columns, rows, sortState]);

  function toggleSort(columnId: string) {
    setSortState((prev) => {
      if (!prev || prev.id !== columnId) {
        return { id: columnId, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { id: columnId, direction: "desc" };
      }
      return null;
    });
  }

  const totalColumns = columns.length + (renderRowActions ? 1 : 0);

  return (
    <Table className={className} aria-label={caption}>
      {caption ? <caption className="sr-only">{caption}</caption> : null}
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          {columns.map((column) => {
            const isSorted = sortState?.id === column.id;
            const ariaSort = isSorted
              ? sortState.direction === "asc"
                ? "ascending"
                : "descending"
              : column.sortValue
                ? "none"
                : undefined;

            return (
              <TableHead
                key={column.id}
                scope="col"
                aria-sort={ariaSort}
                className={cn(column.align === "right" && "text-right")}
              >
                {column.sortValue ? (
                  <button
                    type="button"
                    onClick={() => toggleSort(column.id)}
                    className={cn(
                      "text-label inline-flex min-h-11 items-center gap-1.5 text-muted-foreground transition-colors duration-fast hover:text-foreground focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none",
                      column.align === "right" && "ml-auto",
                    )}
                  >
                    <span>{column.header}</span>
                    <Icon
                      icon={
                        isSorted
                          ? sortState.direction === "asc"
                            ? ArrowUp
                            : ArrowDown
                          : ArrowUpDown
                      }
                      size="sm"
                    />
                  </button>
                ) : (
                  column.header
                )}
              </TableHead>
            );
          })}
          {renderRowActions ? (
            <TableHead scope="col" className="text-right">
              Actions
            </TableHead>
          ) : null}
        </TableRow>
      </TableHeader>

      <TableBody>
        {loading ? (
          Array.from({ length: 4 }).map((_, rowIdx) => (
            <TableRow key={`loading-${rowIdx}`}>
              {Array.from({ length: totalColumns }).map((__, cellIdx) => (
                <TableCell key={`loading-${rowIdx}-${cellIdx}`}>
                  <Skeleton className="h-4 w-full max-w-32" />
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : error ? (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={totalColumns} className="py-8">
              <div role="alert" className="space-y-1 text-status-danger-fg">
                <p className="text-sm font-medium">Unable to load table records</p>
                <p className="text-xs text-muted-foreground">{error}</p>
              </div>
            </TableCell>
          </TableRow>
        ) : sortedRows.length === 0 ? (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={totalColumns} className="py-8">
              <div className="space-y-1">
                <p className="text-sm font-medium text-foreground">{emptyTitle}</p>
                <p className="text-xs text-muted-foreground">{emptyDescription}</p>
              </div>
            </TableCell>
          </TableRow>
        ) : (
          sortedRows.map((row) => {
            const key = rowKey(row);
            return (
              <TableRow
                key={key}
                tabIndex={onRowSelect ? 0 : undefined}
                onClick={onRowSelect ? () => onRowSelect(row) : undefined}
                onKeyDown={
                  onRowSelect
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          onRowSelect(row);
                        }
                      }
                    : undefined
                }
                className={cn(
                  onRowSelect &&
                    "cursor-pointer focus-visible:ring-2 focus-visible:ring-signal focus-visible:outline-none focus-visible:ring-inset",
                )}
              >
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    className={cn(
                      column.mono && "text-mono-data",
                      column.align === "right" && "text-right",
                    )}
                  >
                    {column.accessor(row)}
                  </TableCell>
                ))}
                {renderRowActions ? (
                  <TableCell className="text-right">{renderRowActions(row)}</TableCell>
                ) : null}
              </TableRow>
            );
          })
        )}
      </TableBody>
    </Table>
  );
}
