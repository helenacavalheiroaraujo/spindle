// Story 45 · Vinyl events in one place — critical flow, run on phone and desktop (playwright.config.ts).
// Design: docs/design/events-page-approved.html. Uses the illustrative events in supabase/seed.sql:
// Ziggy Stardust 2012 Remaster has 2 upcoming (a listening session, then a demonstration), 1 past and 1 cancelled;
// OK Computer 2012 Reissue has 1 upcoming listening session, the soonest of all.
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const V_ZIGGY_2012 = "20000000-0000-0000-0000-000000000003";
const cells = (page: Page) => page.getByRole("list", { name: "Upcoming events" }).getByRole("listitem");
const filters = (page: Page) => page.getByRole("navigation", { name: "Event types" }).getByRole("link");
const NOTE = "Joining opens once Spindle and OnPlan are connected.";

test("the Events page: Next, then every other upcoming event soonest first, each cell complete", async ({ page }) => {
  await page.goto("/events");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hear it before you buy");
  await expect(page.getByRole("searchbox")).toHaveCount(0); // no search bar on this page (DECISIONS 2026-12-12)

  // Option B: the filters, then the "Next" card, then the list.
  const next = page.getByRole("region", { name: "Next event" });
  await expect(next).toContainText("Next · Listening session");
  await expect(next.getByRole("heading")).toHaveText("OK Computer, 2012 Reissue: hear this copy");
  await expect(next.locator("time")).toHaveText(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2} [A-Z][a-z]{2} · 19:00$/);
  await expect(next).toContainText("Lisboa · Rua do Norte 40");
  await expect(next).toContainText("6 going");
  await expect(next.getByRole("button", { name: "See more and join on OnPlan" })).toBeDisabled();
  const y = async (l: ReturnType<Page["locator"]>) => (await l.boundingBox())!.y;
  expect(await y(page.getByRole("navigation", { name: "Event types" }))).toBeLessThan(await y(next));
  expect(await y(next)).toBeLessThan(await y(page.getByRole("list", { name: "Upcoming events" })));

  await expect(cells(page)).toHaveCount(2); // Next is not repeated; past and cancelled never show
  await expect(cells(page).getByRole("heading")).toHaveText(["Ziggy Stardust, 2012 Remaster: hear this copy", "Ziggy Stardust: matrix and label up close"]);

  const first = cells(page).nth(0);
  await expect(first.locator("img")).toHaveAttribute("src", /coverartarchive|\//);
  await expect(first).toContainText("Listening session");
  await expect(first.locator("time")).toHaveText(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2} [A-Z][a-z]{2} · 16:00$/);
  await expect(first).toContainText("Porto · Rua das Flores 12");
  await expect(first).toContainText("8 going");
  const join = first.getByRole("button", { name: "See more and join on OnPlan" });
  await expect(join).toBeDisabled();
  await expect(join).toHaveAccessibleDescription(NOTE);
  await expect(page.getByText(NOTE, { exact: true })).toHaveCount(1); // once, under the list
  await expect(page.getByText("Illustrative data", { exact: true })).toBeVisible();

  await expect(filters(page)).toHaveText(["All", "Listening sessions", "Demonstrations"]);
  await expect(filters(page).filter({ hasText: "All" })).toHaveAttribute("aria-current", "page");
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0)); // the covers have loaded
  await screenshot(page, 45, "events");

  await first.getByRole("link", { name: "See the record" }).click();
  await expect(page).toHaveURL(`/versions/${V_ZIGGY_2012}`);
});

test("the Next card's 'See the record' opens that version page", async ({ page }) => {
  await page.goto("/events");
  await page.getByRole("region", { name: "Next event" }).getByRole("link", { name: "See the record" }).click();
  await expect(page).toHaveURL("/versions/20000000-0000-0000-0000-000000000063");
});

test("a filter shows only that type, on the whole page", async ({ page }) => {
  await page.goto("/events");
  await filters(page).filter({ hasText: "Demonstrations" }).click();
  await expect(page).toHaveURL("/events?type=demonstration");
  await expect(filters(page).filter({ hasText: "Demonstrations" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("region", { name: "Next event" }).getByRole("heading")).toHaveText("Ziggy Stardust: matrix and label up close"); // Next is the soonest demonstration
  await expect(cells(page)).toHaveCount(0);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
  await screenshot(page, 45, "filter");

  await filters(page).filter({ hasText: "Listening sessions" }).click();
  await expect(page.getByRole("region", { name: "Next event" }).getByRole("heading")).toHaveText("OK Computer, 2012 Reissue: hear this copy");
  await expect(cells(page).getByRole("heading")).toHaveText(["Ziggy Stardust, 2012 Remaster: hear this copy"]);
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
  await expect(cells(page)).toHaveCount(2);
  await expect(alert).toHaveCount(0);
});
