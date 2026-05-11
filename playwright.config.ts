import { defineConfig, devices } from "@playwright/test";

/** CI only installs Chromium (`e2e` job). WebKit is required for Mobile Safari + iPad projects. */
const localProjects = [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "Mobile Chrome", use: { ...devices["Pixel 5"] } },
  { name: "Mobile Safari", use: { ...devices["iPhone 12"] } },
  { name: "Tablet", use: { ...devices["iPad Mini"] } },
];

const ciProjects = [
  { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  { name: "Mobile Chrome", use: { ...devices["Pixel 5"] } },
];

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  timeout: 60_000,
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000",
    trace: "on-first-retry",
  },
  projects: process.env.CI ? ciProjects : localProjects,
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
