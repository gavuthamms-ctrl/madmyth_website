"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { formatINR } from "@/lib/money";
import { indianPincodeSchema } from "@/lib/validation/primitives";

const sampleSchema = z.object({
  title: z.string().min(3, "Enter at least 3 characters"),
  pincode: indianPincodeSchema,
  domain: z.string().min(1, "Select a domain"),
  notes: z.string().min(10, "Provide at least 10 characters of technical context"),
});

type SampleFormValues = z.infer<typeof sampleSchema>;

export function DevUiShowcase() {
  const [dialogOpen, setDialogOpen] = React.useState(false);

  const form = useForm<SampleFormValues>({
    resolver: zodResolver(sampleSchema),
    defaultValues: {
      title: "",
      pincode: "",
      domain: "",
      notes: "",
    },
  });

  function onSubmit(values: SampleFormValues) {
    toast.success("Form validated", {
      description: `${values.title} (${values.domain} · PIN ${values.pincode})`,
    });
  }

  return (
    <main className="mx-auto max-w-5xl space-y-10 px-6 py-12">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="signal">DEV ONLY</Badge>
          <span className="font-mono text-xs text-cream-400">
            Returns 404 when NODE_ENV === &quot;production&quot;
          </span>
        </div>
        <h1 className="type-h1 text-cream-50">MADMYTH UI Primitives &amp; Tokens</h1>
        <p className="type-body text-cream-400">
          Verification workbench for all 12 shadcn/ui primitives restyled to MADMYTH tokens,
          hairline borders, signal focus rings, and 44px minimum touch targets.
        </p>
      </header>

      <Separator />

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Token Swatches</CardTitle>
            <CardDescription>60-30-10 dark workbench discipline</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3 font-mono text-xs">
            <div className="rounded-[var(--radius-sm)] border border-line bg-ink-950 p-3 text-cream-50">
              ink-950
            </div>
            <div className="rounded-[var(--radius-sm)] border border-line bg-ink-900 p-3 text-cream-50">
              ink-900
            </div>
            <div className="rounded-[var(--radius-sm)] border border-line bg-ink-800 p-3 text-cream-50">
              ink-800
            </div>
            <div className="rounded-[var(--radius-sm)] border border-line bg-signal p-3 font-semibold text-ink-950">
              signal / ink-950
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monetary &amp; Status Badges</CardTitle>
            <CardDescription>Tabular mono INR formatting + paired labels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="type-mono text-2xl font-semibold text-cream-50">{formatINR(149950)}</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="default">WAITLIST</Badge>
              <Badge variant="signal">ACTION REQUIRED</Badge>
              <Badge variant="success">PAYMENT CONFIRMED</Badge>
              <Badge variant="warning">MADE TO ORDER</Badge>
              <Badge variant="danger">UNAVAILABLE</Badge>
              <Badge variant="info">IN QC</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Button States</CardTitle>
          <CardDescription>
            Single primary style (signal) + secondary, ghost, destructive, disabled, loading
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <Button variant="primary" onClick={() => toast("Primary action triggered")}>
            Primary Action
          </Button>
          <Button variant="secondary" onClick={() => toast.info("Secondary action triggered")}>
            Secondary
          </Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Button variant="primary" loading>
            Loading
          </Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="secondary">Open Dialog</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Confirm Action</DialogTitle>
                <DialogDescription>
                  Modal dialog styled with ink-900 surface, hairline line border, and 44px close
                  button.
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
                    toast.success("Dialog confirmed");
                  }}
                >
                  Confirm
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Input States</CardTitle>
            <CardDescription>Default, disabled, and aria-invalid error states</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="dev-input-default">Default Input</Label>
              <Input id="dev-input-default" placeholder="ESP32-S3-DevKitC-1" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dev-input-disabled">Disabled Input</Label>
              <Input id="dev-input-disabled" value="Read-only hardware SKU" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dev-input-error" className="text-danger">
                Error State Input
              </Label>
              <Input id="dev-input-error" aria-invalid="true" defaultValue="invalid-utr" readOnly />
              <p className="text-xs text-danger">Must be a valid 12-digit UTR reference.</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Skeleton Loading State</CardTitle>
            <CardDescription>Token-colored ink-800 placeholders</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex gap-3 pt-2">
              <Skeleton className="h-11 w-32" />
              <Skeleton className="h-11 w-24" />
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Form Validation (React Hook Form + Zod)</CardTitle>
          <CardDescription>
            Submit empty to inspect accessible error states across Input, Select, and Textarea.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <CardContent className="grid gap-5 md:grid-cols-2">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Smart Greenhouse Controller" {...field} />
                    </FormControl>
                    <FormDescription>Minimum 3 characters.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="pincode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Delivery PIN Code (India)</FormLabel>
                    <FormControl>
                      <Input placeholder="560001" inputMode="numeric" {...field} />
                    </FormControl>
                    <FormDescription>6-digit Indian PIN code.</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="domain"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Engineering Domain</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select domain" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="iot">IoT &amp; Wireless</SelectItem>
                        <SelectItem value="robotics">Robotics</SelectItem>
                        <SelectItem value="embedded">Embedded Systems</SelectItem>
                        <SelectItem value="pcb">Custom PCB</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Technical Requirements</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe voltage rails, target MCU, and enclosure constraints..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" variant="primary">
                Validate Form
              </Button>
              <Button type="button" variant="secondary" onClick={() => form.reset()}>
                Reset
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </main>
  );
}
