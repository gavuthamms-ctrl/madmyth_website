import * as React from "react";
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Logo } from "@/components/brand/logo";
import { PriceDisplay } from "@/components/commerce/price-display";
import { SiteHeader } from "@/components/navigation/site-header";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { STATUS_CONFIG_MAP, StatusChip } from "@/components/ui/status-chip";
import { CUSTOM_PROJECT_BUILDER_STEPS, Stepper } from "@/components/ui/stepper";
import {
  CUSTOM_REQUEST_STATUSES,
  MANUAL_UPI_PAYMENT_STATUSES,
  ORDER_STATUSES,
  QUOTATION_STATUSES,
  STOCK_STATUSES,
  type DomainStatus,
} from "@/types/status";

afterEach(() => {
  cleanup();
});

describe("Button", () => {
  it("renders variants, handles disabled state, and marks loading buttons aria-busy", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button variant="primary" onClick={onClick}>
        Request Quote
      </Button>,
    );

    const btn = screen.getByRole("button", { name: "Request Quote" });
    expect(btn).toBeEnabled();
    expect(btn).not.toHaveAttribute("aria-busy");
    fireEvent.click(btn);
    expect(onClick).toHaveBeenCalledTimes(1);

    rerender(
      <Button variant="secondary" disabled onClick={onClick}>
        Request Quote
      </Button>,
    );
    expect(screen.getByRole("button", { name: "Request Quote" })).toBeDisabled();

    rerender(
      <Button variant="primary" loading onClick={onClick}>
        Submitting
      </Button>,
    );
    const loadingBtn = screen.getByRole("button", { name: "Submitting" });
    expect(loadingBtn).toBeDisabled();
    expect(loadingBtn).toHaveAttribute("aria-busy", "true");
    fireEvent.click(loadingBtn);
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

describe("Field", () => {
  it("links label, helper text, and inline error via aria-describedby and sets aria-invalid", () => {
    render(
      <Field
        id="upi-ref"
        label="UPI Reference"
        helperText="12-digit UTR from your payment app."
        error="Enter a valid 12-digit UTR."
        required
      >
        {(controlProps) => <Input {...controlProps} placeholder="412345678901" />}
      </Field>,
    );

    const input = screen.getByLabelText(/UPI Reference/i);
    expect(input).toHaveAttribute("id", "upi-ref");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", "upi-ref-helper upi-ref-error");
    expect(input).toBeRequired();

    expect(screen.getByText("12-digit UTR from your payment app.")).toHaveAttribute(
      "id",
      "upi-ref-helper",
    );
    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("id", "upi-ref-error");
    expect(alert).toHaveTextContent("Enter a valid 12-digit UTR.");
  });
});

describe("StatusChip", () => {
  const allStatuses: DomainStatus[] = [
    ...ORDER_STATUSES,
    ...QUOTATION_STATUSES,
    ...CUSTOM_REQUEST_STATUSES,
    ...STOCK_STATUSES,
    ...MANUAL_UPI_PAYMENT_STATUSES,
  ];

  const validTones = new Set(["neutral", "signal", "info", "warning", "success", "danger"]);

  it("maps every status across all 5 domains (40 total) to a valid tone, text label, and icon", () => {
    expect(allStatuses).toHaveLength(40);
    const uniqueStatuses = Array.from(new Set(allStatuses));

    for (const status of uniqueStatuses) {
      const config = STATUS_CONFIG_MAP[status];
      expect(config, `Missing STATUS_CONFIG_MAP entry for "${status}"`).toBeDefined();
      expect(validTones.has(config.tone)).toBe(true);
      expect(config.label).toBe(status);

      const { container, unmount } = render(<StatusChip status={status} />);
      const chip = container.firstElementChild as HTMLElement;
      expect(chip).toHaveAttribute("data-status-tone", config.tone);
      expect(within(chip).getByText(status)).toBeVisible();
      expect(chip.querySelector("svg")).not.toBeNull();
      unmount();
    }
  });
});

describe("PriceDisplay", () => {
  it("formats exact integer paise in Indian Rupee grouping", () => {
    const { rerender } = render(<PriceDisplay paise={124900} />);
    expect(screen.getByText("₹1,249")).toBeVisible();

    rerender(<PriceDisplay paise={124950} showPaise prefix="From" />);
    expect(screen.getByText("From")).toBeVisible();
    expect(screen.getByText("₹1,249.50")).toBeVisible();

    rerender(<PriceDisplay paise={25000000} />);
    expect(screen.getByText("₹2,50,000")).toBeVisible();
  });
});

describe("Logo", () => {
  it("exposes accessible role/name by default and hides decorative instances when label is empty", () => {
    const { container, rerender } = render(<Logo variant="accent" kind="wordmark" />);
    const img = screen.getByRole("img", { name: "MADMYTH" });
    expect(img).toBeVisible();

    rerender(<Logo variant="inverse" kind="mark" label="" />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).not.toHaveAttribute("role");

    rerender(<Logo variant="mono" kind="lockup" label="MADMYTH Engineering" />);
    expect(screen.getByRole("img", { name: "MADMYTH Engineering" })).toBeVisible();
  });
});

describe("Stepper", () => {
  it("marks current step with aria-current='step' and allows navigating only completed or active steps", () => {
    const onSelect = vi.fn();
    render(
      <Stepper
        steps={CUSTOM_PROJECT_BUILDER_STEPS}
        currentStep={2}
        onStepSelect={onSelect}
        ariaLabel="Custom Project Builder"
      />,
    );

    expect(CUSTOM_PROJECT_BUILDER_STEPS).toHaveLength(6);
    const nav = screen.getByRole("navigation", { name: "Custom Project Builder" });
    const items = within(nav).getAllByRole("listitem");
    expect(items).toHaveLength(6);
    expect(items[2]).toHaveAttribute("aria-current", "step");
    expect(items[0]).not.toHaveAttribute("aria-current");

    // Step 0 ("Idea") is completed and clickable
    fireEvent.click(within(items[0]!).getByRole("button"));
    expect(onSelect).toHaveBeenCalledWith(0);

    // Step 4 ("Budget & timeline") is future and not clickable
    expect(within(items[4]!).queryByRole("button")).toBeNull();
  });
});

describe("SiteHeader", () => {
  it("contains zero admin links, opens the mobile menu sheet, and closes it on Escape", () => {
    const { container } = render(<SiteHeader currentPath="/" cartCount={2} />);

    // Strict policy: zero admin links in customer navigation
    const links = Array.from(container.querySelectorAll("a"));
    expect(links.some((link) => link.getAttribute("href")?.includes("/admin"))).toBe(false);

    // Open mobile navigation sheet
    const trigger = screen.getByRole("button", { name: "Open navigation menu" });
    fireEvent.click(trigger);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeVisible();
    expect(within(dialog).getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();

    // Press Escape to close
    fireEvent.keyDown(dialog, { key: "Escape", code: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
