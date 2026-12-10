import { expect, test } from "@playwright/test";

test.describe("MADMYTH Phase 2 foundation smoke suite", () => {
  test("homepage loads with security headers and zero console or page errors", async ({ page }) => {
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

    const response = await page.goto("/", { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);

    const headers = response?.headers() ?? {};
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["content-security-policy-report-only"]).toContain("nonce-");
    expect(headers["x-powered-by"]).toBeUndefined();

    await expect(page.getByRole("heading", { name: "MADMYTH" })).toBeVisible();
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("GET /api/health returns 200 with ok status and ISO timestamp", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.status()).toBe(200);
    expect(response.headers()["cache-control"]).toContain("no-store");

    const body = (await response.json()) as {
      status: string;
      time: string;
      dependencies: { supabase: string };
    };
    expect(body.status).toBe("ok");
    expect(Number.isNaN(Date.parse(body.time))).toBe(false);
    expect(["connected", "unreachable", "unconfigured"]).toContain(body.dependencies.supabase);
  });

  test("unauthenticated GET /admin is blocked with 403 and no admin HTML", async ({ request }) => {
    const response = await request.get("/admin");
    expect(response.status()).toBe(403);
    expect(response.headers()["cache-control"]).toContain("no-store");

    const text = await response.text();
    expect(text).toBe("Forbidden");
    expect(text).not.toContain("<html");
  });

  test("GET /dev/ui and /dev/design-system return 404 in production builds", async ({
    request,
  }) => {
    const uiResponse = await request.get("/dev/ui");
    expect(uiResponse.status()).toBe(404);

    const dsResponse = await request.get("/dev/design-system");
    expect(dsResponse.status()).toBe(404);
  });

  test("placeholder homepage has zero horizontal overflow at 360px, 768px, and 1280px", async ({
    page,
  }) => {
    for (const width of [360, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/", { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `Unexpected horizontal overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
  });
});
