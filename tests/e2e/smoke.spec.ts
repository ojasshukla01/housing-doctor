import { expect, test } from "@playwright/test";

const routes = [
  "/en",
  "/mr",
  "/hi",
  "/en/platform",
  "/en/services",
  "/en/dashboard",
  "/en/faqs",
  "/en/expert-help",
  "/en/topics/deemed-conveyance",
  "/en/services/deemed-conveyance-package",
];

for (const route of routes) {
  test(`${route} loads without horizontal overflow`, async ({ page }) => {
    await page.goto(route);

    await expect(page.locator("body")).toBeVisible();
    await expect(page.locator("main")).toBeVisible();

    const overflow = await page.evaluate(() => {
      const documentWidth = document.documentElement.scrollWidth;
      const viewportWidth = document.documentElement.clientWidth;
      return documentWidth - viewportWidth;
    });

    expect(overflow).toBeLessThanOrEqual(2);
  });
}

test("mobile menu exposes primary navigation", async ({ page }) => {
  await page.goto("/en");
  await page.waitForLoadState("domcontentloaded");

  const width = page.viewportSize()?.width ?? 1280;

  if (width >= 640) {
    await expect(page.getByRole("link", { name: "Platform", exact: true })).toBeVisible();
    return;
  }

  const details = page.getByTestId("mobile-menu-details");
  const toggle = page.getByTestId("mobile-menu-toggle");
  await expect(toggle).toBeVisible();
  await toggle.click();
  await expect(details).toHaveAttribute("open", "");

  const mobileNav = page.locator("#mobile-navigation");
  await expect(mobileNav).toBeVisible();
  await expect(
    mobileNav.getByRole("link", { name: "Platform", exact: true }),
  ).toBeVisible();
  await expect(
    mobileNav.getByRole("link", { name: "Services", exact: true }),
  ).toBeVisible();
  await expect(
    mobileNav.getByRole("link", { name: "Dashboard", exact: true }),
  ).toBeVisible();
});
