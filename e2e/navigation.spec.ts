import { expect, test } from "@playwright/test";
import { services } from "../src/content/platform";
import { sectionGuide } from "../src/content/site";
import { topics } from "../src/content/topics";
import { locales } from "../src/lib/i18n";

const heroPaths = [
  { path: "/platform", expectPattern: /\/platform$/ },
  { path: "/services", expectPattern: /\/services$/ },
  { path: "/dashboard", expectPattern: /\/dashboard\/login$/ },
  { path: "/topics", expectPattern: /\/topics$/ },
  { path: "/faqs", expectPattern: /\/faqs$/ },
  { path: "/expert-help", expectPattern: /\/expert-help$/ },
];

for (const locale of locales) {
  test.describe(`${locale} internal routes`, () => {
    test("home → topic via Read guide card link", async ({ page }) => {
      await page.goto(`/${locale}`);
      const sample = topics[0];
      await page.locator(`a[href="/${locale}/topics/${sample.slug}"]`).first().click();
      await expect(page).toHaveURL(new RegExp(`/topics/${sample.slug}$`));
      await expect(page.locator(`[data-topic-slug="${sample.slug}"]`)).toBeVisible();
    });

    test("topics index lists every topic slug", async ({ page }) => {
      await page.goto(`/${locale}/topics`);
      for (const topic of topics) {
        const link = page.locator(`a[href="/${locale}/topics/${topic.slug}"]`);
        await expect(link.first()).toBeVisible();
      }
    });

    for (const topic of topics) {
      test(`topic page ${topic.slug}`, async ({ page }) => {
        await page.goto(`/${locale}/topics/${topic.slug}`);
        await expect(page).toHaveURL(new RegExp(`/topics/${topic.slug}$`));
        await expect(page.locator(`[data-topic-slug="${topic.slug}"]`)).toBeVisible();
      });
    }

    for (const service of services) {
      test(`service page ${service.slug}`, async ({ page }) => {
        await page.goto(`/${locale}/services/${service.slug}`);
        await expect(page).toHaveURL(new RegExp(`/services/${service.slug}$`));
        await expect(page.locator(`[data-service-slug="${service.slug}"]`)).toBeVisible();
      });
    }

    for (const { path, expectPattern } of heroPaths) {
      test(`nav hero path ${path}`, async ({ page }) => {
        await page.goto(`/${locale}${path}`);
        await expect(page).toHaveURL(expectPattern);
      });
    }

    for (const item of sectionGuide.items) {
      test(`section guide ${item.id}`, async ({ page }) => {
        await page.goto(`/${locale}${item.href}`);
        const pattern =
          item.href === "/dashboard"
            ? /\/dashboard\/login$/
            : new RegExp(`${item.href}$`);
        await expect(page).toHaveURL(pattern);
      });
    }

    test("FAQ deep link from search hash", async ({ page }) => {
      await page.goto(`/${locale}/faqs#faq-0`);
      await expect(page.locator("#faq-0")).toBeVisible();
    });
  });
}
