// Story 48 · Hear a pressing, wherever you look at it — critical flow, run on phone and desktop (playwright.config.ts).
// Events link to a version: the same events on the version page and on each listing of that version.
// Uses the illustrative events in supabase/seed.sql; the "sold listing" test adds its own rows and removes them afterwards.
import { expect, test, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { screenshot } from "./screenshot";

function env(name: string) {
  if (process.env[name]) return process.env[name]!;
  const line = readFileSync(".env.local", "utf8").split("\n").findLast((l) => l.startsWith(`${name}=`));
  return line?.slice(name.length + 1).trim() ?? "";
}
const admin = () =>
  createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SECRET_KEY"), { auth: { persistSession: false } });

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
  await expect(area(page).getByText("Illustrative data", { exact: true })).toBeVisible();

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

test.describe("an event whose listing is sold", () => {
  let listingId = "";
  let eventId = "";
  const TITLE = `OK Computer: a session from a sold copy (test ${Date.now()})`;

  test.beforeAll(async () => {
    const listing = await admin()
      .from("listings")
      .insert({
        seller_id: "30000000-0000-0000-0000-000000000001",
        claimed_version_id: OK_2012,
        actual_version_id: OK_2012,
        condition_code: "VG+",
        price: 26,
        status: "sold",
        cover_photo_url: "/photos/cover.svg",
        record_photo_url: "/photos/record.svg",
        matrix_photo_url: "/photos/matrix.svg",
      })
      .select("id")
      .single();
    if (listing.error) throw listing.error;
    listingId = listing.data.id;
    const event = await admin()
      .from("listing_events")
      .insert({
        listing_id: listingId,
        version_id: OK_2012,
        kind: "listening_session",
        title: TITLE,
        starts_at: new Date(Date.now() + 30 * 24 * 3600 * 1000).toISOString(), // after the seed's OK Computer event
        place: "Lisboa · Rua do Norte 40",
      })
      .select("id")
      .single();
    if (event.error) throw event.error;
    eventId = event.data.id;
  });

  test.afterAll(async () => {
    await admin().from("listing_events").delete().eq("id", eventId);
    await admin().from("listings").delete().eq("id", listingId);
  });

  test("still shows on the version page and on the other listings", async ({ page }) => {
    for (const url of [`/versions/${OK_2012}`, `/listings/${OK_YELLOW_24}`, `/listings/${OK_VG_27}`]) {
      await page.goto(url);
      await expect(cards(page)).toHaveCount(2);
      expect(await titles(page)).toEqual(["OK Computer, 2012 Reissue: hear this copy", TITLE]); // soonest first
    }
  });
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
