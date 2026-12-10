import * as React from "react";
import {
  AlertCircle,
  Ban,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cog,
  Cpu,
  Eye,
  FileCheck2,
  FileEdit,
  FileQuestion,
  FileSearch,
  FileText,
  FlaskConical,
  Hourglass,
  PackageCheck,
  PackageOpen,
  ReceiptIndianRupee,
  RefreshCcw,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Truck,
  Upload,
  Wrench,
  XCircle,
  type LucideIcon,
} from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { cn } from "@/lib/utils";
import type { DomainStatus, StatusTone } from "@/types/status";

export interface StatusConfig {
  label: DomainStatus;
  tone: StatusTone;
  icon: LucideIcon;
}

/**
 * Single Canonical Status-to-Variant+Icon Map across ALL 5 MADMYTH domains.
 * Guarantees every status always displays BOTH an explicit text label AND an icon
 * (never colour alone) and shares identical semantics across Phases 3, 9, and 10.
 */
export const STATUS_CONFIG_MAP: Record<DomainStatus, StatusConfig> = {
  // Order statuses (13)
  "Order Received": { label: "Order Received", tone: "neutral", icon: ShoppingBag },
  "Payment Pending": { label: "Payment Pending", tone: "warning", icon: Clock },
  "Payment Confirmed": { label: "Payment Confirmed", tone: "success", icon: ShieldCheck },
  Processing: { label: "Processing", tone: "info", icon: Cog },
  "Components Procurement": { label: "Components Procurement", tone: "info", icon: Cpu },
  "Development in Progress": { label: "Development in Progress", tone: "info", icon: Wrench },
  "Testing and Quality Checking": {
    label: "Testing and Quality Checking",
    tone: "info",
    icon: FlaskConical,
  },
  "Ready for Dispatch": { label: "Ready for Dispatch", tone: "signal", icon: PackageOpen },
  Shipped: { label: "Shipped", tone: "info", icon: Truck },
  Delivered: { label: "Delivered", tone: "success", icon: PackageCheck },
  Cancelled: { label: "Cancelled", tone: "danger", icon: Ban },
  "Refund Initiated": { label: "Refund Initiated", tone: "warning", icon: RotateCcw },
  Refunded: { label: "Refunded", tone: "neutral", icon: ReceiptIndianRupee },

  // Quotation statuses (8)
  Draft: { label: "Draft", tone: "neutral", icon: FileEdit },
  Sent: { label: "Sent", tone: "info", icon: Send },
  Viewed: { label: "Viewed", tone: "info", icon: Eye },
  "Awaiting Approval": { label: "Awaiting Approval", tone: "signal", icon: Hourglass },
  Accepted: { label: "Accepted", tone: "success", icon: FileCheck2 },
  Rejected: { label: "Rejected", tone: "danger", icon: XCircle },
  Expired: { label: "Expired", tone: "neutral", icon: Clock },
  Revised: { label: "Revised", tone: "warning", icon: RefreshCcw },

  // Custom request statuses (10)
  "Request Submitted": { label: "Request Submitted", tone: "neutral", icon: FileText },
  "Under Technical Review": { label: "Under Technical Review", tone: "info", icon: FileSearch },
  "Additional Information Required": {
    label: "Additional Information Required",
    tone: "warning",
    icon: FileQuestion,
  },
  "Feasibility Confirmed": {
    label: "Feasibility Confirmed",
    tone: "success",
    icon: ClipboardCheck,
  },
  "Quotation Preparing": { label: "Quotation Preparing", tone: "info", icon: FileEdit },
  "Quotation Sent": { label: "Quotation Sent", tone: "info", icon: Send },
  "Awaiting Customer Approval": {
    label: "Awaiting Customer Approval",
    tone: "signal",
    icon: Hourglass,
  },
  Approved: { label: "Approved", tone: "success", icon: CheckCircle2 },

  // Stock statuses (4)
  "Physically available": { label: "Physically available", tone: "success", icon: PackageCheck },
  "Supplier-confirmed": { label: "Supplier-confirmed", tone: "info", icon: ShieldCheck },
  "Made-to-order": { label: "Made-to-order", tone: "warning", icon: Wrench },
  "Temporarily unavailable": {
    label: "Temporarily unavailable",
    tone: "danger",
    icon: AlertCircle,
  },

  // Manual UPI payment statuses (5)
  "Awaiting payment": { label: "Awaiting payment", tone: "warning", icon: Clock },
  "Proof submitted": { label: "Proof submitted", tone: "info", icon: Upload },
  "Confirmed by admin": { label: "Confirmed by admin", tone: "success", icon: ShieldCheck },
  "Waitlisted (unpaid)": { label: "Waitlisted (unpaid)", tone: "neutral", icon: Hourglass },
};

const TONE_CLASSES: Record<StatusTone, string> = {
  neutral: "border-status-neutral-border bg-status-neutral-bg text-status-neutral-fg",
  signal: "border-status-signal-border bg-status-signal-bg text-status-signal-fg",
  info: "border-status-info-border bg-status-info-bg text-status-info-fg",
  warning: "border-status-warning-border bg-status-warning-bg text-status-warning-fg",
  success: "border-status-success-border bg-status-success-bg text-status-success-fg",
  danger: "border-status-danger-border bg-status-danger-bg text-status-danger-fg",
};

export interface StatusChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  status: DomainStatus;
}

export function StatusChip({ status, className, ...props }: StatusChipProps) {
  const config = STATUS_CONFIG_MAP[status];

  return (
    <span
      data-status-tone={config.tone}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        TONE_CLASSES[config.tone],
        className,
      )}
      {...props}
    >
      <Icon icon={config.icon} size="sm" />
      <span>{config.label}</span>
    </span>
  );
}
