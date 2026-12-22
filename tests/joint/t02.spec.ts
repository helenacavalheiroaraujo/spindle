// T02: an event created in Spindle shows the same title, date, time and place on OnPlan and on Spindle's
// version, listing and Events pages. It writes to the real apps and always cancels what it created.
import { expect, test, type Locator, type Page } from "@playwright/test";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { waitUntilHydrated } from "../e2e/hydration";

const STATE = path.join(__dirname, ".auth", "t02-state.json"); // git-ignored
const OUT = path.join(__dirname, "output"); // git-ignored
const LOGIN_WAIT = 5 * 60_000;

const TITLE = "T02 test";
const PLACE = "T02 test place, Porto";
const TIME = "19:00";
const WHEN = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
const lisbon = (locale: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale, { timeZone: "Europe/Lisbon", ...options }).format(WHEN);
const ISO_DATE = lisbon("en-CA", {}); // "2027-01-05", as <input type="date"> takes it
const DAY = lisbon("en-GB", { day: "numeric" });
const MONTH = lisbon("en-GB", { month: "short" });
const SPINDLE_DATE = `${DAY} ${MONTH}`;

type Row = { page: string; title: string; date: string; time: string; place: string; result: "PASS" | "FAIL" };
const MISSING = "(not found)";

let attempted = false; // true from the click on "Publish event": from then on there may be an event to cancel
let listingUrl = "";
let versionUrl = "";
let onplanUrl = "";
const rows: Row[] = [];

test.use({ storageState: existsSync(STATE) ? STATE : undefined });

const shot = (page: Page, name: string) => page.screenshot({ path: path.join(OUT, `${name}.png`), fullPage: true });
const saveSession = (page: Page) => page.context().storageState({ path: STATE });

function row(name: string, v: Omit<Row, "page" | "result">): Row {
  const ok = v.title === TITLE && v.date !== MISSING && v.time === TIME && v.place === PLACE;
  return { page: name, ...v, result: ok ? "PASS" : "FAIL" };
}
const nothing = { title: MISSING, date: MISSING, time: MISSING, place: MISSING };

async function logInByHand(page: Page) {
  await page.goto("/login?next=/my-listings"); // already signed in: goes straight there
  console.log("\n>>> If the log-in window is open, log in to the SELLER account in the browser (5 minutes).\n");
  await page.waitForURL((url) => url.pathname === "/my-listings", { timeout: LOGIN_WAIT });
  await expect(page.getByRole("tablist", { name: "My listings" })).toBeVisible({ timeout: LOGIN_WAIT });
  await saveSession(page);
}

// Version and listing pages: the same card (components/ListingEvents.tsx).
const card = (page: Page) =>
  page.getByRole("list", { name: "Upcoming events" }).getByRole("listitem").filter({ has: page.getByRole("heading", { name: TITLE, exact: true }) });

async function readCard(page: Page, url: string, name: string): Promise<Row> {
  let values = nothing;
  try {
    await page.goto(url);
    const item = card(page).first();
    await item.waitFor();
    const [date = MISSING, time = MISSING] = (await item.locator("time").innerText()).split(" · ");
    values = {
      title: await item.getByRole("heading").innerText(),
      date: date.endsWith(SPINDLE_DATE) ? date : `${date} (expected ${SPINDLE_DATE})`,
      time,
      place: await item.locator("p > span").first().innerText(),
    };
    if (!date.endsWith(SPINDLE_DATE)) return { page: name, ...values, result: "FAIL" };
  } catch (e) {
    console.log(`${name}: ${(e as Error).message.split("\n")[0]}`);
  } finally {
    await shot(page, name.replaceAll(" ", "-").toLowerCase());
  }
  return row(name, values);
}

async function readEventsPage(page: Page): Promise<Row> {
  const name = "Spindle Events";
  let values = nothing;
  try {
    await page.goto("/events");
    const item: Locator = card(page).first();
    await item.waitFor();
    const [day, month] = await item.locator("time span").allInnerTexts();
    const line = await item.locator("p").filter({ hasText: PLACE }).innerText(); // "Tue · 19:00 · place"
    const [, time = MISSING, ...place] = line.split(" · ");
    const date = `${day} ${month}`;
    values = { title: await item.getByRole("heading").innerText(), date, time, place: place.join(" · ") };
    if (date !== SPINDLE_DATE) return { page: name, ...values, result: "FAIL" };
  } catch (e) {
    console.log(`${name}: ${(e as Error).message.split("\n")[0]}`);
  } finally {
    await shot(page, "spindle-events");
  }
  return row(name, values);
}

// OnPlan's page is not ours, so its layout is unknown: the four values are searched for in the page's text.
async function readOnplan(page: Page): Promise<Row> {
  const name = "OnPlan event";
  let values = nothing;
  try {
    await page.goto(onplanUrl);
    if (new URL(page.url()).pathname.startsWith("/login")) {
      console.log("\n>>> OnPlan asks for a log-in. Log in to OnPlan in the browser (5 minutes).\n");
      await page.waitForURL((url) => !url.pathname.startsWith("/login"), { timeout: LOGIN_WAIT });
      await page.goto(onplanUrl);
      await saveSession(page);
    }
    const text = await page.locator("body").innerText();
    writeFileSync(path.join(OUT, "onplan-event.txt"), text);
    const long = lisbon("en-GB", { month: "long" });
    const year = lisbon("en-GB", { year: "numeric" });
    const [, mm, dd] = ISO_DATE.split("-");
    const date = text.match(
      new RegExp(`\\b0?${DAY}(st|nd|rd|th)?( of)? (${long}|${MONTH})\\b|\\b(${long}|${MONTH}) 0?${DAY}\\b|${ISO_DATE}|${dd}/${mm}/${year}`, "i"),
    );
    values = {
      title: text.includes(TITLE) ? TITLE : MISSING,
      date: date?.[0] ?? MISSING,
      time: /\b19[:h]00\b|\b7(:00)?\s?pm\b/i.test(text) ? TIME : MISSING,
      place: text.includes(PLACE) ? PLACE : MISSING,
    };
  } catch (e) {
    console.log(`${name}: ${(e as Error).message.split("\n")[0]}`);
  } finally {
    await shot(page, "onplan-event");
  }
  return row(name, values);
}

const myEvent = (page: Page) => page.getByRole("list", { name: "Your events" }).getByRole("listitem", { name: TITLE, exact: true });
const cancellable = (page: Page) => myEvent(page).filter({ has: page.getByRole("button", { name: "Cancel event" }) });

async function openMyEvents(page: Page) {
  await page.goto("/account/events");
  // Wait for the list or the empty state: while the tab loads there is neither, and "no events" would be wrong.
  await expect(page.getByRole("list", { name: "Your events" }).or(page.getByText("No events yet"))).toBeVisible();
}

test("T02: the event reads the same on OnPlan and on Spindle", async ({ page }) => {
  test.setTimeout(20 * 60_000);
  mkdirSync(OUT, { recursive: true });
  mkdirSync(path.dirname(STATE), { recursive: true });
  await logInByHand(page);

  // A leftover from an earlier run would be read, and cancelled, instead of this one.
  await openMyEvents(page);
  await expect(cancellable(page), `There is already an active "${TITLE}": cancel it first.`).toHaveCount(0);

  // 1. A listing on sale: OK Computer 2012 Reissue if this seller has one, else the first.
  await page.goto("/my-listings");
  const onSale = page.getByRole("list", { name: "On sale" }).getByRole("button");
  await onSale.first().waitFor();
  const preferred = onSale.and(page.getByRole("button", { name: /^OK Computer, 2012 Reissue,/ }));
  const chosen = (await preferred.count()) > 0 ? preferred.first() : onSale.first();
  console.log(`Listing: ${await chosen.getAttribute("aria-label")}`);
  await waitUntilHydrated(chosen);
  await chosen.click();
  const href = await page.getByRole("region", { name: "Listing details" }).getByRole("link", { name: "Create a listening event" }).getAttribute("href");
  listingUrl = href!.replace("/events/new", "");

  // 2. Create the event from the listing.
  await page.goto(listingUrl);
  await page.getByRole("link", { name: "Create a listening event" }).click();
  const form = page.getByRole("form", { name: "New event" });
  await expect(form, "No event form: connect OnPlan in Account details first.").toBeVisible();
  await waitUntilHydrated(form.getByLabel("Title"));
  await form.getByLabel("Title").fill(TITLE);
  await form.getByLabel("Date").fill(ISO_DATE);
  await form.getByLabel("Start time").fill(TIME);
  await form.getByLabel("Place").fill(PLACE);
  attempted = true;
  await form.getByRole("button", { name: "Publish event" }).click();
  await page.waitForURL(/event=published/);
  console.log(`Published: ${TITLE}, ${ISO_DATE} ${TIME}`);

  // The OnPlan address is the link on Spindle's card; the values on it are only read in step 4.
  const link = card(page).first().getByRole("link", { name: "See more and join on OnPlan" });
  onplanUrl = (await link.getAttribute("href"))!;
  await page.goto("/events");
  const record = card(page).first().getByRole("link", { name: "See the record" });
  versionUrl = (await record.getAttribute("href"))!;

  // 3. OnPlan.
  rows.push(await readOnplan(page));
  // 4 and 5. Spindle, after the 60-second cache.
  console.log("Waiting 65 seconds (Spindle keeps OnPlan's events for 60).");
  await page.waitForTimeout(65_000);
  rows.push(await readCard(page, versionUrl, "Spindle version"));
  rows.push(await readCard(page, listingUrl, "Spindle listing"));
  rows.push(await readEventsPage(page));

  expect(rows.filter((r) => r.result === "FAIL")).toEqual([]);
});

// 6 and 7. Runs even when the test fails or times out.
test.afterEach(async ({ page }) => {
  test.setTimeout(5 * 60_000);
  let cleanup = "nothing was created";
  try {
    if (attempted) {
      cleanup = `FAIL: cancel "${TITLE}" by hand in Your account → Events`;
      await openMyEvents(page);
      let cancelled = 0;
      while ((await cancellable(page).count()) > 0) {
        const item = cancellable(page).first();
        const button = item.getByRole("button", { name: "Cancel event" });
        await waitUntilHydrated(button);
        await button.click();
        await page.getByRole("alertdialog").getByRole("button", { name: "Cancel event" }).click();
        await expect(cancellable(page)).toHaveCount(0);
        cancelled++;
      }
      await openMyEvents(page); // read again from the server
      await expect(cancellable(page)).toHaveCount(0);
      await shot(page, "after-cancel-my-events");

      const still: string[] = [];
      for (const url of [versionUrl, listingUrl, "/events"].filter(Boolean)) {
        await page.goto(url);
        await page.waitForLoadState("networkidle");
        await expect(page.getByText("Loading events…")).toHaveCount(0);
        await expect(page.getByText("We couldn't load the events.")).toHaveCount(0);
        if ((await card(page).count()) > 0) still.push(url);
      }
      if (onplanUrl) {
        const answer = await page.goto(onplanUrl);
        await shot(page, "after-cancel-onplan");
        const text = await page.locator("body").innerText();
        const gone = answer?.status() === 404 || (!new URL(page.url()).pathname.startsWith("/login") && (!text.includes(TITLE) || /cancel/i.test(text)));
        if (!gone) still.push(onplanUrl);
      }
      if (cancelled === 0) cleanup = "no active event found (check OnPlan by hand if publishing failed half way)";
      else cleanup = still.length === 0 ? "PASS: cancelled and gone" : `FAIL: still visible on ${still.join(", ")}`;
    }
  } finally {
    console.log("\nT02 results");
    console.table(rows);
    console.log(`Cancel: ${cleanup}\nScreenshots: ${OUT}\n`);
    writeFileSync(path.join(OUT, "result.json"), JSON.stringify({ date: ISO_DATE, rows, cleanup }, null, 2));
  }
  if (attempted) expect(cleanup).toMatch(/^PASS/);
});
