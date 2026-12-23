// T23: with OnPlan slower than 2 s, or switched off, only the events area of the version, listing, recommendation
// and Events pages shows the error with "Try again", and Buy still starts. Read-only: it never logs in and never
// submits anything, so no order can be created (the database is the real one).
import { expect, test, type Page, type TestInfo } from "@playwright/test";
import { spawn, type ChildProcess } from "node:child_process";
import path from "node:path";
import { windowReady } from "../e2e/session";

const FAKE = "http://localhost:4013";
const OUT = path.join(__dirname, "output"); // git-ignored
const ZIGGY = "10000000-0000-0000-0000-000000000001";
const V2012 = "20000000-0000-0000-0000-000000000003";
const LISTING = "40000000-0000-0000-0000-000000000006"; // Ziggy 2012 Remaster, VG+, on sale in the seed

const PAGES = [
  { name: "version", url: `/versions/${V2012}` },
  { name: "listing", url: `/listings/${LISTING}` },
  { name: "recommendation", url: `/albums/${ZIGGY}/recommendation?priorities=price,sound` },
  { name: "events", url: "/events" },
];

const retry = (page: Page) => page.getByRole("button", { name: "Try again" });
const errorText = (page: Page) => page.getByRole("alert").filter({ hasText: "We couldn't load the events" });
const listings = (page: Page) => page.getByRole("complementary", { name: "Verified listings for this version" });

type Call = { fakeKey: boolean; gaveUpAfterMs: number | null; answered: boolean };
const calls = async (): Promise<Call[]> => (await fetch(`${FAKE}/calls`)).json();
const up = () => fetch(`${FAKE}/calls`).then(() => true, () => false);
const seconds = (ms: number) => `${(ms / 1000).toFixed(1)} s`;

// Records PASS or FAIL for one column of the table; the test goes on, and fails at the end if any check failed.
async function check(info: TestInfo, column: string, run: () => Promise<string | void>) {
  try {
    const value = (await run()) || "PASS";
    if (!info.annotations.some((a) => a.type === column)) info.annotations.push({ type: column, description: value });
  } catch (error) {
    const reason = String((error as Error).message).replace(/\u001b\[[0-9;]*m/g, "").split("\n")[0];
    info.annotations.splice(0, info.annotations.length, ...info.annotations.filter((a) => a.type !== column), { type: column, description: `FAIL (${reason})` });
    expect.soft(false, `${column}: ${reason}`).toBe(true);
  }
}

// Each page once before measuring, so compile time does not count.
test.beforeAll(async ({ browser }, info) => {
  test.setTimeout(240_000);
  const page = await browser.newPage({ baseURL: "http://localhost:3023", viewport: info.project.use.viewport });
  for (const { url } of PAGES) {
    await page.goto(url);
    await expect(retry(page).or(page.getByRole("list", { name: "Upcoming events" })).first()).toBeVisible({ timeout: 60_000 });
    if (info.project.name === "desktop" && /versions|recommendation/.test(url)) {
      await expect(listings(page).getByRole("listitem").first()).toBeVisible({ timeout: 60_000 });
    }
  }
  await page.close();
});

for (const round of ["slow", "off"] as const) {
  test.describe(round, () => {
    let fake: ChildProcess | null = null;

    test.beforeAll(async () => {
      expect(await up(), "port 4013 must be free before the round").toBe(false);
      if (round === "off") return;
      fake = spawn("node", [path.join(__dirname, "t23-slowOnplan.mjs")], { stdio: "inherit" });
      await expect.poll(up).toBe(true);
    });

    test.afterAll(async () => {
      if (!fake) return;
      fake.kill();
      await expect.poll(up).toBe(false);
      fake = null;
    });

    for (const { name, url } of PAGES) {
      test(name, async ({ page, isMobile }, info) => {
        const before = round === "slow" ? (await calls()).length : 0;
        const beside = !isMobile && (name === "version" || name === "recommendation");
        const start = Date.now();
        const response = await page.goto(url, { waitUntil: "commit" });

        // Both waits start together, so each time is measured on its own.
        const errorAt = errorText(page).waitFor({ timeout: 20_000 }).then(() => Date.now() - start, () => null);
        const listingsAt = beside
          ? listings(page).getByRole("listitem").first().waitFor({ timeout: 20_000 }).then(() => Date.now() - start, () => null)
          : Promise.resolve(null);
        const [errorMs, listingsMs] = await Promise.all([errorAt, listingsAt]);

        await check(info, "Events error after", async () => {
          expect(errorMs, "the events error never appeared").not.toBeNull();
          return seconds(errorMs!);
        });

        if (beside) {
          await check(info, "Listings visible after", async () => {
            expect(listingsMs, "the listings never appeared").not.toBeNull();
            expect(listingsMs!, `listings took ${seconds(listingsMs!)}, over 5 s`).toBeLessThanOrEqual(5000);
            return `${seconds(listingsMs!)}${listingsMs! > 2000 ? " (only after the 2 s limit)" : ""}`;
          });
        } else info.annotations.push({ type: "Listings visible after", description: "n/a" });

        await check(info, "Loads, rest visible", async () => {
          expect(response?.status()).toBe(200);
          const h1 = page.getByRole("heading", { level: 1 });
          await expect(h1).toBeVisible();
          await expect(page.locator("header").first()).toBeVisible();
          if (name === "version") {
            await expect(h1).toHaveText("2012 Remaster");
            if (isMobile) await expect(page.getByRole("link", { name: "See verified listings" })).toBeVisible();
          }
          if (name === "listing") {
            await expect(h1).toHaveText("Is it really this one?");
            await expect(page.getByRole("button", { name: /^Buy with protection/ }).or(page.getByRole("link", { name: /^Buy with protection/ }))).toBeVisible();
          }
          if (name === "recommendation") {
            await expect(h1).toHaveText("2012 Remaster");
            await expect(page.getByRole("list", { name: "Why this one" })).toBeVisible();
            await expect(page.getByRole("link", { name: "Compare pressings" }).first()).toBeVisible();
          }
          if (name === "events") {
            await expect(h1).toHaveText("Hear it before you buy");
            await expect(page.getByText("Sellers play their copy for you. Listen first, then decide.")).toBeVisible();
          }
        });

        await check(info, "Only events error + Try again", async () => {
          await expect(errorText(page)).toHaveCount(1);
          await expect(retry(page)).toHaveCount(1); // no other area of the page failed
          if (name !== "events") await expect(page.getByRole("region", { name: "Hear it before you buy" }).getByRole("button", { name: "Try again" })).toBeVisible();
          await expect(page.getByText("T23 slow event")).toHaveCount(0);
        });

        // Covers can arrive after the text: wait for them, and fail if one never loads.
        await check(info, "Loads, rest visible", async () => {
          await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0), undefined, { timeout: 15_000 });
        });
        await page.screenshot({ path: path.join(OUT, `t23-${round}-${name}-${info.project.name}.png`), fullPage: true });

        if (round === "slow") {
          await check(info, "Spindle gave up after", async () => {
            await expect.poll(async () => (await calls()).slice(before).every((c) => c.gaveUpAfterMs !== null || c.answered)).toBe(true);
            const mine = (await calls()).slice(before);
            expect(mine.length, "the fake OnPlan was never called").toBeGreaterThan(0);
            expect(mine.every((c) => c.fakeKey), "a key other than the fake one was sent").toBe(true);
            expect(mine.some((c) => c.answered), "Spindle waited the full 5 s").toBe(false);
            const worst = Math.max(...mine.map((c) => c.gaveUpAfterMs!));
            expect(worst).toBeLessThan(2500);
            return `${seconds(worst)} (${mine.length} call${mine.length > 1 ? "s" : ""})`;
          });
        } else info.annotations.push({ type: "Spindle gave up after", description: "n/a" });

        // "Try again" asks OnPlan again and, with OnPlan still failing, shows the same error.
        await check(info, "Only events error + Try again", async () => {
          const asked = round === "slow" ? (await calls()).length : 0;
          await retry(page).click();
          if (round === "slow") await expect.poll(async () => (await calls()).length).toBeGreaterThan(asked);
          await expect(errorText(page)).toBeVisible();
        });

        if (name === "listing") {
          await check(info, "Buy starts", async () => {
            const link = page.getByRole("link", { name: /^Buy with protection/ });
            if (await link.count()) await link.click();
            else {
              await page.getByRole("button", { name: /^Buy with protection/ }).click(); // yellow: the warning first
              await page.getByRole("link", { name: "Continue to checkout" }).click();
            }
            const login = page.getByRole("dialog");
            await expect(login).toBeVisible();
            await windowReady(page); // on a phone it rises from the bottom
            await expect(login.locator('input[name="next"]')).toHaveValue(new RegExp(`^/checkout/${LISTING}`));
            await page.screenshot({ path: path.join(OUT, `t23-${round}-${name}-buy-${info.project.name}.png`) });
            return "PASS (up to login)";
          });
        } else info.annotations.push({ type: "Buy starts", description: "n/a" });
      });
    }
  });
}
