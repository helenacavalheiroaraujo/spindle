// Story 49 · A pressing's page, even before I say what matters — critical flow, run on phone and desktop
// (playwright.config.ts). Design: docs/design/version-page-no-priorities.html (option B).
// With priorities the page is unchanged: tests/e2e/compare.spec.ts still covers it (story 4).
// Uses the illustrative data in supabase/seed.sql (Ziggy Stardust, 1990 Reissue).
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const ZIGGY_ID = "10000000-0000-0000-0000-000000000001";
const V1990 = "20000000-0000-0000-0000-000000000002";
const summary = (page: Page) => page.getByRole("heading", { level: 1 }).locator("xpath=ancestor::section[1]");

test("no priorities: the version page opens as it is, with no fit and a link to tell what matters", async ({ page, isMobile }) => {
  // The same page with priorities, to compare against.
  await page.goto(`/versions/${V1990}?priorities=price,sound`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("1990 Reissue"); // wait for the page: allInnerTexts does not wait
  await expect(page.getByRole("list", { name: "Fit with your priorities" })).toBeVisible();
  const withPriorities = await summary(page).locator("p").allInnerTexts();
  const tracksWith = await page.getByText(/^Track list \(\d+\)$/).count();

  await page.goto(`/versions/${V1990}`);
  await expect(page).toHaveURL(`/versions/${V1990}`); // no redirect to the priorities screen
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("1990 Reissue");
  // Same details, listing count and "From €…" price as with priorities.
  await expect(summary(page).locator("p")).toHaveText(withPriorities);
  await expect(page.getByText(/^Track list \(\d+\)$/)).toHaveCount(tracksWith);

  await expect(page.getByRole("list", { name: "Fit with your priorities" })).toHaveCount(0);
  await expect(page.getByText(/^(Matches|Not a match):/)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "How it fits your priorities" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Back to compare" })).toHaveCount(0); // Q-b

  if (isMobile) {
    const listings = page.getByRole("link", { name: "See verified listings" });
    await expect(listings).toBeVisible();
    await expect(listings).toHaveAttribute("href", `/versions/${V1990}/listings`);
  } else {
    await expect(page.getByRole("complementary", { name: "Verified listings for this version" })).toBeVisible();
    await expect(page.getByRole("status").filter({ hasText: "Checking listings…" })).toHaveCount(0); // the listings have loaded
  }
  await screenshot(page, 49, "version-no-priorities");

  await page.getByRole("link", { name: "Tell us what matters" }).click();
  await expect(page).toHaveURL(`/albums/${ZIGGY_ID}/priorities`);
});

test("an unknown version is not found", async ({ page }) => {
  await page.goto(`/versions/00000000-0000-0000-0000-00000000dead`);
  await expect(page.getByText("This page could not be found.")).toBeVisible();
});
