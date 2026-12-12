// Story 51 · Browse the artists. Runs on phone (375 px) and desktop (1280 px), see playwright.config.ts.
// Uses the 11 artists of supabase/migrations/0018_artists.sql and the albums of supabase/seed.sql.
import { expect, test, type Page } from "@playwright/test";
import { screenshot } from "./screenshot";

const panel = (page: Page) => page.getByRole("region", { name: "Artists" });
const names = (page: Page) => panel(page).getByRole("list", { name: "Artist list" }).getByRole("listitem").locator("span.font-semibold");
const ALL = ["Amália Rodrigues", "Arctic Monkeys", "AWOLNATION", "Björk", "David Bowie", "Kaleo", "Ludovico Einaudi", "Miles Davis", "Nas", "Pink Floyd", "Radiohead"];

// Opens the panel the way each size does: the menu cell on desktop, the ☰ drawer on phone. Returns the element the focus goes back to.
async function openPanel(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("dialog", { name: "Menu" }).getByRole("button", { name: "Artists" }).click();
    await expect(page.getByRole("dialog", { name: "Menu" })).toHaveCount(0); // the drawer closes
    return page.getByRole("button", { name: "Open menu" });
  }
  const artists = page.getByRole("navigation", { name: "Main" }).getByRole("button", { name: "Artists" });
  await artists.click();
  await expect(artists).toHaveAttribute("aria-expanded", "true"); // shown as selected
  return artists;
}

test("the panel: heading, count, the pills in order and the 11 artists alphabetically, each with photo and line", async ({ page, isMobile }) => {
  await page.goto("/");
  await openPanel(page, isMobile);
  await expect(panel(page).getByRole("heading", { name: "Artists" })).toBeVisible();
  await expect(panel(page).getByText("11 artists · Illustrative data")).toBeVisible();
  await expect(panel(page).getByRole("group", { name: "Genre" }).getByRole("button")).toHaveText(["All", "Rock", "Classical", "Electronic", "Jazz", "Fado", "Hip-hop"]);
  await expect(panel(page).getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
  await expect(names(page)).toHaveText(ALL);
  await expect(panel(page).getByRole("link", { name: /Amália Rodrigues\s*Fado · 1 record/ })).toBeAttached(); // "1 record" for one
  await expect(panel(page).getByRole("link", { name: /Ludovico Einaudi\s*Classical · 8 records/ })).toBeAttached();
  await expect(panel(page).locator("img.rounded-full")).toHaveCount(11);
  await screenshot(page, 51, "panel");
});

test("a pill shows only that genre's artists; the count line keeps the total", async ({ page, isMobile }) => {
  await page.goto("/");
  await openPanel(page, isMobile);
  await panel(page).getByRole("button", { name: "Electronic" }).click();
  await expect(names(page)).toHaveText(["AWOLNATION", "Björk"]);
  await expect(panel(page).getByText("11 artists · Illustrative data")).toBeVisible();
  await expect(panel(page).getByRole("button", { name: "Soul and funk" })).toHaveCount(0); // no artist, no pill
  await screenshot(page, 51, "panel-electronic");
});

test("desktop: '›' shows the artists that do not fit; at least 44 px with an accessible name", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only: the phone scrolls sideways");
  await page.goto("/");
  await openPanel(page, false);
  const more = panel(page).getByRole("button", { name: "More artists" });
  const box = await more.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
  await expect(panel(page).getByRole("link", { name: /^Radiohead/ })).not.toBeInViewport();
  await more.click();
  await expect(panel(page).getByRole("link", { name: /^Radiohead/ })).toBeInViewport();
});

test("closes with Esc (focus back to what opened it) and with a click or tap outside", async ({ page, isMobile }) => {
  await page.goto("/");
  const opener = await openPanel(page, isMobile);
  await page.keyboard.press("Escape");
  await expect(panel(page)).toHaveCount(0);
  await expect(opener).toBeFocused();

  await openPanel(page, isMobile);
  await page.getByRole("heading", { name: "This week at the shop" }).click({ force: true });
  await expect(panel(page)).toHaveCount(0);
});

test("desktop: another click on 'Artists' closes it; the keyboard alone opens and uses it", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop", "desktop only");
  await page.goto("/");
  const artists = await openPanel(page, false);
  await artists.click();
  await expect(panel(page)).toHaveCount(0);
  await expect(artists).toHaveAttribute("aria-expanded", "false");
  await artists.focus();
  await page.keyboard.press("Enter");
  await expect(panel(page)).toBeVisible();
  await expect(panel(page).getByRole("button", { name: "All" })).toBeVisible(); // the panel loads its artists again on every opening
  await page.keyboard.press("Tab"); // into the panel: the first pill
  await expect(panel(page).getByRole("button", { name: "All" })).toBeFocused();
});

test("choosing an artist opens their page and closes the panel", async ({ page, isMobile }) => {
  await page.goto("/");
  await openPanel(page, isMobile);
  await panel(page).getByRole("button", { name: "Hip-hop" }).click();
  await panel(page).getByRole("link", { name: /^Nas/ }).click();
  await expect(page).toHaveURL("/artists/nas");
  await expect(page.getByRole("heading", { level: 1, name: "Nas" })).toBeVisible();
  await expect(panel(page)).toHaveCount(0);
});
