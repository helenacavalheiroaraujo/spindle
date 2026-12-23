// T03, one-off: does OnPlan show "The record" for a Spindle event? Creates a real event and always cancels it.
import { expect, test, type Page } from "@playwright/test";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { waitUntilHydrated } from "../e2e/hydration";

const STATE = path.join(__dirname, ".auth", "t02-state.json");
const OUT = path.join(__dirname, "output");
const TITLE = "T03 check";
const DATE = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date(Date.now() + 14 * 86_400_000));
let attempted = false;

test.use({ storageState: existsSync(STATE) ? STATE : undefined });

const mine = (page: Page) =>
  page.getByRole("list", { name: "Your events" }).getByRole("listitem", { name: TITLE, exact: true })
    .filter({ has: page.getByRole("button", { name: "Cancel event" }) });
async function openMyEvents(page: Page) {
  await page.goto("/account/events");
  await expect(page.getByRole("list", { name: "Your events" }).or(page.getByText("No events yet"))).toBeVisible();
}

test("T03: The record on OnPlan", async ({ page }) => {
  test.setTimeout(15 * 60_000);
  mkdirSync(OUT, { recursive: true });
  await page.goto("/login?next=/my-listings");
  await page.waitForURL((u) => u.pathname === "/my-listings", { timeout: 5 * 60_000 });
  const listing = page.getByRole("list", { name: "On sale" }).getByRole("button").first();
  await waitUntilHydrated(listing);
  console.log(`Listing: ${await listing.getAttribute("aria-label")}`);
  await listing.click();
  const href = await page.getByRole("region", { name: "Listing details" }).getByRole("link", { name: "Create a listening event" }).getAttribute("href");

  await page.goto(href!);
  const form = page.getByRole("form", { name: "New event" });
  await waitUntilHydrated(form.getByLabel("Title"));
  await form.getByLabel("Title").fill(TITLE);
  await form.getByLabel("Date").fill(DATE);
  await form.getByLabel("Start time").fill("19:00");
  await form.getByLabel("Place").fill("T03 test place, Porto");
  attempted = true;
  await form.getByRole("button", { name: "Publish event" }).click();
  await page.waitForURL(/event=published/);

  const card = page.getByRole("list", { name: "Upcoming events" }).getByRole("listitem").filter({ hasText: TITLE });
  const url = (await card.getByRole("link", { name: "See more and join on OnPlan" }).getAttribute("href"))!;
  await page.goto(url);
  const join = page.getByText("Log in to join");
  if (await join.isVisible()) {
    await join.click();
    console.log("\n>>> Log in to OnPlan in the browser (5 minutes).\n");
    await page.waitForURL((u) => !/^\/(login|register|signup)/.test(u.pathname), { timeout: 5 * 60_000 });
    await page.goto(url);
    await expect(join).toHaveCount(0);
  }
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: path.join(OUT, "t03-onplan-record.png"), fullPage: true });
  const text = await page.locator("body").innerText();
  writeFileSync(path.join(OUT, "t03-onplan-record.txt"), text);
  console.log(text);
});

test.afterEach(async ({ page }) => {
  if (!attempted) return;
  test.setTimeout(3 * 60_000);
  await openMyEvents(page);
  while ((await mine(page).count()) > 0) {
    const button = mine(page).first().getByRole("button", { name: "Cancel event" });
    await waitUntilHydrated(button);
    await button.click();
    await page.getByRole("alertdialog").getByRole("button", { name: "Cancel event" }).click();
    await expect(mine(page)).toHaveCount(0);
  }
  await openMyEvents(page);
  await expect(mine(page)).toHaveCount(0);
  console.log("CANCELLED: no active T03 event left.");
});
