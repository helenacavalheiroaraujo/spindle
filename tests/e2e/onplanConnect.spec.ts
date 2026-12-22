// Story 43 · Connect my OnPlan account, in Account details — critical flow, run on phone and desktop.
// Creates a real test seller with a removed listing and three events of its own (two that have not started, one past),
// so the demo data is never changed, and removes them afterwards.
import { expect, test, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { screenshot } from "./screenshot";
import { signIn } from "./session";
import { waitUntilHydrated } from "./hydration";

function env(name: string) {
  if (process.env[name]) return process.env[name]!;
  const line = readFileSync(".env.local", "utf8").split("\n").findLast((l) => l.startsWith(`${name}=`));
  return line?.slice(name.length + 1).trim() ?? "";
}
const admin = () =>
  createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SECRET_KEY"), { auth: { persistSession: false } });

const V_HOMOGENIC_2017 = "20000000-0000-0000-0000-000000000010";
const PASSWORD = "vinyl-test-123";
const CODE_FORMAT = "The code has 8 characters: capital letters and digits only.";
const DAY = 24 * 60 * 60 * 1000;

let email = "";
let userId = "";
let profileId = "";
let listingId = "";

test.beforeAll(async ({}, info) => {
  email = `spindle-onplan-${info.project.name}-${Date.now()}@spindle.test`;
  const { data, error } = await admin().auth.admin.createUser({ email, password: PASSWORD, email_confirm: true, user_metadata: { name: "Rui Costa" } });
  if (error) throw error;
  userId = data.user.id;
  const profile = await admin().from("profiles").insert({ user_id: userId, name: "Rui Costa" }).select("id").single();
  if (profile.error) throw profile.error;
  profileId = profile.data.id;
  // Removed: the listing never shows in search; its events are only here to be cancelled.
  const listing = await admin()
    .from("listings")
    .insert({
      seller_id: profileId,
      claimed_version_id: V_HOMOGENIC_2017,
      actual_version_id: V_HOMOGENIC_2017,
      condition_code: "VG+",
      price: 30,
      status: "removed",
      cover_photo_url: "/photos/cover.svg",
      record_photo_url: "/photos/record.svg",
    })
    .select("id")
    .single();
  if (listing.error) throw listing.error;
  listingId = listing.data.id;
});

test.afterAll(async () => {
  await admin().from("listing_events").delete().eq("listing_id", listingId);
  await admin().from("listings").delete().eq("id", listingId);
  await admin().from("onplan_links").delete().eq("seller_id", profileId);
  await admin().from("profiles").delete().eq("id", profileId);
  await admin().auth.admin.deleteUser(userId);
});

async function addEvents() {
  const at = (ms: number) => new Date(Date.now() + ms).toISOString();
  const event = (title: string, startsAt: string) => ({
    listing_id: listingId,
    version_id: V_HOMOGENIC_2017,
    kind: "listening_session",
    title,
    starts_at: startsAt,
    place: "Porto · test",
  });
  const { error } = await admin()
    .from("listing_events")
    .insert([event("Onplan test · soon", at(2 * DAY)), event("Onplan test · later", at(9 * DAY)), event("Onplan test · past", at(-2 * DAY))]);
  if (error) throw error;
}

const card = (page: Page) => page.getByRole("region", { name: "OnPlan" }).or(page.getByRole("form", { name: "OnPlan" }));
const codeField = (page: Page) => page.getByLabel("OnPlan code");

async function openDetails(page: Page) {
  await page.goto("/login?next=%2Faccount%2Fdetails");
  await signIn(page, email, PASSWORD);
  await expect(page.getByRole("heading", { name: "Your account" })).toBeVisible();
}

test.describe.configure({ mode: "serial" });

test("not connected: the card comes after the addresses; a bad code is refused and not corrected", async ({ page }) => {
  await openDetails(page);
  await waitUntilHydrated(codeField(page));
  await expect(card(page).getByRole("heading", { name: "OnPlan" })).toBeVisible();
  await expect(card(page)).toContainText("Paste the code from OnPlan (Profile → Connected apps).");
  // After Delivery address, before Log out.
  const order = await page.locator("form[aria-label='Addresses'], [aria-label='OnPlan']").evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")));
  expect(order).toEqual(["Addresses", "OnPlan"]);
  await screenshot(page, 43, "not-connected");

  for (const bad of ["", "7KQ2M9X", "7kq2m9xp", "7KQ2 9XP", " 7KQ2M9XP", "7kq2 m9xp"]) { // the last one is the design's example (screenshot)
    await codeField(page).fill(bad);
    await card(page).getByRole("button", { name: "Connect" }).click();
    await expect(card(page).getByRole("button", { name: "Connect" })).toBeEnabled(); // the answer has come back
    await expect(card(page).getByRole("alert")).toHaveText(CODE_FORMAT);
    await expect(codeField(page)).toHaveValue(bad); // kept as typed: never corrected
  }
  await screenshot(page, 43, "invalid-code");
  const { count } = await admin().from("onplan_links").select("seller_id", { count: "exact", head: true }).eq("seller_id", profileId);
  expect(count).toBe(0); // nothing saved
});

test("a code OnPlan does not accept shows its message; nothing is saved", async ({ page }) => {
  await openDetails(page);
  await waitUntilHydrated(codeField(page));
  for (const [code, message] of [
    ["REFUSED1", "This code is wrong, expired or already used. Generate a new one in OnPlan."],
    ["LINKED01", "This account is already connected to another OnPlan account."],
    ["TOOMANY1", "Too many attempts. Wait a minute and try again."],
    ["NOANSWER", "OnPlan did not answer, so we cannot confirm the change. Try again."],
  ]) {
    await codeField(page).fill(code);
    await card(page).getByRole("button", { name: "Connect" }).click();
    await expect(card(page).getByRole("alert")).toHaveText(message, { timeout: 15000 });
    await expect(codeField(page)).toHaveValue(code);
  }
  await screenshot(page, 55, "no-answer");
  const { count } = await admin().from("onplan_links").select("seller_id", { count: "exact", head: true }).eq("seller_id", profileId);
  expect(count).toBe(0);
});

test("a code OnPlan accepts connects as @sofia.sa, without 'Illustrative data'; one link per seller", async ({ page }) => {
  await openDetails(page);
  await waitUntilHydrated(codeField(page));
  await codeField(page).fill("7KQ2M9XP");
  await card(page).getByRole("button", { name: "Connect" }).click();
  await expect(card(page)).toContainText("Connected as @sofia.sa");
  await expect(card(page).getByText("Illustrative data")).toHaveCount(0);
  await expect(codeField(page)).toHaveCount(0);
  await page.reload();
  await expect(card(page)).toContainText("Connected as @sofia.sa"); // saved
  await screenshot(page, 43, "connected");
  const { data } = await admin().from("onplan_links").select("onplan_username, onplan_user_id").eq("seller_id", profileId);
  expect(data).toEqual([{ onplan_username: "@sofia.sa", onplan_user_id: 3 }]);
});

test("Disconnect asks first; Keep it keeps the link", async ({ page }) => {
  await openDetails(page);
  const disconnect = card(page).getByRole("button", { name: "Disconnect" });
  await waitUntilHydrated(disconnect);
  await disconnect.click();
  const win = page.getByRole("alertdialog", { name: "Disconnect OnPlan?" });
  await expect(win).toBeVisible();
  await expect(win).not.toContainText("active event"); // no events: no line about them
  await win.getByRole("button", { name: "Keep it" }).click();
  await expect(win).toHaveCount(0);
  await expect(card(page)).toContainText("Connected as @sofia.sa");
});

test("Disconnect says how many events will be cancelled, cancels only those not started, back to Connect", async ({ page }) => {
  await addEvents();
  await openDetails(page);
  const disconnect = card(page).getByRole("button", { name: "Disconnect" });
  await waitUntilHydrated(disconnect);
  await disconnect.click();
  const win = page.getByRole("alertdialog", { name: "Disconnect OnPlan?" });
  await expect(win).toContainText("Your 2 active events will be cancelled."); // the past one does not count
  await screenshot(page, 43, "disconnect-window", { fullPage: false });
  await win.getByRole("button", { name: "Disconnect" }).click();

  await expect(codeField(page)).toBeVisible();
  await expect(card(page).getByRole("button", { name: "Connect" })).toBeVisible();
  const { data: events } = await admin().from("listing_events").select("title, status").eq("listing_id", listingId).order("title");
  expect(events).toEqual([
    { title: "Onplan test · later", status: "cancelled" },
    { title: "Onplan test · past", status: "published" }, // left as it is
    { title: "Onplan test · soon", status: "cancelled" },
  ]);
  const { count } = await admin().from("onplan_links").select("seller_id", { count: "exact", head: true }).eq("seller_id", profileId);
  expect(count).toBe(0);
});

test("if connecting fails: the shared error screen; Try again goes back to the card", async ({ page }) => {
  await openDetails(page);
  await waitUntilHydrated(codeField(page));
  await codeField(page).fill("7KQ2M9XP");
  const saved = await page.context().cookies();
  await page.context().clearCookies(); // the session has ended: the server refuses it for real (as in cancelOrder.spec.ts)
  await card(page).getByRole("button", { name: "Connect" }).click();
  const alert = page.getByRole("alert").filter({ hasText: "We couldn't connect your OnPlan account." });
  await expect(alert).toBeVisible({ timeout: 15000 });
  await screenshot(page, 43, "error");
  const { count } = await admin().from("onplan_links").select("seller_id", { count: "exact", head: true }).eq("seller_id", profileId);
  expect(count).toBe(0); // nothing saved
  await page.context().addCookies(saved);
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(alert).toHaveCount(0);
  await expect(codeField(page)).toHaveValue("7KQ2M9XP"); // kept: one more tap connects
});
