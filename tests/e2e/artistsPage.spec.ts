// Story 54 · The artists on a page of their own (replaces the panel of story 51). Runs on phone (375 px) and desktop
// (1280 px), see playwright.config.ts. Uses the 11 artists of supabase/migrations/0018_artists.sql and the albums of supabase/seed.sql.
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const grid = (page: Page) => page.getByRole("list", { name: "Artist list" });
const names = (page: Page) => grid(page).getByRole("listitem").locator("span.font-semibold");
const ALL = ["Amália Rodrigues", "Arctic Monkeys", "AWOLNATION", "Björk", "David Bowie", "Kaleo", "Ludovico Einaudi", "Miles Davis", "Nas", "Pink Floyd", "Radiohead"];

// "Artists" the way each size reaches it: the menu row on desktop, the ☰ drawer on phone.
async function artistsLink(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    return page.getByRole("dialog", { name: "Menu" }).getByRole("link", { name: "Artists" });
  }
  return page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Artists" });
}

test("'Artists' in the menu opens /artists, selected there; no panel opens", async ({ page, isMobile }) => {
  await page.goto("/");
  await (await artistsLink(page, isMobile)).click();
  await expect(page).toHaveURL("/artists");
  await expect(page.getByRole("region", { name: "Artists" })).toHaveCount(0); // the panel of story 51 is gone
  await expect(page.getByRole("heading", { level: 1, name: "Artists" })).toBeVisible();
  await expect(await artistsLink(page, isMobile)).toHaveAttribute("aria-current", "page");
});

test("the page: heading, count, the pills in order and the 11 artists alphabetically, each with photo and line", async ({ page }) => {
  await page.goto("/artists");
  await expect(page.getByText("11 artists · Illustrative data")).toBeVisible();
  await expect(page.getByRole("searchbox")).toHaveCount(0); // no search bar on this page (DECISIONS 2026-12-12)
  await expect(page.getByRole("group", { name: "Genre" }).getByRole("button")).toHaveText(["All", "Rock", "Classical", "Electronic", "Jazz", "Fado", "Hip-hop"]);
  await expect(page.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
  await expect(names(page)).toHaveText(ALL);
  await expect(grid(page).getByRole("link", { name: /Amália Rodrigues\s*Fado · 1 record/ })).toBeVisible(); // "1 record" for one
  await expect(grid(page).getByRole("link", { name: /Ludovico Einaudi\s*Classical · 8 records/ })).toBeVisible();
  await expect(grid(page).locator("img.rounded-full")).toHaveCount(11);
  await expect(grid(page).getByRole("link", { name: /^Radiohead/ })).toBeVisible(); // a grid, no sideways row: every artist on the page
  await screenshot(page, 54, "artists");
});

test("phone: 3 artists per row", async ({ page }, info) => {
  test.skip(info.project.name === "desktop", "phone only");
  await page.goto("/artists");
  const tops = await names(page).evaluateAll((els) => els.slice(0, 4).map((e) => Math.round(e.closest("li")!.getBoundingClientRect().top)));
  expect(new Set(tops.slice(0, 3)).size).toBe(1);
  expect(tops[3]).toBeGreaterThan(tops[0]);
});

test("a pill shows only that genre's artists; the count line keeps the total", async ({ page }) => {
  await page.goto("/artists");
  await page.getByRole("button", { name: "Electronic" }).click();
  await expect(names(page)).toHaveText(["AWOLNATION", "Björk"]);
  await expect(page.getByText("11 artists · Illustrative data")).toBeVisible();
  await expect(page.getByRole("button", { name: "Soul and funk" })).toHaveCount(0); // no artist, no pill
  await screenshot(page, 54, "artists-electronic");
});

test("choosing an artist opens their page; 'Artists' stays selected", async ({ page, isMobile }) => {
  await page.goto("/artists");
  await page.getByRole("button", { name: "Hip-hop" }).click();
  await grid(page).getByRole("link", { name: /^Nas/ }).click();
  await expect(page).toHaveURL("/artists/nas");
  await expect(page.getByRole("heading", { level: 1, name: "Nas" })).toBeVisible();
  if (!isMobile) await expect(page.getByRole("searchbox")).toBeVisible(); // an artist's page keeps the desktop search
  await expect(await artistsLink(page, isMobile)).toHaveAttribute("aria-current", "page");
});
