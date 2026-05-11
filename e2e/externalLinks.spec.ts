import { expect, test } from "@playwright/test";
import { legalSources } from "../src/content/legalSources";

const runLive =
  process.env.LIVE_EXTERNAL_URLS === "1" ||
  process.env.CHECK_EXTERNAL_LINKS === "1";

const unique = [
  ...new Set(
    legalSources
      .map((s) => s.url)
      .filter((u): u is string => Boolean(u) && u !== "#"),
  ),
];

const describeLive = runLive ? test.describe : test.describe.skip;

describeLive("legal source URLs (set LIVE_EXTERNAL_URLS=1 to run)", () => {
  for (const raw of unique) {
    const base = raw.split("#")[0];
    test(`reachable: ${base}`, async ({ request }) => {
      let res = await request.head(base, { timeout: 25_000, maxRedirects: 10 });
      if (res.status() === 405 || res.status() === 501) {
        res = await request.get(base, { timeout: 25_000, maxRedirects: 10 });
      }
      expect(
        res.ok(),
        `Expected 2xx for ${base}, got ${res.status()}`,
      ).toBeTruthy();
    });
  }
});
