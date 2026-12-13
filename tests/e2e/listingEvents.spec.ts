// Story 41 · "Hear it before you buy" on the listing page — critical flow, run on phone and desktop.
// Story 56 · the events come from the fake OnPlan (tests/e2e/onplanStub.mjs).
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const YELLOW_36 = "40000000-0000-0000-0000-000000000006"; // 2 upcoming, 1 past and 1 cancelled event in the seed
const GREEN_24_1990 = "40000000-0000-0000-0000-000000000001"; // 1990 Reissue: its version has no events (story 48: events belong to the version)
const area = (page: Page) => page.getByRole("region", { name: "Hear it before you buy" });
const cards = (page: Page) => area(page).getByRole("list", { name: "Upcoming events" }).getByRole("listitem");

test("upcoming events only, soonest first, each card complete, join opens OnPlan in a new tab", async ({ page }) => {
  await page.goto(`/listings/${YELLOW_36}`);
  await expect(cards(page)).toHaveCount(2); // the past and the cancelled events never show
  await expect(cards(page).nth(0)).toContainText("Ziggy Stardust, 2012 Remaster: hear this copy");
  await expect(cards(page).nth(1)).toContainText("Ziggy Stardust: matrix and label up close");

  const first = cards(page).nth(0);
  await expect(first).toContainText("Listening session");
  await expect(first.locator("time")).toHaveText(/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{1,2} [A-Z][a-z]{2} · 16:00$/);
  await expect(first).toContainText("Porto · Rua das Flores 12");
  await expect(first).toContainText("8 going");
  await expect(cards(page).nth(1)).toContainText("Demonstration");

  const join = first.getByRole("link", { name: "See more and join on OnPlan" });
  await expect(join).toHaveAttribute("href", "https://onplan.example/events/990000001");
  await expect(join).toHaveAttribute("target", "_blank");
  await expect(area(page).getByText("Illustrative data")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /^Buy with protection/ })).toBeVisible();
  await screenshot(page, 41, "events");
});

test("a listing with no upcoming events shows 'Nothing coming up yet'", async ({ page }) => {
  await page.goto(`/listings/${GREEN_24_1990}`);
  await expect(area(page).getByRole("heading", { name: "Nothing coming up yet" })).toBeVisible();
  await expect(area(page)).toContainText("Sellers announce listening sessions and demonstrations on OnPlan. They'll show up here.");
  await expect(area(page).getByRole("list", { name: "Upcoming events" })).toHaveCount(0);
  await screenshot(page, 41, "empty");
});

test("if the events fail, only this area shows the error; Buy still works; Try again recovers", async ({ page }) => {
  // Cut only the events request (Next.js server actions are POSTs with a "next-action" header).
  let fail = true;
  await page.route("**/*", (route) => {
    const r = route.request();
    if (fail && r.method() === "POST" && r.headers()["next-action"]) return route.abort();
    return route.continue();
  });
  await page.goto(`/listings/${GREEN_24_1990}`);
  const alert = area(page).getByRole("alert").filter({ hasText: "We couldn't load the events" });
  await expect(alert).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Is it really this one?");
  await expect(page.getByRole("link", { name: /^Buy with protection/ })).toHaveAttribute("href", /\/checkout\//);
  await screenshot(page, 41, "error");

  fail = false;
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(area(page).getByRole("heading", { name: "Nothing coming up yet" })).toBeVisible();
  await expect(alert).toHaveCount(0);
});

test("signed out, the area shows the same as for everyone", async ({ page }) => {
  await page.goto(`/listings/${YELLOW_36}`);
  await expect(page.getByRole("link", { name: "Log in" })).toBeVisible();
  await expect(cards(page)).toHaveCount(2);
});
