"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Cpu, Layers, PackageCheck, ShieldCheck, Wrench } from "lucide-react";
import { toast } from "sonner";

import { Icon } from "@/components/brand/icon";
import { Logo } from "@/components/brand/logo";
import {
  BoardOutline,
  LeaderCallout,
  SchematicFragment,
  SignalWaveform,
  TechnicalGridPattern,
} from "@/components/brand/technical-illustrations";
import {
  ComponentCard,
  OrderCard,
  ProjectCard,
  QuotationCard,
  RequestCard,
} from "@/components/commerce/cards";
import { PriceDisplay, QuantityStepper } from "@/components/commerce/price-display";
import { DataTable, type DataTableColumn } from "@/components/data-display/data-table";
import {
  FileUploadShell,
  KeyValueList,
  ProvisionalEstimate,
  StatCard,
  Timeline,
} from "@/components/data-display/widgets";
import {
  SAMPLE_ADMIN_ORDERS,
  SAMPLE_COLOR_SWATCHES,
  SAMPLE_COMBOBOX_OPTIONS,
  SAMPLE_COMPONENTS,
  SAMPLE_DATA_DISCLAIMER,
  SAMPLE_PROJECT,
  SAMPLE_TIMELINE,
  type SampleOrderRow,
} from "@/components/dev/design-system-samples";
import { Footer } from "@/components/layout/footer";
import {
  Container,
  Grid,
  LightSection,
  PageHeader,
  Section,
  Stack,
} from "@/components/layout/primitives";
import { MotionProvider } from "@/components/motion/motion-provider";
import { SiteHeader } from "@/components/navigation/site-header";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Combobox } from "@/components/ui/combobox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  EmptyState,
  ErrorState,
  LoadingBlock,
  PartialFailureState,
  SuccessState,
} from "@/components/ui/feedback";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Pagination } from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { StatusChip } from "@/components/ui/status-chip";
import { CUSTOM_PROJECT_BUILDER_STEPS, Stepper } from "@/components/ui/stepper";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { fadeUpVariants, staggerItemVariants, staggerListVariants } from "@/lib/motion/variants";
import {
  CUSTOM_REQUEST_STATUSES,
  MANUAL_UPI_PAYMENT_STATUSES,
  ORDER_STATUSES,
  QUOTATION_STATUSES,
  STOCK_STATUSES,
} from "@/types/status";

const ORDER_TABLE_COLUMNS: readonly DataTableColumn<SampleOrderRow>[] = [
  {
    id: "order",
    header: "Order #",
    mono: true,
    sortValue: (row) => row.orderNumber,
    accessor: (row) => row.orderNumber,
  },
  {
    id: "city",
    header: "City",
    sortValue: (row) => row.customerCity,
    accessor: (row) => row.customerCity,
  },
  {
    id: "orderStatus",
    header: "Fulfillment",
    sortValue: (row) => row.orderStatus,
    accessor: (row) => <StatusChip status={row.orderStatus} />,
  },
  {
    id: "paymentStatus",
    header: "UPI Payment",
    sortValue: (row) => row.paymentStatus,
    accessor: (row) => <StatusChip status={row.paymentStatus} />,
  },
  {
    id: "total",
    header: "Total",
    align: "right",
    mono: true,
    sortValue: (row) => row.totalPaise,
    accessor: (row) => <PriceDisplay paise={row.totalPaise} size="sm" />,
  },
];

export function DesignSystemShowcase() {
  const osReducedMotion = useReducedMotion();
  const [forceReducedMotion, setForceReducedMotion] = React.useState(false);
  const [motionReplayKey, setMotionReplayKey] = React.useState(0);
  const [comboboxValue, setComboboxValue] = React.useState("esp32-s3");
  const [quantity, setQuantity] = React.useState(2);
  const [builderStep, setBuilderStep] = React.useState(2);
  const [currentPage, setCurrentPage] = React.useState(2);
  const [tableMode, setTableMode] = React.useState<"data" | "loading" | "empty" | "error">("data");
  const [dialogOpen, setDialogOpen] = React.useState(false);

  return (
    <TooltipProvider>
      <div className="min-h-dvh bg-ink-950 text-cream-50">
        <SiteHeader
          currentPath="/dev/design-system"
          cartCount={quantity}
          onSearchClick={() => toast("Search trigger clicked (design showcase)")}
          onAccountClick={() => toast("Account trigger clicked (design showcase)")}
          onCartClick={() => toast(`Cart trigger clicked (${quantity} items)`)}
        />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Container>
            <Section spacing="md">
              <PageHeader
                eyebrow="Dev Only · Returns 404 in Production"
                title="MADMYTH Design System"
                description="Complete verification workbench for tokens, typography, brand marks, accessible UI primitives, status matrix, commerce cards, admin data display, LightSection inversion, and reduced-motion rules."
                breadcrumb={
                  <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Design System" }]} />
                }
                actions={<Badge variant="signal">{SAMPLE_DATA_DISCLAIMER}</Badge>}
              />
            </Section>

            {/* 1. Brand Identity & Technical Primitives */}
            <Section spacing="sm" bordered aria-labelledby="heading-brand">
              <Stack gap="lg">
                <div>
                  <p className="text-label text-signal">01 · Brand Identity</p>
                  <h2 id="heading-brand" className="text-h2 mt-1">
                    Logo variants, Lucide icon wrapper &amp; technical linework
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-3 rounded-md border border-line bg-ink-900 p-6">
                    <p className="text-label text-cream-400">
                      Accent (dark surface · single signal pad)
                    </p>
                    <Logo variant="accent" kind="wordmark" size="lg" />
                    <div className="flex items-center gap-5 pt-2">
                      <Logo variant="accent" kind="mark" size="md" />
                      <Logo variant="accent" kind="lockup" size="sm" />
                    </div>
                  </div>
                  <div className="space-y-3 rounded-md border border-line bg-ink-900 p-6">
                    <p className="text-label text-cream-400">
                      Primary &amp; Mono (1.5px stroke Lucide icons)
                    </p>
                    <Logo variant="primary" kind="wordmark" size="lg" />
                    <div className="flex items-center gap-4 pt-2 text-cream-50">
                      <Icon icon={Cpu} size="md" label="Microcontroller" />
                      <Icon icon={Wrench} size="md" label="Custom build" />
                      <Icon icon={Layers} size="md" label="PCB layers" />
                      <Icon icon={PackageCheck} size="lg" label="Verified dispatch" />
                      <Icon icon={ShieldCheck} size="lg" label="Quality checked" />
                    </div>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-md border border-line bg-ink-900 p-6">
                  <TechnicalGridPattern className="absolute inset-0" />
                  <div className="relative grid gap-6 md:grid-cols-3">
                    <div className="space-y-2">
                      <p className="text-label text-cream-400">Schematic Fragment</p>
                      <SchematicFragment
                        className="h-28 w-full"
                        label="Pull-up schematic fragment"
                      />
                    </div>
                    <div className="space-y-2">
                      <p className="text-label text-cream-400">Signal Waveform</p>
                      <SignalWaveform className="h-28 w-full" label="PWM waveform diagram" />
                    </div>
                    <div className="space-y-2">
                      <p className="text-label text-cream-400">
                        ESP32-Class Board Outline + Leader
                      </p>
                      <BoardOutline
                        className="h-28 w-full"
                        label="Original ESP32-class dev board orthographic outline"
                      />
                      <LeaderCallout
                        code="MCU-01"
                        caption="6 named sub-parts · Phase 4 GLB"
                        accent
                      />
                    </div>
                  </div>
                </div>
              </Stack>
            </Section>

            {/* 2. Colours, Typography, Spacing, Radii */}
            <Section spacing="sm" bordered aria-labelledby="heading-tokens">
              <Stack gap="lg">
                <div>
                  <p className="text-label text-signal">02 · Tokens &amp; Type Scale</p>
                  <h2 id="heading-tokens" className="text-h2 mt-1">
                    Measured WCAG AA palette, fluid typography, spacing &amp; radii
                  </h2>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {SAMPLE_COLOR_SWATCHES.map((swatch) => (
                    <div
                      key={swatch.token}
                      className={`rounded-md border border-line p-4 ${swatch.surfaceClass}`}
                    >
                      <p className="text-mono-data font-semibold">{swatch.token}</p>
                      <p className="text-mono-data mt-1 opacity-85">WCAG {swatch.contrast}</p>
                    </div>
                  ))}
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Fluid Type Scale</CardTitle>
                    <CardDescription>
                      Geist Sans primary + Geist Mono data (&lt;5% text)
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-display-l">Display L · 80 / 40</p>
                    <p className="text-h1">Heading 1 · 56 / 32</p>
                    <p className="text-h2">Heading 2 · 36 / 26</p>
                    <p className="text-h3">Heading 3 · 24 / 20</p>
                    <p className="text-body-l measure-body text-cream-400">
                      Body L (20 / 18) constrained to 65ch measure for clear technical reading.
                    </p>
                    <p className="text-body measure-body text-cream-400">
                      Body (16px, line-height 1.55) with crisp ink hierarchy and zero shadows.
                    </p>
                    <div className="flex flex-wrap items-center gap-6 pt-2">
                      <span className="text-label text-signal">Caption / Label (+0.08em)</span>
                      <span className="text-mono-data text-cream-50">
                        SKU: MM-ESP32-01 · ₹4,250 · 3.30V
                      </span>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid gap-4 md:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>Radii Scale (4px / 8px / 999px)</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap items-center gap-4">
                      <div className="text-mono-data rounded-sm border border-line bg-ink-800 px-4 py-3">
                        rounded-sm (4px)
                      </div>
                      <div className="text-mono-data rounded-md border border-line bg-ink-800 px-4 py-3">
                        rounded-md (8px)
                      </div>
                      <div className="text-mono-data rounded-pill border border-line bg-ink-800 px-4 py-3">
                        rounded-pill (999px)
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>4px Base Spacing Scale</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {[
                        { label: "4px", bar: "w-1" },
                        { label: "8px", bar: "w-2" },
                        { label: "16px", bar: "w-4" },
                        { label: "24px", bar: "w-6" },
                        { label: "48px", bar: "w-12" },
                        { label: "64px", bar: "w-16" },
                      ].map((sp) => (
                        <div key={sp.label} className="flex items-center gap-3">
                          <span className="text-mono-data w-12 text-cream-400">{sp.label}</span>
                          <span className={`h-3 rounded-sm bg-signal ${sp.bar}`} />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </Stack>
            </Section>

            {/* 3. UI Primitives */}
            <Section spacing="sm" bordered aria-labelledby="heading-primitives">
              <Stack gap="lg">
                <div>
                  <p className="text-label text-signal">03 · UI Primitives</p>
                  <h2 id="heading-primitives" className="text-h2 mt-1">
                    Controls, inputs, overlays &amp; navigation primitives (44px touch targets)
                  </h2>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Buttons, Tooltip &amp; Dialog</CardTitle>
                    <CardDescription>
                      Rule: at most ONE primary signal CTA per viewport in production pages.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap items-center gap-3">
                    <Button
                      variant="primary"
                      onClick={() => toast.success("Primary action recorded")}
                    >
                      Primary CTA
                    </Button>
                    <Button variant="secondary" onClick={() => toast("Secondary action")}>
                      Secondary
                    </Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="primary" disabled>
                      Disabled
                    </Button>
                    <Button variant="primary" loading>
                      Saving
                    </Button>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="secondary"
                          size="icon"
                          aria-label="Hardware specification info"
                        >
                          <Icon icon={Cpu} size="md" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Hairline tooltip · zero drop shadow</TooltipContent>
                    </Tooltip>
                    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                      <DialogTrigger asChild>
                        <Button variant="secondary">Open Dialog</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Confirm UPI verification</DialogTitle>
                          <DialogDescription>
                            Solid ink overlay token (`bg-overlay`), zero backdrop-blur, 1px border.
                          </DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                          <Button variant="secondary" onClick={() => setDialogOpen(false)}>
                            Cancel
                          </Button>
                          <Button
                            variant="primary"
                            onClick={() => {
                              setDialogOpen(false);
                              toast.success("Action confirmed");
                            }}
                          >
                            Confirm
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>
                    <Spinner label="Loading example" />
                    <Avatar name="Aarav Nair" />
                  </CardContent>
                </Card>

                <div className="grid gap-6 lg:grid-cols-2">
                  <Card>
                    <CardHeader>
                      <CardTitle>FormField, Input, Select, Combobox &amp; Textarea</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <Field
                        id="ds-project-name"
                        label="Project Name"
                        helperText="Plain engineering title, 3–80 characters."
                        required
                      >
                        {(controlProps) => (
                          <Input placeholder="Autonomous Line Follower" {...controlProps} />
                        )}
                      </Field>

                      <Field
                        id="ds-pincode-error"
                        label="Delivery PIN Code (Error State)"
                        error="Enter a valid 6-digit Indian PIN code."
                      >
                        {(controlProps) => <Input defaultValue="5600" readOnly {...controlProps} />}
                      </Field>

                      <div className="space-y-2">
                        <Label htmlFor="ds-combobox">Component Combobox</Label>
                        <Combobox
                          id="ds-combobox"
                          options={SAMPLE_COMBOBOX_OPTIONS}
                          value={comboboxValue}
                          onValueChange={setComboboxValue}
                          ariaLabel="Select hardware component"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ds-domain-select">Engineering Domain</Label>
                        <Select defaultValue="iot">
                          <SelectTrigger id="ds-domain-select">
                            <SelectValue placeholder="Choose domain" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="iot">IoT &amp; Wireless</SelectItem>
                            <SelectItem value="embedded">Embedded Systems</SelectItem>
                            <SelectItem value="robotics">Robotics</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ds-notes">Technical Notes</Label>
                        <Textarea
                          id="ds-notes"
                          placeholder="Voltage rails, enclosure dimensions..."
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>
                        Selection Controls, Tabs, Accordion, Progress &amp; Pagination
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-5">
                      <div className="flex flex-wrap items-center gap-6">
                        <label className="inline-flex cursor-pointer items-center gap-1 text-sm">
                          <Checkbox defaultChecked />
                          <span>Include BOM sheet</span>
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                          <Switch defaultChecked />
                          <span>Pre-flashed firmware</span>
                        </label>
                      </div>

                      <RadioGroup
                        defaultValue="upi"
                        className="flex flex-wrap gap-6"
                        aria-label="Payment method"
                      >
                        <label className="inline-flex cursor-pointer items-center gap-1 text-sm">
                          <RadioGroupItem value="upi" />
                          <span>Manual UPI QR (MVP)</span>
                        </label>
                        <label className="inline-flex cursor-pointer items-center gap-1 text-sm opacity-60">
                          <RadioGroupItem value="gateway" disabled />
                          <span>Online Gateway (Post-MVP)</span>
                        </label>
                      </RadioGroup>

                      <Tabs defaultValue="specs">
                        <TabsList>
                          <TabsTrigger value="specs">Specs</TabsTrigger>
                          <TabsTrigger value="bom">BOM</TabsTrigger>
                          <TabsTrigger value="qc">QC Check</TabsTrigger>
                        </TabsList>
                        <TabsContent value="specs" className="text-sm text-muted-foreground">
                          3.3V regulated rail, dual UART, 12-bit ADC channels, tested under bench
                          load.
                        </TabsContent>
                        <TabsContent value="bom" className="text-sm text-muted-foreground">
                          Verified BOM ships with component part numbers and schematic PDF.
                        </TabsContent>
                        <TabsContent value="qc" className="text-sm text-muted-foreground">
                          Every board passes continuity, power-rail, and firmware smoke test before
                          dispatch.
                        </TabsContent>
                      </Tabs>

                      <Accordion type="single" collapsible>
                        <AccordionItem value="upi-verify">
                          <AccordionTrigger>
                            How does manual UPI confirmation work?
                          </AccordionTrigger>
                          <AccordionContent>
                            Scan the UPI QR code, submit your 12-digit UTR reference, and operations
                            confirms payment manually within 2–4 working hours.
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>

                      <Progress value={68} label="Build completion" showValue />
                      <Pagination
                        currentPage={currentPage}
                        totalPages={4}
                        onPageChange={setCurrentPage}
                      />
                    </CardContent>
                  </Card>
                </div>
              </Stack>
            </Section>

            {/* 4. Full StatusChip Matrix (All 40 statuses) */}
            <Section spacing="sm" bordered aria-labelledby="heading-status">
              <Stack gap="lg">
                <div>
                  <p className="text-label text-signal">04 · Canonical Status Matrix</p>
                  <h2 id="heading-status" className="text-h2 mt-1">
                    Single typed StatusChip (label + icon across all 5 domains)
                  </h2>
                </div>

                {[
                  { title: "Order Statuses (13)", items: ORDER_STATUSES },
                  { title: "Quotation Statuses (8)", items: QUOTATION_STATUSES },
                  { title: "Custom Request Statuses (10)", items: CUSTOM_REQUEST_STATUSES },
                  { title: "Stock Availability (4)", items: STOCK_STATUSES },
                  { title: "Manual UPI Payment (5)", items: MANUAL_UPI_PAYMENT_STATUSES },
                ].map((group) => (
                  <div key={group.title} className="space-y-2.5">
                    <h3 className="text-label text-cream-400">{group.title}</h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((status) => (
                        <StatusChip key={`${group.title}-${status}`} status={status} />
                      ))}
                    </div>
                  </div>
                ))}
              </Stack>
            </Section>

            {/* 5. Commerce & Business Cards */}
            <Section spacing="sm" bordered aria-labelledby="heading-commerce">
              <Stack gap="lg">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-label text-signal">05 · Commerce &amp; Business Cards</p>
                    <h2 id="heading-commerce" className="text-h2 mt-1">
                      Presentational cards · INR integer paise · zero supplier/margin fields
                    </h2>
                  </div>
                  <QuantityStepper
                    value={quantity}
                    onChange={setQuantity}
                    label="Sample quantity"
                  />
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  <ProjectCard
                    {...SAMPLE_PROJECT}
                    onView={() => toast("ProjectCard clicked (design sample)")}
                  />
                  <RequestCard
                    referenceCode="CR-2026-014"
                    title="LoRa Telemetry Enclosure (Design Sample)"
                    submittedAt="09 Dec 2026"
                    status="Under Technical Review"
                    targetBudgetPaise={650000}
                    action={
                      <Button variant="secondary" size="sm" className="w-full" disabled>
                        Review thread (Phase 8)
                      </Button>
                    }
                  />
                  <QuotationCard
                    quoteNumber="QT-2026-009"
                    projectTitle="Solar BMS Controller (Design Sample)"
                    status="Awaiting Approval"
                    totalPaise={780000}
                    validUntil="16 Dec 2026"
                    action={
                      <Button variant="secondary" size="sm" className="w-full" disabled>
                        Inspect quotation (Phase 8)
                      </Button>
                    }
                  />
                  <OrderCard
                    orderNumber="MM-2026-0001"
                    summary="Soil Telemetry Node + 2 Sensors (Design Sample)"
                    placedAt="09 Dec 2026"
                    orderStatus="Testing and Quality Checking"
                    paymentStatus="Confirmed by admin"
                    totalPaise={484000}
                  />
                  <ProvisionalEstimate
                    minPaise={380000}
                    maxPaise={520000}
                    leadTimeDays="6–9 business days"
                    notes="Design sample, not real data. Final quotation issued after technical review."
                  />
                  <FileUploadShell />
                </div>
              </Stack>
            </Section>

            {/* 6. Admin-Ready Data Display */}
            <Section spacing="sm" bordered aria-labelledby="heading-data">
              <Stack gap="lg">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-label text-signal">06 · Admin Data Display</p>
                    <h2 id="heading-data" className="text-h2 mt-1">
                      Dense tables, stat cards, key-value list, timeline &amp; builder stepper
                    </h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["data", "loading", "empty", "error"] as const).map((mode) => (
                      <Button
                        key={mode}
                        size="sm"
                        variant={tableMode === mode ? "primary" : "secondary"}
                        onClick={() => setTableMode(mode)}
                      >
                        Table: {mode}
                      </Button>
                    ))}
                  </div>
                </div>

                <Grid columns={4} gap="sm">
                  <StatCard label="Pending UPI Proofs" value="03" helper="Design sample metric" />
                  <StatCard label="Builds in QC" value="05" helper="Design sample metric" />
                  <StatCard label="Open Requests" value="08" helper="Design sample metric" />
                  <StatCard label="Dispatch Queue" value="02" helper="Design sample metric" />
                </Grid>

                <DataTable
                  caption="Sample operations order queue (design sample, not real data)"
                  columns={ORDER_TABLE_COLUMNS}
                  rows={tableMode === "empty" ? [] : SAMPLE_ADMIN_ORDERS}
                  rowKey={(row) => row.id}
                  loading={tableMode === "loading"}
                  error={
                    tableMode === "error"
                      ? "Unable to reach the order ledger right now. Retry in a moment."
                      : undefined
                  }
                  renderRowActions={(row) => (
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => toast(`Selected ${row.orderNumber}`)}
                    >
                      Inspect
                    </Button>
                  )}
                />

                <div className="space-y-3">
                  <h3 className="text-label text-cream-400">
                    Custom Project Builder Stepper (6 steps)
                  </h3>
                  <Stepper
                    steps={CUSTOM_PROJECT_BUILDER_STEPS}
                    currentStep={builderStep}
                    onStepSelect={setBuilderStep}
                    ariaLabel="Custom Project Builder steps"
                  />
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                  <KeyValueList
                    items={[
                      {
                        key: "MCU Architecture",
                        value: "ESP32-S3 (Dual-Core 240 MHz)",
                        mono: true,
                      },
                      { key: "Supply Rail", value: "5V USB-C / 3.7V LiPo JST-PH", mono: true },
                      {
                        key: "Payment Mode (MVP)",
                        value: "Manual UPI QR + Operations Verification",
                      },
                      {
                        key: "Market & Currency",
                        value: "India · INR (Integer Paise)",
                        mono: true,
                      },
                    ]}
                  />
                  <Timeline entries={SAMPLE_TIMELINE} />
                </div>
              </Stack>
            </Section>

            {/* 7. Feedback States & Motion Demo */}
            <Section spacing="sm" aria-labelledby="heading-feedback">
              <Stack gap="lg">
                <div>
                  <p className="text-label text-signal">07 · Feedback &amp; Motion Primitives</p>
                  <h2 id="heading-feedback" className="text-h2 mt-1">
                    Voice-aligned states &amp; reduced-motion Framer Motion controls
                  </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <EmptyState
                    title="No customer reviews yet"
                    description="Reviews appear here after your first verified order."
                  />
                  <SuccessState
                    title="UPI payment proof received"
                    description="Our team verifies manual UPI references within 2–4 working hours."
                  />
                  <ErrorState
                    title="Could not save shipping address"
                    description="Check your 6-digit Indian PIN code and try submitting again."
                    referenceId="ERR-PIN-01"
                  />
                  <PartialFailureState
                    title="2 of 3 components added"
                    description="One item is temporarily unavailable and was skipped."
                    items={["MM-SAMPLE-003 · 2.4GHz Ceramic Antenna (Temporarily unavailable)"]}
                  />
                </div>

                <LoadingBlock lines={3} />

                <Separator />

                <Card>
                  <CardHeader>
                    <CardTitle>Framer Motion UI Micro-Interactions</CardTitle>
                    <CardDescription>
                      Transform &amp; opacity only. OS reduced-motion:{" "}
                      <span className="text-mono-data">{String(osReducedMotion)}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap items-center gap-4">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
                        <Switch
                          checked={forceReducedMotion}
                          onCheckedChange={setForceReducedMotion}
                        />
                        <span>Force reduced motion</span>
                      </label>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setMotionReplayKey((k) => k + 1)}
                      >
                        Replay transition
                      </Button>
                    </div>

                    <MotionProvider reducedMotion={forceReducedMotion ? "always" : "user"}>
                      <motion.div
                        key={motionReplayKey}
                        variants={staggerListVariants}
                        initial="hidden"
                        animate="visible"
                        className="grid gap-3 sm:grid-cols-3"
                      >
                        {["fade-up (300ms)", "stagger item (150ms)", "reduced-motion safe"].map(
                          (item) => (
                            <motion.div
                              key={item}
                              variants={staggerItemVariants}
                              className="rounded-sm border border-border bg-surface p-4 text-sm text-foreground"
                            >
                              {item}
                            </motion.div>
                          ),
                        )}
                      </motion.div>
                      <motion.p
                        key={`p-${motionReplayKey}`}
                        variants={fadeUpVariants}
                        initial="hidden"
                        animate="visible"
                        className="text-mono-data mt-3 text-muted-foreground"
                      >
                        GSAP owns scroll timelines in Phase 4; Framer Motion owns UI
                        micro-interactions only.
                      </motion.p>
                    </MotionProvider>
                  </CardContent>
                </Card>
              </Stack>
            </Section>
          </Container>

          {/* 8. Scoped LightSection Demo (Components Marketplace & Long-Form Reading ONLY) */}
          <LightSection spacing="md" aria-labelledby="heading-light">
            <Container>
              <Stack gap="lg">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-label text-signal-text">
                      08 · Scoped LightSection (Components Marketplace &amp; Long-Form Reading Only)
                    </p>
                    <h2 id="heading-light" className="text-h2 text-foreground">
                      Warm cream surface with WCAG AA calibrated tokens
                    </h2>
                    <p className="text-body measure-body text-muted-foreground">
                      Inside LightSection, semantic tokens automatically invert while primary CTAs
                      keep ink-950 on signal (6.31:1) and status chips maintain &gt;= 4.6:1
                      contrast.
                    </p>
                  </div>
                  <Logo variant="inverse" kind="wordmark" size="md" />
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                  {SAMPLE_COMPONENTS.map((part) => (
                    <ComponentCard
                      key={part.sku}
                      {...part}
                      onSelect={() => toast(`Inspected ${part.sku} (design sample)`)}
                    />
                  ))}
                </div>
              </Stack>
            </Container>
          </LightSection>
        </main>

        <Footer />
      </div>
    </TooltipProvider>
  );
}
