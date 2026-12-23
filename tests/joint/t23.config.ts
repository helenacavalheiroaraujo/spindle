// Joint test case T23 (OnPlan down or slower than 2 s), against Spindle run LOCALLY. One-off, run by hand:
//   npx playwright test -c tests/joint/t23.config.ts
// Separate from playwright.config.ts on purpose: no global setup, so nothing in the database is reset or written.
// The fake OnPlan (port 4013) is started and stopped by the spec itself.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "t23.spec.ts",
  outputDir: "./output/playwright",
  workers: 1,
  retries: 0,
  timeout: 90_000,
  expect: { timeout: 20_000 },
  reporter: [["list"], ["./t23-reporter.ts"]],
  use: { baseURL: "http://localhost:3023" },
  projects: [
    { name: "phone", use: { ...devices["iPhone 13"], viewport: { width: 375, height: 812 } } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    // A production build: the dev server runs each effect twice, so every call to OnPlan is doubled and queued.
    command: "npm run build && npm run start -- -p 3023",
    cwd: "../..",
    url: "http://localhost:3023",
    reuseExistingServer: false, // a reused server could be calling the real OnPlan
    timeout: 300_000,
    env: {
      ONPLAN_URL: "http://localhost:4013",
      ONPLAN_OUTBOUND_API_KEY: "test-key", // never the real key
    },
  },
});
