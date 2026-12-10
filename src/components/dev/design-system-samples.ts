import type { TimelineEntry } from "@/components/data-display/widgets";
import type { ComboboxOption } from "@/components/ui/combobox";
import type { ManualUpiPaymentStatus, OrderStatus, StockStatus } from "@/types/status";

/**
 * DESIGN SAMPLE FIXTURES — NOT REAL DATA
 * Strictly reserved for /dev/design-system (non-production showcase).
 * NEVER import this module from any production route or feature.
 */
export const SAMPLE_DATA_DISCLAIMER = "Design sample — not real data";

export interface SampleOrderRow {
  id: string;
  orderNumber: string;
  customerCity: string;
  orderStatus: OrderStatus;
  paymentStatus: ManualUpiPaymentStatus;
  totalPaise: number;
}

export const SAMPLE_COLOR_SWATCHES = [
  { token: "ink-950", surfaceClass: "bg-ink-950 text-cream-50", contrast: "17.01:1 (cream-50)" },
  { token: "ink-900", surfaceClass: "bg-ink-900 text-cream-50", contrast: "16.18:1 (cream-50)" },
  { token: "ink-800", surfaceClass: "bg-ink-800 text-cream-50", contrast: "15.02:1 (cream-50)" },
  { token: "signal", surfaceClass: "bg-signal text-ink-950", contrast: "6.31:1 (ink-950)" },
  {
    token: "signal-hover",
    surfaceClass: "bg-signal-hover text-ink-950",
    contrast: "7.59:1 (ink-950)",
  },
  { token: "cream-50", surfaceClass: "bg-cream-50 text-ink-950", contrast: "17.01:1 (ink-950)" },
] as const;

export const SAMPLE_COMBOBOX_OPTIONS: readonly ComboboxOption[] = [
  { value: "esp32-s3", label: "ESP32-S3 Dual-Core MCU", meta: "MM-MCU-001 · 3.3V" },
  { value: "bme280", label: "BME280 Pressure & Temp Sensor", meta: "MM-SEN-014 · I2C/SPI" },
  { value: "ina219", label: "INA219 Current Shunt Monitor", meta: "MM-PWR-008 · 26V" },
  { value: "mpu6050", label: "MPU-6050 6-Axis IMU", meta: "MM-IMU-003 · I2C" },
];

export const SAMPLE_PROJECT = {
  title: "Soil Telemetry Node (Design Sample)",
  category: "IoT & Wireless",
  shortDescription:
    "Design sample, not real data. Illustrates ProjectCard density, tabular INR pricing, and StockStatus pairing.",
  pricePaise: 425000,
  availability: "Made-to-order" as StockStatus,
};

export const SAMPLE_COMPONENTS = [
  {
    name: "ESP32-S3 Module (Design Sample)",
    sku: "MM-SAMPLE-001",
    pricePaise: 54900,
    availability: "Physically available" as StockStatus,
  },
  {
    name: "BME280 Breakout (Design Sample)",
    sku: "MM-SAMPLE-002",
    pricePaise: 29500,
    availability: "Supplier-confirmed" as StockStatus,
  },
  {
    name: "2.4GHz Ceramic Antenna (Design Sample)",
    sku: "MM-SAMPLE-003",
    pricePaise: 8500,
    availability: "Temporarily unavailable" as StockStatus,
  },
] as const;

export const SAMPLE_ADMIN_ORDERS: readonly SampleOrderRow[] = [
  {
    id: "sample-1",
    orderNumber: "MM-2026-0001",
    customerCity: "Bengaluru",
    orderStatus: "Testing and Quality Checking",
    paymentStatus: "Confirmed by admin",
    totalPaise: 425000,
  },
  {
    id: "sample-2",
    orderNumber: "MM-2026-0002",
    customerCity: "Pune",
    orderStatus: "Payment Pending",
    paymentStatus: "Proof submitted",
    totalPaise: 189900,
  },
  {
    id: "sample-3",
    orderNumber: "MM-2026-0003",
    customerCity: "Chennai",
    orderStatus: "Ready for Dispatch",
    paymentStatus: "Confirmed by admin",
    totalPaise: 649000,
  },
];

export const SAMPLE_TIMELINE: readonly TimelineEntry[] = [
  {
    id: "tl-1",
    timestamp: "09 Dec 2026 · 14:20 IST",
    status: "Confirmed by admin",
    note: "Manual UPI UTR reference verified by operations.",
    actor: "Operations Desk (sample)",
  },
  {
    id: "tl-2",
    timestamp: "09 Dec 2026 · 13:45 IST",
    status: "Proof submitted",
    note: "Customer uploaded UPI transfer screenshot and 12-digit reference.",
    actor: "Customer (sample)",
  },
  {
    id: "tl-3",
    timestamp: "09 Dec 2026 · 13:30 IST",
    status: "Order Received",
    note: "Order created; awaiting UPI transfer confirmation.",
  },
];
