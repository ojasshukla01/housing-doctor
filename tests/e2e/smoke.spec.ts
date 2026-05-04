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

  const width = page.viewportSize()?.width ?? 1280;

  if (width >= 640) {
    await expect(page.getByRole("link", { name: "Platform", exact: true })).toBeVisible();
    return;
  }

  await page.waitForTimeout(500);
  await page.getByText("Menu", { exact: true }).click();
  await expect(page.getByRole("link", { name: "Platform", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Services", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Dashboard", exact: true })).toBeVisible();
});
