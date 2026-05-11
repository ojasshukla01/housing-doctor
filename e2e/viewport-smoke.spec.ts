import { test, expect } from "@playwright/test";
import { locales } from "../src/lib/i18n";

for (const locale of locales) {
  test.describe(`Viewport Smoke Tests - ${locale}`, () => {
    test("Homepage renders without horizontal scrolling", async ({ page }) => {
      await page.goto(`/${locale}`);
      
      // Wait for network idle to ensure everything is loaded
      await page.waitForLoadState('networkidle');
      
      // Check if page has horizontal overflow
      const hasHorizontalScrollbar = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      
      expect(hasHorizontalScrollbar).toBe(false);
    });

    test("Dashboard login renders without horizontal scrolling", async ({ page }) => {
      await page.goto(`/${locale}/dashboard/login`);
      
      await page.waitForLoadState('networkidle');
      
      const hasHorizontalScrollbar = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      
      expect(hasHorizontalScrollbar).toBe(false);
    });
    
    test("Platform page renders without horizontal scrolling", async ({ page }) => {
      await page.goto(`/${locale}/platform`);
      
      await page.waitForLoadState('networkidle');
      
      const hasHorizontalScrollbar = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      
      expect(hasHorizontalScrollbar).toBe(false);
    });
  });
}
