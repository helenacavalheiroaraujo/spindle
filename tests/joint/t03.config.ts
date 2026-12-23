// Joint test case T02 (OnPlan x Spindle), against the DEPLOYED apps. One-off, run by hand:
//   npx playwright test -c tests/joint/t02.config.ts
// Separate from playwright.config.ts on purpose: no global setup, no seed data, no fake services, no local server.
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: ".",
  testMatch: "t03.spec.ts",
  outputDir: "./output/playwright",
  workers: 1,
  retries: 0, // a retry would create a second real event
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: "https://spindle-three.vercel.app",
    viewport: { width: 1280, height: 800 },
    headless: false, // the owner logs in by hand
    actionTimeout: 30_000,
    navigationTimeout: 30_000,
    trace: "off", // a trace or video would record the password being typed
    video: "off",
  },
});
