// Story 45 · Vinyl events in one place — critical flow, run on phone and desktop (playwright.config.ts).
// Design: docs/design/events-page-agenda.html (DECISIONS 2026-12-12, a date-led list). Story 56: the events come from the fake OnPlan:
// Ziggy Stardust 2012 Remaster has 2 (a listening session, then a demonstration);
// OK Computer 2012 Reissue has 1 upcoming listening session, the soonest of all.
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const V_ZIGGY_2012 = "20000000-0000-0000-0000-000000000003";
const cells = (page: Page) => page.getByRole("list", { name: "Upcoming events" }).getByRole("listitem");
const filters = (page: Page) => page.getByRole("navigation", { name: "Event types" }).getByRole("link");

// Forget the events other specs created on the fake OnPlan.
test.beforeEach(async ({ request }) => {
  await request.delete("http://localhost:4012/created");
});

test("the Events page: one date-led list, soonest first; the first row is Next; each row complete", async ({ page }) => {
  await page.goto("/events");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hear it before you buy");
  await expect(page.getByRole("searchbox")).toHaveCount(0); // no search bar on this page (DECISIONS 2026-12-12)

  // Every upcoming event in one list, Next included and first; past and cancelled never show.
  await expect(cells(page)).toHaveCount(3);
  await expect(cells(page).getByRole("heading")).toHaveText([
    "OK Computer, 2012 Reissue: hear this copy",
    "Ziggy Stardust, 2012 Remaster: hear this copy",
    "Ziggy Stardust: matrix and label up close",
  ]);
  const next = cells(page).nth(0);
  await expect(next.locator("time")).toHaveText(/^\d{1,2}[A-Z][a-z]{2}Next$/); // day, month, then "Next"
  await expect(next).toContainText(/(Mon|Tue|Wed|Thu|Fri|Sat|Sun) · 19:00 · Lisboa · Rua do Norte 40/);
  await expect(next).toContainText("6 going");
  await expect(cells(page).getByText("Next", { exact: true })).toHaveCount(1); // only the soonest row
  const bg = (i: number) => cells(page).nth(i).evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(await bg(0)).not.toBe(await bg(1)); // the Next row is sand, the others are not

  const y = async (l: ReturnType<Page["locator"]>) => (await l.boundingBox())!.y;
  expect(await y(page.getByRole("navigation", { name: "Event types" }))).toBeLessThan(await y(next));
  const x = async (i: number) => (await cells(page).nth(i).boundingBox())!.x;
  expect(await x(1)).toBe(await x(2)); // one column, also on desktop

  const second = cells(page).nth(1);
  await expect(second.locator("img")).toHaveAttribute("src", /coverartarchive|\//);
  await expect(second).toContainText("Listening session");
  await expect(second.locator("time")).toHaveText(/^\d{1,2}[A-Z][a-z]{2}$/);
  await expect(second).toContainText(/(Mon|Tue|Wed|Thu|Fri|Sat|Sun) · 16:00 · Porto · Rua das Flores 12/);
  await expect(second).toContainText("8 going");
  const join = second.getByRole("link", { name: "See more and join on OnPlan" });
  await expect(join).toHaveAttribute("href", "https://onplan.example/events/990000001");
  await expect(join).toHaveAttribute("target", "_blank");
  await expect(page.getByText("Illustrative data")).toHaveCount(0);

  await expect(filters(page)).toHaveText(["All", "Listening sessions", "Demonstrations"]);
  await expect(filters(page).filter({ hasText: "All" })).toHaveAttribute("aria-current", "page");
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0)); // the covers have loaded
  await screenshot(page, 45, "events");

  await second.getByRole("link", { name: "See the record" }).click();
  await expect(page).toHaveURL(`/versions/${V_ZIGGY_2012}`);
});

test("the Next row's 'See the record' opens that version page", async ({ page }) => {
  await page.goto("/events");
  await cells(page).nth(0).getByRole("link", { name: "See the record" }).click();
  await expect(page).toHaveURL("/versions/20000000-0000-0000-0000-000000000063");
});

test("a filter shows only that type, and Next follows it", async ({ page }) => {
  await page.goto("/events");
  await filters(page).filter({ hasText: "Demonstrations" }).click();
  await expect(page).toHaveURL("/events?type=demonstration");
  await expect(filters(page).filter({ hasText: "Demonstrations" })).toHaveAttribute("aria-current", "page");
  await expect(cells(page).getByRole("heading")).toHaveText(["Ziggy Stardust: matrix and label up close"]);
  await expect(cells(page).nth(0)).toContainText("Next"); // Next is the soonest demonstration
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  await screenshot(page, 45, "filter");

  await filters(page).filter({ hasText: "Listening sessions" }).click();
  await expect(cells(page).getByRole("heading")).toHaveText(["OK Computer, 2012 Reissue: hear this copy", "Ziggy Stardust, 2012 Remaster: hear this copy"]);
  await expect(cells(page).nth(0)).toContainText("Next");
});

test("'Events' in the menu opens the page", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: /menu/i }).first().click();
  await page.getByRole("link", { name: "Events", exact: true }).first().click();
  await expect(page).toHaveURL("/events");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hear it before you buy");
});

test("if the events fail, the shared error screen shows; Try again recovers", async ({ page }) => {
  let fail = true;
  await page.route("**/*", (route) => {
    const r = route.request();
    if (fail && r.method() === "POST" && r.headers()["next-action"]) return route.abort();
    return route.continue();
  });
  await page.goto("/events");
  const alert = page.getByRole("alert").filter({ hasText: "We couldn't load the events" });
  await expect(alert).toBeVisible();
  await screenshot(page, 45, "error");

  fail = false;
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(cells(page)).toHaveCount(3);
  await expect(alert).toHaveCount(0);
});
