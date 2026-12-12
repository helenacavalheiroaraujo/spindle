// Story 25 · Recommendation page polish — run on phone and desktop (playwright.config.ts).
// Uses the illustrative data in supabase/seed.sql.
import { expect, test, type Page } from "@playwright/test";

const ZIGGY_ID = "10000000-0000-0000-0000-000000000001";
const url = `/albums/${ZIGGY_ID}/recommendation?priorities=price,sound`;
// Desktop and phone each render some blocks; only the copy that is on screen counts.
const shown = (page: Page, text: string | RegExp) => page.getByText(text).and(page.locator(":visible"));

test("desktop: the track list sits under the cover; beside the events the reasons stack as cards", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop layout only (story 25, option A4).");
  await page.goto(url);
  const cover = page.locator('img[width="400"]');
  const tracks = page.locator("details:visible").filter({ hasText: /^Track list/ });
  const reasons = page.getByRole("list", { name: "Why this one" }).getByRole("listitem");
  const getThisOne = shown(page, "Get this one");

  await expect(tracks).toHaveCount(1);
  await expect(reasons.first()).toBeVisible();
  const [c, t, first, last, head] = await Promise.all([
    cover.boundingBox(),
    tracks.boundingBox(),
    reasons.first().boundingBox(),
    reasons.last().boundingBox(),
    getThisOne.boundingBox(),
  ]);

  // The track list is in the left column, below the cover.
  expect(t!.y).toBeGreaterThan(c!.y + c!.height - 1);
  expect(t!.x + t!.width).toBeLessThanOrEqual(first!.x);

  // The 2012 Remaster has events, which sit beside the recommendation (owner's choice, 12 Dec 2026):
  // the column is too narrow for three cards side by side, so the reason cards stack, one under the other.
  await expect(page.getByRole("region", { name: "Hear it before you buy" })).toBeVisible();
  const all = await reasons.all();
  expect(all.length).toBeGreaterThanOrEqual(2);
  const boxes = await Promise.all(all.map((l) => l.boundingBox()));
  for (const b of boxes) expect(Math.abs(b!.x - boxes[0]!.x)).toBeLessThan(2);
  for (let i = 1; i < boxes.length; i++) expect(boxes[i]!.y).toBeGreaterThan(boxes[i - 1]!.y);
  expect(last!.y).toBeGreaterThan(first!.y);

  // "Get this one" starts level with the top of the cover.
  expect(Math.abs(head!.y - c!.y)).toBeLessThan(4);
});

test("the typical price is shown as a sentence labelled illustrative, with no price slider", async ({ page, isMobile }) => {
  await page.goto(url);
  await expect(page.getByRole("slider")).toHaveCount(0);
  await expect(page.locator('input[type="range"]')).toHaveCount(0);
  await expect(shown(page, "Illustrative data").first()).toBeVisible();
  if (!isMobile) {
    await expect(shown(page, /^Typical price for this pressing:/)).toBeVisible();
  }
});

test("reissue and first pressing are plain text; the ratings line has no second label", async ({ page }) => {
  await page.goto(url);
  await expect(page.getByRole("button", { name: /reissue/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /first pressing/i })).toHaveCount(0);
  await expect(page.getByText(/Based on \d+ collector ratings$/)).toBeVisible();
});

// Version page: a version with no tracks shows no empty "Track list (0)" (bug, found on the version page).
test("the version page shows no track list when the version has no tracks", async ({ page }) => {
  await page.goto("/versions/20000000-0000-0000-0000-000000000007?priorities=price");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("2016");
  await expect(page.getByText(/^Track list/)).toHaveCount(0);
});

// Story 25 · there is visible space between "Buy" and "Add to cart" on a green listing (was manual test M19).
// On a phone and on desktop the two sit one above the other. "Add to cart" is a 48 px tall tap target, so its box touches
// the Buy button: the space you see is between the Buy button and the cart icon inside it, at least 8 px.
test("a green listing: visible space between Buy and Add to cart", async ({ page }) => {
  await page.goto("/versions/20000000-0000-0000-0000-000000000003/listings"); // 2012 Remaster: green listings
  const row = page.getByRole("listitem").filter({ has: page.getByRole("button", { name: /^Add to cart/ }) }).first();
  const buy = row.locator("a, button").filter({ hasText: /^Buy$/ }).first();
  const add = row.getByRole("button", { name: /^Add to cart/ });
  await expect(buy).toBeVisible();
  await expect(add).toBeVisible();
  const b = (await buy.boundingBox())!;
  const icon = (await add.locator("svg").first().boundingBox())!;
  expect(icon.y - (b.y + b.height)).toBeGreaterThanOrEqual(8);
});
