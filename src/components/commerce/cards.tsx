import * as React from "react";
import { ArrowUpRight } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { BoardOutline, SchematicFragment } from "@/components/brand/technical-illustrations";
import { AvailabilityBadge, PriceDisplay } from "@/components/commerce/price-display";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusChip } from "@/components/ui/status-chip";
import { cn } from "@/lib/utils";
import type {
  CustomRequestStatus,
  ManualUpiPaymentStatus,
  OrderStatus,
  QuotationStatus,
  StockStatus,
} from "@/types/status";

/**
 * Customer-facing commerce card types.
 * SECURITY POLICY: No supplierCost, procurementCost, or margin fields may EVER exist
 * in any customer-facing card prop type.
 */

export interface ProjectCardProps {
  title: string;
  category: string;
  shortDescription: string;
  pricePaise: number;
  availability: StockStatus;
  imageSrc?: string;
  imageAlt?: string;
  actionLabel?: string;
  onView?: () => void;
  className?: string;
}

export function ProjectCard({
  title,
  category,
  shortDescription,
  pricePaise,
  availability,
  imageSrc,
  imageAlt,
  actionLabel = "View project",
  onView,
  className,
}: ProjectCardProps) {
  return (
    <Card className={cn("flex flex-col overflow-hidden", className)}>
      <div className="relative flex aspect-video w-full items-center justify-center border-b border-border bg-surface p-6">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={imageAlt ?? title}
            referrerPolicy="no-referrer"
            className="size-full object-cover"
          />
        ) : (
          <BoardOutline className="h-full max-h-36 w-full" />
        )}
      </div>

      <CardHeader className="space-y-2">
        <p className="text-label text-muted-foreground">{category}</p>
        <CardTitle>{title}</CardTitle>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm text-muted-foreground">{shortDescription}</p>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4">
          <PriceDisplay paise={pricePaise} size="lg" />
          <AvailabilityBadge status={availability} />
        </div>
      </CardContent>

      <CardFooter>
        <Button
          type="button"
          variant="secondary"
          className="w-full justify-between"
          onClick={onView}
          disabled={!onView}
        >
          <span>{actionLabel}</span>
          <Icon icon={ArrowUpRight} size="sm" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export interface ComponentCardProps {
  name: string;
  sku: string;
  pricePaise: number;
  availability: StockStatus;
  imageSrc?: string;
  imageAlt?: string;
  actionLabel?: string;
  onSelect?: () => void;
  className?: string;
}

export function ComponentCard({
  name,
  sku,
  pricePaise,
  availability,
  imageSrc,
  imageAlt,
  actionLabel = "Inspect part",
  onSelect,
  className,
}: ComponentCardProps) {
  return (
    <Card className={cn("flex flex-col overflow-hidden", className)}>
      <div className="flex aspect-4/3 w-full items-center justify-center border-b border-border bg-surface p-5">
        {imageSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={imageSrc}
            alt={imageAlt ?? name}
            referrerPolicy="no-referrer"
            className="size-full object-cover"
          />
        ) : (
          <SchematicFragment className="h-full max-h-28 w-full" />
        )}
      </div>

      <CardHeader className="space-y-1.5 pb-3">
        <p className="text-mono-data text-muted-foreground">{sku}</p>
        <CardTitle className="text-base font-medium">{name}</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-end space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <PriceDisplay paise={pricePaise} size="md" />
          <AvailabilityBadge status={availability} />
        </div>
      </CardContent>

      <CardFooter>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          className="w-full"
          onClick={onSelect}
          disabled={!onSelect}
        >
          {actionLabel}
        </Button>
      </CardFooter>
    </Card>
  );
}

export interface RequestCardProps {
  referenceCode: string;
  title: string;
  submittedAt: string;
  status: CustomRequestStatus;
  targetBudgetPaise?: number;
  action?: React.ReactNode;
  className?: string;
}

export function RequestCard({
  referenceCode,
  title,
  submittedAt,
  status,
  targetBudgetPaise,
  action,
  className,
}: RequestCardProps) {
  return (
    <Card className={cn("flex flex-col justify-between", className)}>
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-mono-data text-muted-foreground">{referenceCode}</span>
          <StatusChip status={status} />
        </div>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>Submitted {submittedAt}</span>
        {typeof targetBudgetPaise === "number" ? (
          <PriceDisplay paise={targetBudgetPaise} prefix="Target" size="sm" />
        ) : null}
      </CardContent>
      {action ? <CardFooter>{action}</CardFooter> : null}
    </Card>
  );
}

export interface QuotationCardProps {
  quoteNumber: string;
  projectTitle: string;
  status: QuotationStatus;
  totalPaise: number;
  validUntil: string;
  action?: React.ReactNode;
  className?: string;
}

export function QuotationCard({
  quoteNumber,
  projectTitle,
  status,
  totalPaise,
  validUntil,
  action,
  className,
}: QuotationCardProps) {
  return (
    <Card className={cn("flex flex-col justify-between", className)}>
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-mono-data text-muted-foreground">{quoteNumber}</span>
          <StatusChip status={status} />
        </div>
        <CardTitle>{projectTitle}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <PriceDisplay paise={totalPaise} size="lg" />
        <span className="text-mono-data text-muted-foreground">Valid until {validUntil}</span>
      </CardContent>
      {action ? <CardFooter>{action}</CardFooter> : null}
    </Card>
  );
}

export interface OrderCardProps {
  orderNumber: string;
  summary: string;
  placedAt: string;
  orderStatus: OrderStatus;
  paymentStatus: ManualUpiPaymentStatus;
  totalPaise: number;
  action?: React.ReactNode;
  className?: string;
}

export function OrderCard({
  orderNumber,
  summary,
  placedAt,
  orderStatus,
  paymentStatus,
  totalPaise,
  action,
  className,
}: OrderCardProps) {
  return (
    <Card className={cn("flex flex-col justify-between", className)}>
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-mono-data text-muted-foreground">{orderNumber}</span>
          <span className="text-mono-data text-muted-foreground">{placedAt}</span>
        </div>
        <CardTitle>{summary}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusChip status={orderStatus} />
          <StatusChip status={paymentStatus} />
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="text-label text-muted-foreground">Total (INR)</span>
          <PriceDisplay paise={totalPaise} size="md" />
        </div>
      </CardContent>
      {action ? <CardFooter>{action}</CardFooter> : null}
    </Card>
  );
}
