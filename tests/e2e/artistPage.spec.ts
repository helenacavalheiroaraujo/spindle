// Story 52 · An artist's albums in one place. Runs on phone (375 px) and desktop (1280 px), see playwright.config.ts.
// Uses the 11 artists of supabase/migrations/0018_artists.sql and the albums of supabase/seed.sql.
import { expect, test } from "@playwright/test";
import { screenshot } from "./screenshot";

test("Radiohead: the banner, the albums newest first, and the same rows as the genre page", async ({ page }) => {
  await page.goto("/artists/radiohead");
  await expect(page.getByRole("heading", { level: 1, name: "Radiohead" })).toBeVisible();
  await expect(page.getByText("Rock · 4 records")).toBeVisible();
  await expect(page.getByText("Newest first · Illustrative data")).toBeVisible();
  const rows = page.getByRole("main").getByRole("listitem");
  await expect(rows).toHaveCount(4);
  await expect(rows.locator("span.block.font-semibold")).toHaveText(["In Rainbows", "Kid A", "OK Computer", "The Bends"]);
  await expect(page.getByRole("main").getByRole("link", { name: "Photo credits" })).toBeVisible(); // at both sizes
  await screenshot(page, 52, "artist");

  // OK Computer opens what it opens on the genre page: its album page (DECISIONS 2026-11-14, story 28).
  await rows.filter({ hasText: "OK Computer" }).getByRole("link").click();
  await expect(page).toHaveURL(/\/albums\/[^/]+$/);
});

test("an album nobody sells opens its 'Nobody is selling' page, as on the genre page", async ({ page }) => {
  await page.goto("/artists/miles-davis");
  await expect(page.getByText("Jazz · 1 record")).toBeVisible();
  const row = page.getByRole("main").getByRole("listitem").filter({ hasText: "Kind of Blue" });
  await expect(row).toContainText("No listings");
  await row.getByRole("link").click();
  await expect(page.getByRole("heading", { level: 2, name: "Nobody is selling this album right now" })).toBeVisible();
});

test("David Bowie shows every album, Let's Dance (Soul and funk) included, under Rock", async ({ page }) => {
  await page.goto("/artists/david-bowie");
  await expect(page.getByText("Rock · 4 records")).toBeVisible();
  await expect(page.getByRole("main").getByRole("listitem").locator("span.block.font-semibold")).toHaveText([
    "Blackstar",
    "Let's Dance",
    "The Rise and Fall of Ziggy Stardust and the Spiders from Mars",
    "Hunky Dory",
  ]);
});

test("an unknown artist is not found", async ({ page }) => {
  await page.goto("/artists/nobody-at-all");
  await expect(page.getByText("This page could not be found.")).toBeVisible();
});

test("Photo credits: from the artist page to the credits, 11 artists alphabetical, each linked, and the endorsement line", async ({ page }) => {
  await page.goto("/artists/radiohead");
  await page.getByRole("main").getByRole("link", { name: "Photo credits" }).click();
  await expect(page).toHaveURL("/credits");
  await expect(page.getByRole("heading", { level: 1, name: "Photo credits" })).toBeVisible();
  const lines = page.getByRole("main").getByRole("listitem");
  await expect(lines).toHaveCount(11);
  await expect(lines.first()).toHaveText("Amália Rodrigues: photo by Anefo, CC0, via Wikimedia Commons, cropped.");
  await expect(lines.last()).toHaveText("Radiohead: photo by Yasuko Otani, CC BY-SA 4.0, via Wikimedia Commons, cropped.");
  const radiohead = lines.last();
  await expect(radiohead.getByRole("link", { name: "Yasuko Otani" })).toHaveAttribute("href", "https://commons.wikimedia.org/wiki/File:Thom_Yorke_(2013).jpg");
  await expect(radiohead.getByRole("link", { name: "CC BY-SA 4.0" })).toHaveAttribute("href", "https://creativecommons.org/licenses/by-sa/4.0");
  await expect(page.getByText("Photos are cropped to a circle. They do not mean the artists endorse Spindle.")).toBeVisible();
  await screenshot(page, 52, "credits");
});

test("desktop: the footer's Photo credits opens the credits page", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only: the footer is not shown on phone");
  await page.goto("/artists/radiohead");
  await page.getByRole("contentinfo").getByRole("link", { name: "Photo credits" }).click();
  await expect(page).toHaveURL("/credits");
});
