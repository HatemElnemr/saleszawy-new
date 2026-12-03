import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/about",
  "/blog",
  "/docs",
  "/docs/ai-features",
  "/docs/ai-features/agent",
  "/docs/ai-features/analysis",
  "/docs/ai-features/recommendations",
  "/docs/analytics",
  "/docs/api",
  "/docs/crm",
  "/docs/crm/database",
  "/docs/crm/deals",
  "/docs/crm/segments",
  "/docs/faq",
  "/docs/integrations",
  "/docs/integrations/email",
  "/docs/integrations/whatsapp",
  "/docs/introduction",
  "/docs/messaging",
  "/docs/messaging/auto-reply",
  "/docs/messaging/channels",
  "/docs/messaging/templates",
  "/docs/notifications",
  "/docs/pricing",
  "/docs/quickstart",
  "/docs/quickstart/first-chat",
  "/docs/quickstart/register",
  "/docs/quickstart/setup",
  "/docs/security",
  "/docs/settings",
  "/features",
  "/pricing",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
];

test("public pages respond without server errors", async ({ page }) => {
  test.setTimeout(180_000);
  for (const route of publicRoutes) {
    const response = await page.goto(route, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });
    expect(response?.status(), `${route} should return a successful response`).toBeLessThan(500);
    await expect(page.locator("body")).toBeVisible();
  }
});

test("home page has a clear visual hierarchy and fits desktop and mobile widths", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(page.locator("main h1").first()).toBeVisible();
  await expect(page.locator("header nav")).toBeVisible();
  const desktop = await page.evaluate(() => ({
    pageWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
    background: getComputedStyle(document.body).backgroundColor,
  }));
  expect(desktop.pageWidth).toBeLessThanOrEqual(desktop.viewportWidth);
  expect(desktop.background).not.toBe("rgba(0, 0, 0, 0)");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  await expect(page.locator("main h1").first()).toBeVisible();
  const mobile = await page.evaluate(() => ({
    pageWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
  }));
  expect(mobile.pageWidth).toBeLessThanOrEqual(mobile.viewportWidth);
});

test("mobile navigation opens and follows a link", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menuButton = page.locator("header nav button").first();
  await expect(menuButton).toBeVisible();
  await menuButton.click();
  const menu = page.getByRole("dialog");
  await expect(menu).toBeVisible();
  await menu.locator('a[href="/pricing"]').click();
  await expect(page).toHaveURL(/\/pricing$/);
  await expect(menu).toBeHidden();
});

test("registration validates mismatched passwords and supports password visibility", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/register");
  await page.locator("#register-username").fill("Test User");
  await page.locator("#register-email").fill("test@example.com");
  await page.locator("#register-password").fill("first-password");
  await page.locator("#register-confirm-password").fill("different-password");
  await page.locator('form button[type="submit"]').click();
  await expect(page.locator("#register-confirm-password")).toHaveAttribute("aria-invalid", "true");
  const dimensions = await page.evaluate(() => ({
    pageWidth: document.documentElement.scrollWidth,
    viewportWidth: window.innerWidth,
  }));
  expect(dimensions.pageWidth).toBeLessThanOrEqual(dimensions.viewportWidth);

  const passwordField = page.locator("#register-password");
  await passwordField.locator("..").getByRole("button").click();
  await expect(passwordField).toHaveAttribute("type", "text");
  await passwordField.locator("..").getByRole("button").click();
  await expect(passwordField).toHaveAttribute("type", "password");
});

test("unknown routes show a working not-found recovery path", async ({ page }) => {
  await page.goto("/this-route-should-not-exist");
  await expect(page.locator("main")).toBeVisible();
  await expect(page.locator('main a[href="/"]')).toBeVisible();
  await expect(page.locator('main a[href="/features"]')).toBeVisible();
});
