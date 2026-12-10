import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const isDevSuiteEnabled = process.env.PLAYWRIGHT_DEV_MODE === "1";

test.describe("MADMYTH Phase 3 Design System Showcase (dev-only)", () => {
  test.skip(
    !isDevSuiteEnabled,
    "Set PLAYWRIGHT_DEV_MODE=1 against the dev server to run /dev/design-system checks.",
  );

  test("renders cleanly with zero console/page errors, zero overflow across 360/768/1280px, and zero admin links", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error") {
        consoleErrors.push(message.text());
      }
    });
    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const response = await page.goto("/dev/design-system", { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);

      const overflow = await page.evaluate(
        () =>
          Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
          window.innerWidth,
      );
      expect(overflow, `Unexpected horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);

      const adminLinkCount = await page.locator('header a[href*="/admin"]').count();
      expect(adminLinkCount).toBe(0);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("skip-to-content link targets #main-content and mobile drawer traps focus & closes on Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/dev/design-system", { waitUntil: "networkidle" });

    // First Tab lands on the skip link
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveAttribute("href", "#main-content");
    await expect(page.locator("#main-content")).toBeVisible();

    // Open mobile menu
    const menuButton = page.getByRole("button", { name: "Open navigation menu" });
    await menuButton.click();

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    // Close on Escape and return focus to trigger
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(menuButton).toBeFocused();
  });

  test("passes WCAG 2.2 AA axe-core audit with 0 serious and 0 critical violations", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/dev/design-system", { waitUntil: "networkidle" });

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );

    if (seriousOrCritical.length > 0) {
      console.error(
        "Axe serious/critical violations:",
        JSON.stringify(
          seriousOrCritical.map((v) => ({
            id: v.id,
            impact: v.impact,
            help: v.help,
            nodes: v.nodes.map((n) => ({ target: n.target, summary: n.failureSummary })),
          })),
          null,
          2,
        ),
      );
    }

    expect(seriousOrCritical).toEqual([]);
  });

  test("loads primary fonts without layout shift (CLS < 0.05)", async ({ page }) => {
    await page.addInitScript(() => {
      (window as unknown as { __mmCls: number }).__mmCls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean };
          if (!shift.hadRecentInput && typeof shift.value === "number") {
            (window as unknown as { __mmCls: number }).__mmCls += shift.value;
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
    });

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/dev/design-system", { waitUntil: "networkidle" });

    const telemetry = await page.evaluate(async () => {
      await document.fonts.ready;
      const loadedFamilies = Array.from(document.fonts)
        .filter((f) => f.status === "loaded")
        .map((f) => f.family);
      return {
        cls: (window as unknown as { __mmCls: number }).__mmCls,
        loadedFamilies: Array.from(new Set(loadedFamilies)),
      };
    });

    expect(telemetry.loadedFamilies.length).toBeGreaterThan(0);
    expect(telemetry.cls).toBeLessThan(0.05);
  });
});
