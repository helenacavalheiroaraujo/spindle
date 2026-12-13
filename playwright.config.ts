import { defineConfig, devices } from "@playwright/test";

// Every critical flow runs on a phone (375 px) and on desktop (1280 px) — CLAUDE.md.
export default defineConfig({
  testDir: "tests/e2e",
  // Puts the seed's listings back to their seed status before every run (DECISIONS 2026-12-11).
  globalSetup: "./tests/e2e/globalSetup.ts",
  use: { baseURL: "http://localhost:3000" },
  // One worker: the specs share one Supabase database, so running them in parallel makes them fail at random.
  workers: 1,
  projects: [
    { name: "phone", use: { ...devices["iPhone 13"], viewport: { width: 375, height: 812 } } },
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
  ],
  webServer: [
    // Fixed MusicBrainz answers for the album test (no network needed). The dev server below is pointed at it.
    { command: "node tests/e2e/musicbrainzStub.mjs", url: "http://localhost:4010/ws/2/release-group/", reuseExistingServer: true },
    // Fixed iTunes answers and silent previews for the album preview test (story 34).
    { command: "node tests/e2e/itunesStub.mjs", url: "http://localhost:4011/search", reuseExistingServer: true },
    // A fake OnPlan (story 55). Stop any dev server first: a reused one would call the real OnPlan.
    { command: "node tests/e2e/onplanStub.mjs", url: "http://localhost:4012/health", reuseExistingServer: true },
    {
      command: "npm run dev",
      url: "http://localhost:3000",
      reuseExistingServer: true,
      env: {
        MUSICBRAINZ_URL: "http://localhost:4010/ws/2",
        ITUNES_URL: "http://localhost:4011",
        ONPLAN_URL: "http://localhost:4012",
        ONPLAN_OUTBOUND_API_KEY: "test-key", // never the real key
      },
    },
  ],
});
