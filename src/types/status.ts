/**
 * Shared Canonical MADMYTH Domain Status Types
 * Reused across Phase 3 UI primitives and Phases 9/10 commerce, custom requests,
 * quotations, inventory, and manual UPI payment confirmation flows.
 */

export const ORDER_STATUSES = [
  "Order Received",
  "Payment Pending",
  "Payment Confirmed",
  "Processing",
  "Components Procurement",
  "Development in Progress",
  "Testing and Quality Checking",
  "Ready for Dispatch",
  "Shipped",
  "Delivered",
  "Cancelled",
  "Refund Initiated",
  "Refunded",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const QUOTATION_STATUSES = [
  "Draft",
  "Sent",
  "Viewed",
  "Awaiting Approval",
  "Accepted",
  "Rejected",
  "Expired",
  "Revised",
] as const;

export type QuotationStatus = (typeof QUOTATION_STATUSES)[number];

export const CUSTOM_REQUEST_STATUSES = [
  "Request Submitted",
  "Under Technical Review",
  "Additional Information Required",
  "Feasibility Confirmed",
  "Quotation Preparing",
  "Quotation Sent",
  "Awaiting Customer Approval",
  "Approved",
  "Rejected",
  "Cancelled",
] as const;

export type CustomRequestStatus = (typeof CUSTOM_REQUEST_STATUSES)[number];

export const STOCK_STATUSES = [
  "Physically available",
  "Supplier-confirmed",
  "Made-to-order",
  "Temporarily unavailable",
] as const;

export type StockStatus = (typeof STOCK_STATUSES)[number];

export const MANUAL_UPI_PAYMENT_STATUSES = [
  "Awaiting payment",
  "Proof submitted",
  "Confirmed by admin",
  "Waitlisted (unpaid)",
  "Rejected",
] as const;

export type ManualUpiPaymentStatus = (typeof MANUAL_UPI_PAYMENT_STATUSES)[number];

export type StatusDomain = "order" | "quotation" | "custom_request" | "stock" | "payment";

export type DomainStatus =
  OrderStatus | QuotationStatus | CustomRequestStatus | StockStatus | ManualUpiPaymentStatus;

export type StatusTone = "neutral" | "signal" | "info" | "warning" | "success" | "danger";
