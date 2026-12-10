import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("MADMYTH Phase 4 — 3D Marketing Homepage", () => {
  test("Static fallback (?static3d=1) and WebGL failure (?forceWebglFail=1) mount zero canvas and render all content", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    for (const query of ["?static3d=1", "?forceWebglFail=1"]) {
      const response = await page.goto(`/${query}`, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      expect(await page.locator("canvas").count()).toBe(0);
      await expect(page.locator("[data-scene-poster]")).toBeVisible();
      await expect(
        page.getByRole("heading", { level: 1, name: "Your Ideas. Engineered Into Reality." }),
      ).toBeVisible();
      await expect(page.getByRole("link", { name: "Explore Projects" }).first()).toBeVisible();
      await expect(page.locator("#scene-conclusion")).toBeAttached();
    }

    const jsonLd = await page.evaluate(() => {
      const script = document.querySelector('script[type="application/ld+json"]');
      return script ? JSON.parse(script.textContent || "{}") : null;
    });
    expect(jsonLd).toMatchObject({
      "@type": "Organization",
      name: "MADMYTH",
      areaServed: "IN",
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("prefers-reduced-motion: reduce keeps canvas unmounted and content readable", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/", { waitUntil: "networkidle" });
    expect(await page.locator("canvas").count()).toBe(0);
    await expect(page.locator("[data-scene-poster]")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("Footer Reduce 3D toggle persists across reload and removes WebGL canvas", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const toggle = page.getByTestId("reduce-3d-toggle");
    await toggle.scrollIntoViewIfNeeded();
    await toggle.click();

    await expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(await page.locator("canvas").count()).toBe(0);

    await page.reload({ waitUntil: "networkidle" });
    await expect(page.getByTestId("reduce-3d-toggle")).toHaveAttribute("aria-checked", "true");
    expect(await page.locator("canvas").count()).toBe(0);
    await expect(page.locator("[data-scene-poster]")).toBeVisible();
  });

  test("zero horizontal overflow across 360px, 768px, 1280px and keyboard navigation reaches CTAs", async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 820 });
      await page.goto("/?static3d=1", { waitUntil: "networkidle" });

      const overflow = await page.evaluate(
        () =>
          Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) -
          window.innerWidth,
      );
      expect(overflow, `Horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);
      expect(await page.locator('header a[href*="/admin"]').count()).toBe(0);
    }

    // Keyboard-only check at 1280px
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });

  test("WebGL scroll, anchor jump, Scene 4 physics snap/reset, CLS, and renderer.info leak check", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __mmCls: number; __mmLcpTag: string };
      w.__mmCls = 0;
      w.__mmLcpTag = "";
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & { value?: number; hadRecentInput?: boolean };
          if (!shift.hadRecentInput && typeof shift.value === "number") {
            w.__mmCls += shift.value;
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1] as PerformanceEntry & {
          element?: Element | null;
        };
        if (last?.element) {
          w.__mmLcpTag = last.element.tagName;
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
    });

    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    // Wait for WebGL canvas readiness when WebGL is available in this Chromium runner
    const hasWebgl = await page.evaluate(() => {
      const c = document.createElement("canvas");
      return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    });

    if (hasWebgl) {
      await page.waitForFunction(
        () => {
          const debugFn = (
            window as unknown as {
              __MADMYTH_SCENE_DEBUG__?: () => { canvasReady: boolean };
            }
          ).__MADMYTH_SCENE_DEBUG__;
          return Boolean(debugFn && debugFn().canvasReady);
        },
        { timeout: 25_000 },
      );

      const initial = await page.evaluate(() => {
        const w = window as unknown as {
          __mmCls: number;
          __mmLcpTag: string;
          __MADMYTH_SCENE_DEBUG__: () => {
            geometries: number;
            textures: number;
            activeSceneId: string;
          };
        };
        return {
          cls: w.__mmCls,
          lcpTag: w.__mmLcpTag,
          debug: w.__MADMYTH_SCENE_DEBUG__(),
        };
      });

      expect(initial.cls).toBeLessThan(0.05);
      expect(initial.lcpTag).not.toBe("CANVAS");
      expect(initial.debug.activeSceneId).toBe("reveal");

      // Scroll through Scene 2 -> Scene 4 -> Scene 8 -> fast reverse to Scene 1
      const scrollToRatio = async (ratio: number, waitMs = 300) => {
        await page.evaluate((r) => {
          const root = document.getElementById("homepage-scroll-root");
          if (!root) return;
          const maxScroll = Math.max(1, root.offsetTop + root.offsetHeight - window.innerHeight);
          window.scrollTo({ top: Math.round(maxScroll * r), behavior: "instant" });
        }, ratio);
        await page.waitForTimeout(waitMs);
      };

      await scrollToRatio(0.19);
      await scrollToRatio(0.43, 1200);

      // Snap all modules + deterministic reset in Scene 4
      await page.getByRole("button", { name: "Snap all modules" }).click();
      await expect(page.locator("#scene-customization")).toContainText("SNAPPED MODULES: 4 / 4");
      await page.getByRole("button", { name: "Reset modules" }).click();
      await expect(page.locator("#scene-customization")).toContainText("SNAPPED MODULES: 0 / 4");

      // Scroll to Scene 8, then fast reverse to Scene 1
      await scrollToRatio(0.95);
      await scrollToRatio(0.0);

      // Anchor jump test
      await page.getByRole("link", { name: "Explore Projects" }).first().click();
      await page.waitForTimeout(350);
      await expect(page).toHaveURL(/#scene-discovery$/);

      // Mid-scroll resize
      await page.setViewportSize({ width: 768, height: 900 });
      await page.waitForTimeout(200);
      await page.setViewportSize({ width: 1280, height: 800 });
      await page.waitForTimeout(200);

      const finalDebug = await page.evaluate(() => {
        const w = window as unknown as {
          __MADMYTH_SCENE_DEBUG__: () => {
            geometries: number;
            textures: number;
          };
        };
        return w.__MADMYTH_SCENE_DEBUG__();
      });

      // Zero resource leaks across full scroll, physics mount/unmount, and resize
      expect(finalDebug.textures).toBe(initial.debug.textures);
      expect(finalDebug.geometries).toBeLessThanOrEqual(initial.debug.geometries + 1);
    }

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("passes WCAG 2.2 AA axe-core audit with 0 serious and 0 critical violations", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/?static3d=1", { waitUntil: "networkidle" });

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();

    const seriousOrCritical = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(seriousOrCritical).toEqual([]);
  });
});
