// Story 48 · Hear a pressing, wherever you look at it — critical flow, run on phone and desktop (playwright.config.ts).
// Events link to a version: the same events on the version page and on each listing of that version.
// Story 56 · the events come from the fake OnPlan, so they no longer depend on any listing.
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const V1990 = "20000000-0000-0000-0000-000000000002"; // no events
const V2012 = "20000000-0000-0000-0000-000000000003"; // Ziggy 2012 Remaster: 2 upcoming, 1 past, 1 cancelled
const GREEN_32 = "40000000-0000-0000-0000-000000000005"; // 2012 Remaster; no event was created from it
const YELLOW_36 = "40000000-0000-0000-0000-000000000006"; // 2012 Remaster; the events were created from it
const GREEN_24_1990 = "40000000-0000-0000-0000-000000000001";
const OK_2012 = "20000000-0000-0000-0000-000000000063"; // OK Computer 2012 Reissue
const OK_YELLOW_24 = "40000000-0000-0000-0000-000000000062";
const OK_VG_27 = "40000000-0000-0000-0000-000000000067";

const area = (page: Page) => page.getByRole("region", { name: "Hear it before you buy" });
const cards = (page: Page) => area(page).getByRole("list", { name: "Upcoming events" }).getByRole("listitem");
const titles = (page: Page) => cards(page).getByRole("heading", { level: 3 }).allInnerTexts();

test("the same events, in the same order, on the version page and on each listing of that version", async ({ page, isMobile }) => {
  await page.goto(`/versions/${V2012}`);
  await expect(cards(page)).toHaveCount(2); // the past and the cancelled events never show
  const onVersion = await titles(page);
  expect(onVersion).toEqual(["Ziggy Stardust, 2012 Remaster: hear this copy", "Ziggy Stardust: matrix and label up close"]);
  await expect(area(page).getByText("Illustrative data")).toHaveCount(0);

  // Option B: just before the listings.
  const box = (await area(page).boundingBox())!;
  if (isMobile) {
    const tracks = (await page.getByText(/^Track list \(\d+\)$/).boundingBox())!;
    const listings = (await page.getByRole("link", { name: "See verified listings" }).boundingBox())!;
    expect(box.y).toBeGreaterThan(tracks.y);
    expect(box.y + box.height).toBeLessThanOrEqual(listings.y);
  } else {
    const heading = (await page.getByRole("heading", { level: 1 }).boundingBox())!;
    const listings = (await page.getByRole("complementary", { name: "Verified listings for this version" }).boundingBox())!;
    expect(box.x).toBeGreaterThan(heading.x + heading.width); // the right column
    expect(box.y + box.height).toBeLessThanOrEqual(listings.y); // above the listings
  }
  await screenshot(page, 48, "version-events");

  // The same place with priorities (story 49: with and without).
  await page.goto(`/versions/${V2012}?priorities=price,sound`);
  await expect(cards(page)).toHaveCount(2); // wait for the area: allInnerTexts does not wait
  expect(await titles(page)).toEqual(onVersion);

  // Every listing of the version, not only the one the events were created from.
  for (const listing of [YELLOW_36, GREEN_32]) {
    await page.goto(`/listings/${listing}`);
    await expect(cards(page)).toHaveCount(2);
    expect(await titles(page)).toEqual(onVersion);
  }
});

test("the OK Computer event shows on its version page and on its listings", async ({ page, request }) => {
  await request.delete("http://localhost:4012/created");
  for (const url of [`/versions/${OK_2012}`, `/listings/${OK_YELLOW_24}`, `/listings/${OK_VG_27}`]) {
    await page.goto(url);
    await expect(cards(page)).toHaveCount(1);
    expect(await titles(page)).toEqual(["OK Computer, 2012 Reissue: hear this copy"]);
  }
});

test("a version with no events shows 'Nothing coming up yet' on both pages", async ({ page }) => {
  for (const url of [`/versions/${V1990}`, `/listings/${GREEN_24_1990}`]) {
    await page.goto(url);
    await expect(area(page).getByRole("heading", { name: "Nothing coming up yet" })).toBeVisible();
    await expect(area(page).getByRole("list", { name: "Upcoming events" })).toHaveCount(0);
  }
  await screenshot(page, 48, "listing-empty");
});

test("if the events fail on the version page, only this area shows the error; Try again recovers", async ({ page, isMobile }) => {
  // Cut only the server action requests (POSTs with a "next-action" header): the events, and on desktop the listings beside.
  let fail = true;
  await page.route("**/*", (route) => {
    const r = route.request();
    if (fail && r.method() === "POST" && r.headers()["next-action"] && r.postData()?.includes(V2012)) return route.abort();
    return route.continue();
  });
  await page.goto(`/versions/${V2012}`);
  const alert = area(page).getByRole("alert").filter({ hasText: "We couldn't load the events" });
  await expect(alert).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("2012 Remaster");
  if (isMobile) await expect(page.getByRole("link", { name: "See verified listings" })).toBeVisible();
  await screenshot(page, 48, "version-error");

  fail = false;
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(cards(page)).toHaveCount(2);
  await expect(alert).toHaveCount(0);
});
