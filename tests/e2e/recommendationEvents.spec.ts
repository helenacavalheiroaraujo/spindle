// Story 53 · Hear the recommended pressing — critical flow, run on phone and desktop (playwright.config.ts).
// The recommendation page shows the events of the recommended version: beside the recommendation on desktop
// (tops level, owner's choice 12 Dec 2026), after the buttons on phone. No upcoming events → no area.
// Uses the illustrative events in supabase/seed.sql.
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const ZIGGY_ID = "10000000-0000-0000-0000-000000000001";
const V2012 = "20000000-0000-0000-0000-000000000003"; // 2012 Remaster: 2 upcoming events; recommended for price,sound
const recommendation = (priorities: string) => `/albums/${ZIGGY_ID}/recommendation?priorities=${priorities}`;

const area = (page: Page) => page.getByRole("region", { name: "Hear it before you buy" });
const cards = (page: Page) => area(page).getByRole("list", { name: "Upcoming events" }).getByRole("listitem");
const titles = (page: Page) => cards(page).getByRole("heading", { level: 3 }).allInnerTexts();

test("the same events, in the same order, as on the version page of the recommended version", async ({ page, isMobile }) => {
  await page.goto(`/versions/${V2012}`);
  await expect(cards(page)).toHaveCount(2);
  const onVersion = await titles(page);

  await page.goto(recommendation("price,sound"));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("2012 Remaster");
  await expect(cards(page)).toHaveCount(2);
  expect(await titles(page)).toEqual(onVersion);
  await expect(area(page).getByText("Illustrative data", { exact: true })).toBeVisible();

  // Place: beside the recommendation, tops level, above the listings (desktop); after the buttons, before "Based on · Change" (phone).
  const box = (await area(page).boundingBox())!;
  if (isMobile) {
    const buttons = (await page.getByRole("link", { name: "Compare pressings" }).boundingBox())!;
    const change = (await page.getByRole("link", { name: "Change" }).boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(buttons.y + buttons.height);
    expect(box.y + box.height).toBeLessThanOrEqual(change.y);
  } else {
    const listings = (await page.getByRole("complementary", { name: "Verified listings for this version" }).boundingBox())!;
    const getThisOne = (await page.getByText("Get this one", { exact: true }).boundingBox())!;
    const reasons = (await page.getByRole("list", { name: "Why this one" }).boundingBox())!;
    expect(Math.abs(box.y - getThisOne.y)).toBeLessThan(4); // tops level
    expect(box.x).toBeGreaterThanOrEqual(reasons.x + reasons.width); // to the right of the recommendation
    expect(Math.abs(box.x + box.width - (listings.x + listings.width))).toBeLessThan(2); // right edges level
    expect(box.y + box.height).toBeLessThanOrEqual(listings.y); // the listings start below
  }
  // Compact form on desktop (owner's choice, 12 Dec 2026): the "Joining opens…" line once under the list; phone: once per card.
  await expect(area(page).getByText("Joining opens once Spindle and OnPlan are connected.").filter({ visible: true })).toHaveCount(
    isMobile ? 2 : 1,
  );
  await expect(cards(page).getByRole("button", { name: "See more and join on OnPlan" })).toHaveCount(2);
  for (const b of await cards(page).getByRole("button", { name: "See more and join on OnPlan" }).all()) await expect(b).toBeDisabled();
  await area(page).scrollIntoViewIfNeeded();
  await screenshot(page, 53, "recommendation-events");
});

test("changing priorities changes the events with the recommended version; no events → no area", async ({ page }) => {
  await page.goto(recommendation("price,sound"));
  await expect(cards(page)).toHaveCount(2);

  await page.goto(recommendation("price")); // recommends the 1990 Reissue, which has no events
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("1990 Reissue");
  await expect(area(page)).toHaveCount(0);
  await expect(page.getByText("Nothing coming up yet")).toHaveCount(0); // no empty state on this page
  await screenshot(page, 53, "recommendation-no-events");
});

test("if the events fail, only this area shows the error; the recommendation and listings keep working", async ({ page, isMobile }) => {
  // The events and (on desktop) the listings beside are both server actions sent with the version id.
  // Find the events action's id first: at phone width the listings are not loaded, so the only call is the events one.
  const size = page.viewportSize()!;
  await page.setViewportSize({ width: 375, height: 812 });
  const eventsCall = page.waitForRequest((r) => r.method() === "POST" && !!r.headers()["next-action"] && !!r.postData()?.includes(V2012));
  await page.goto(`/versions/${V2012}`);
  const eventsAction = (await eventsCall).headers()["next-action"];
  await page.setViewportSize(size);

  let fail = true;
  await page.route("**/*", (route) => {
    if (fail && route.request().headers()["next-action"] === eventsAction) return route.abort();
    return route.continue();
  });
  await page.goto(recommendation("price,sound"));
  const alert = area(page).getByRole("alert").filter({ hasText: "We couldn't load the events" });
  await expect(alert).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("2012 Remaster");
  if (isMobile) await expect(page.getByRole("link", { name: "See verified listings" })).toBeVisible();
  else
    await expect(
      page.getByRole("complementary", { name: "Verified listings for this version" }).getByRole("alert"),
    ).toHaveCount(0); // the listings beside still load
  await area(page).scrollIntoViewIfNeeded();
  await screenshot(page, 53, "recommendation-error");

  fail = false;
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(cards(page)).toHaveCount(2);
  await expect(alert).toHaveCount(0);
});
