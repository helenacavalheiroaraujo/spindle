// Story 40 · An event about my pressing — critical flow, run on phone and desktop.
// Creates a real test seller with one listing on sale (so the demo data is never changed) and removes it all afterwards.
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
const SOMEONE_ELSES = "40000000-0000-0000-0000-000000000006"; // a seed listing of another seller
const PASSWORD = "vinyl-test-123";
const DAY = 24 * 60 * 60 * 1000;

let email = "";
let userId = "";
let profileId = "";
let listingId = "";

// A date n days from now, as <input type="date"> takes it, in Lisbon.
const lisbonDate = (days: number) => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date(Date.now() + days * DAY));

test.beforeAll(async ({}, info) => {
  email = `spindle-event-${info.project.name}-${Date.now()}@spindle.test`;
  const { data, error } = await admin().auth.admin.createUser({ email, password: PASSWORD, email_confirm: true, user_metadata: { name: "Ana Reis" } });
  if (error) throw error;
  userId = data.user.id;
  const profile = await admin().from("profiles").insert({ user_id: userId, name: "Ana Reis", city: "Porto" }).select("id").single();
  if (profile.error) throw profile.error;
  profileId = profile.data.id;
  // Through create_listing, as the Sell flow does: the listing gets its three "uncertain" checks (a yellow light).
  const listing = await admin().rpc("create_listing", {
    p_seller_id: profileId,
    p_version_id: V_HOMOGENIC_2017,
    p_condition_code: "VG+",
    p_price: 30,
    p_cover_photo_url: "/photos/cover.svg",
    p_record_photo_url: "/photos/record.svg",
    p_matrix_photo_url: null,
    p_city: null,
    p_shop_name: null,
  });
  if (listing.error) throw listing.error;
  listingId = listing.data as string;
});

test.afterAll(async () => {
  await admin().from("listing_events").delete().eq("listing_id", listingId);
  await admin().from("check_results").delete().eq("listing_id", listingId);
  await admin().from("listings").delete().eq("id", listingId);
  await admin().from("onplan_links").delete().eq("seller_id", profileId);
  await admin().from("profiles").delete().eq("id", profileId);
  await admin().auth.admin.deleteUser(userId);
});

const createLink = (page: Page) => page.getByRole("link", { name: "Create a listening event" });
const form = (page: Page) => page.getByRole("form", { name: "New event" });
const publish = (page: Page) => form(page).getByRole("button", { name: "Publish event" });
const tabRows = (page: Page) => page.getByRole("list", { name: "Your events" }).getByRole("listitem");
const eventsTab = (page: Page) => page.getByRole("navigation", { name: "Your account" }).getByRole("link", { name: /^Events/ });

async function openSignedIn(page: Page, path: string) {
  await page.goto(`/login?next=${encodeURIComponent(path)}`);
  await signIn(page, email, PASSWORD);
}

async function fill(page: Page, v: { title: string; date: string; time: string; place: string; description?: string }) {
  await form(page).getByLabel("Title").fill(v.title);
  await form(page).getByLabel("Date").fill(v.date);
  await form(page).getByLabel("Start time").fill(v.time);
  await form(page).getByLabel("Place").fill(v.place);
  await form(page).getByLabel("Description (optional)").fill(v.description ?? "");
}

test.describe.configure({ mode: "serial" });

test("signed out or someone else's listing: no button; the form's address goes back to the listing", async ({ page }) => {
  await page.goto(`/listings/${listingId}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Is it really this one?");
  await expect(createLink(page)).toHaveCount(0); // signed out

  await openSignedIn(page, `/listings/${SOMEONE_ELSES}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Is it really this one?");
  await expect(createLink(page)).toHaveCount(0);
  await page.goto(`/listings/${SOMEONE_ELSES}/events/new`);
  await expect(page).toHaveURL(new RegExp(`/listings/${SOMEONE_ELSES}$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Is it really this one?");
});

test("not connected to OnPlan: the button shows; the form's page sells events and connects OnPlan in place, no form", async ({ page }) => {
  await openSignedIn(page, `/listings/${listingId}`);
  await expect(page.getByText("Your listing", { exact: true })).toBeVisible();
  await expect(createLink(page)).toBeVisible();
  await createLink(page).click();
  await expect(page).toHaveURL(new RegExp(`/listings/${listingId}/events/new$`));
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Create a listening event");
  await expect(page.getByText("Homogenic · ")).toBeVisible(); // the pressing: album · actual version
  // DECISIONS 2026-12-12: no back link, no header search; the OnPlan connect card is on the page.
  await expect(page.getByRole("link", { name: "Back to your listing" })).toHaveCount(0);
  await expect(page.getByTestId("header-search-strip")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Let buyers hear it before they buy" })).toBeVisible();
  await expect(page.getByText("Connect your OnPlan account to publish it.")).toBeVisible();
  // DECISIONS 2026-12-12: a preview of the event, labelled illustrative, built from the listing.
  const preview = page.getByRole("figure", { name: "Event preview" });
  await expect(preview.getByText("Preview · illustrative")).toBeVisible();
  await expect(preview.getByText(/^Listening event: /)).toBeVisible();
  await expect(preview.getByRole("list", { name: "Filled in the next step" }).getByRole("listitem")).toHaveText(["Date", "Place", "Spots"]);
  const onplan = page.getByRole("form", { name: "OnPlan" });
  await expect(onplan.getByLabel("OnPlan code")).toBeVisible();
  await expect(onplan.getByRole("button", { name: "Connect" })).toBeVisible();
  await expect(form(page)).toHaveCount(0);
  await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0)); // the album cover has loaded
  await screenshot(page, 40, "not-connected");
});

test("Events tab with no events: 'No events yet' and 'See your listings'", async ({ page }) => {
  await openSignedIn(page, "/account/events");
  await expect(eventsTab(page)).toHaveAttribute("aria-current", "page");
  await expect(eventsTab(page)).toHaveText("Events (0)");
  await expect(page.getByText("No events yet")).toBeVisible();
  await expect(page.getByText("Open one of your listings to create a listening event.")).toBeVisible();
  await expect(page.getByRole("link", { name: "See your listings" })).toHaveAttribute("href", "/account/for-sale");
  await screenshot(page, 40, "tab-empty");

  // DECISIONS 2026-12-12: "See your listings" leads to a panel that opens the form (no dead end).
  await page.getByRole("link", { name: "See your listings" }).click();
  await page.getByRole("list", { name: "On sale" }).getByRole("listitem").first().getByRole("button").click();
  const panel = page.getByRole("region", { name: "Listing details" });
  await expect(panel.getByRole("link", { name: "Create a listening event" })).toHaveAttribute("href", `/listings/${listingId}/events/new`);
  await screenshot(page, 40, "for-sale-panel");
});

test("connected: missing, too long and past are refused by the field, and what was typed stays", async ({ page }) => {
  const link = await admin().from("onplan_links").insert({ seller_id: profileId, onplan_username: "@sofia.sa", onplan_user_id: 3 });
  if (link.error) throw link.error;
  await openSignedIn(page, `/listings/${listingId}/events/new`);
  await waitUntilHydrated(publish(page));
  await expect(form(page).getByRole("radio", { name: "Listening session" })).toBeChecked(); // chosen first

  await publish(page).click();
  await expect(form(page)).toContainText("Enter a title.");
  await expect(form(page)).toContainText("Enter a date.");
  await expect(form(page)).toContainText("Enter a start time.");
  await expect(form(page)).toContainText("Enter a place.");

  await fill(page, { title: "x".repeat(81), date: lisbonDate(-2), time: "18:00", place: "Loja Discos, Porto", description: "Bring your headphones." });
  await publish(page).click();
  await expect(form(page)).toContainText("Use at most 80 characters.");
  await expect(form(page)).toContainText("Choose a date and time that has not passed.");
  await expect(form(page).getByLabel("Date")).toHaveAttribute("aria-invalid", "true");
  await expect(form(page).getByLabel("Place")).toHaveValue("Loja Discos, Porto"); // kept
  await expect(form(page).getByLabel("Description (optional)")).toHaveValue("Bring your headphones.");
  await screenshot(page, 40, "form-error");
  const { count } = await admin().from("listing_events").select("id", { count: "exact", head: true }).eq("listing_id", listingId);
  expect(count).toBe(0); // nothing saved
});

test("the event cannot be saved: ErrorScreen with Try again, and the form keeps what was typed", async ({ page }) => {
  await openSignedIn(page, `/listings/${listingId}/events/new`);
  await waitUntilHydrated(publish(page));
  await fill(page, { title: "Homogenic on a Rega", date: lisbonDate(10), time: "18:00", place: "Loja Discos, Porto" });
  await page.route("**/*", (route) => {
    const r = route.request();
    if (r.method() === "POST" && r.headers()["next-action"]) return route.abort();
    return route.continue();
  });
  await publish(page).click();
  const alert = page.getByRole("alert").filter({ hasText: "We couldn't publish the event" });
  await expect(alert).toBeVisible();
  await page.unroute("**/*");
  await alert.getByRole("button", { name: "Try again" }).click();
  await expect(form(page).getByLabel("Title")).toHaveValue("Homogenic on a Rega");
  await expect(form(page).getByLabel("Date")).toHaveValue(lisbonDate(10));
  await expect(form(page).getByLabel("Start time")).toHaveValue("18:00");
  await expect(form(page).getByLabel("Place")).toHaveValue("Loja Discos, Porto");
});

test("OnPlan answers 500: its message, nothing saved, what was typed stays", async ({ page }) => {
  await openSignedIn(page, `/listings/${listingId}/events/new`);
  await waitUntilHydrated(publish(page));
  await fill(page, { title: "Homogenic [500]", date: lisbonDate(12), time: "18:00", place: "Loja Discos, Porto" });
  await publish(page).click();
  await expect(form(page).getByRole("alert")).toHaveText("OnPlan did not answer. Nothing was changed. Try again.");
  await expect(form(page).getByLabel("Title")).toHaveValue("Homogenic [500]");
  await screenshot(page, 55, "create-no-answer");
  const { count } = await admin().from("listing_events").select("id", { count: "exact", head: true }).eq("listing_id", listingId);
  expect(count).toBe(0);
});

test("Publish: back on the listing, 'Event published', the event in 'Hear it before you buy', linked to the actual version", async ({ page }) => {
  await openSignedIn(page, `/listings/${listingId}/events/new`);
  await waitUntilHydrated(publish(page));
  await form(page).getByText("Demonstration", { exact: true }).click();
  await fill(page, { title: "Homogenic on a Rega", date: lisbonDate(10), time: "18:00", place: "Loja Discos, Porto", description: "Bring your headphones." });
  await screenshot(page, 40, "form");
  await publish(page).click();

  await expect(page).toHaveURL(new RegExp(`/listings/${listingId}\\?event=published$`));
  const done = page.getByRole("status").filter({ hasText: "Event published" });
  await expect(done.getByRole("link", { name: "See all your events" })).toHaveAttribute("href", "/account/events");
  const hear = page.getByRole("region", { name: "Hear it before you buy" });
  await expect(hear.getByRole("listitem").filter({ hasText: "Homogenic on a Rega" })).toContainText("Demonstration");
  await screenshot(page, 40, "published");

  const { data } = await admin().from("listing_events").select("status, version_id, kind, description, onplan_event_id").eq("listing_id", listingId);
  expect(data).toEqual([{ status: "published", version_id: V_HOMOGENIC_2017, kind: "demonstration", description: "Bring your headphones.", onplan_event_id: expect.stringMatching(/^\d+$/) }]);

  await page.goto(`/versions/${V_HOMOGENIC_2017}`); // story 48: on the version page too
  await expect(page.getByRole("region", { name: "Hear it before you buy" })).toContainText("Homogenic on a Rega");
  await page.goto("/events"); // story 45
  await expect(page.getByText("Homogenic on a Rega")).toBeVisible();
});

test("the same pressing at the same date and start time again is refused", async ({ page }) => {
  await openSignedIn(page, `/listings/${listingId}/events/new`);
  await waitUntilHydrated(publish(page));
  await fill(page, { title: "Second one", date: lisbonDate(10), time: "18:00", place: "Elsewhere, Porto" });
  await publish(page).click();
  await expect(form(page)).toContainText("You already have an event for this pressing at this time.");
  await expect(form(page).getByLabel("Title")).toHaveValue("Second one");
});

test("Events tab: soonest first, past at the end; count shows only published not started; Cancel asks first", async ({ page }) => {
  const at = (days: number) => new Date(Date.now() + days * DAY).toISOString();
  const row = (title: string, startsAt: string, status = "published") => ({
    listing_id: listingId,
    version_id: V_HOMOGENIC_2017,
    kind: "listening_session",
    title,
    starts_at: startsAt,
    place: "Porto · test",
    status,
    ...(status === "cancelled" ? { cancelled_at: new Date().toISOString() } : {}),
  });
  const added = await admin().from("listing_events").insert([row("Soon", at(3)), row("Called off", at(5), "cancelled"), row("Last month", at(-30)), row("Last week", at(-7))]);
  if (added.error) throw added.error;

  await openSignedIn(page, "/account/events");
  await expect(eventsTab(page)).toHaveText("Events (2)"); // Soon + Homogenic on a Rega
  await expect(tabRows(page).getByRole("heading")).toHaveText(["Soon", "Called off", "Homogenic on a Rega", "Last week", "Last month"]);
  await expect(tabRows(page).nth(0)).toContainText("Published");
  await expect(tabRows(page).nth(1)).toContainText("Cancelled");
  await expect(tabRows(page).nth(3)).toContainText("Past");
  await expect(tabRows(page).nth(2)).toContainText("Homogenic · ");
  for (const i of [1, 3, 4]) await expect(tabRows(page).nth(i).getByRole("button", { name: "Cancel event" })).toHaveCount(0);
  await screenshot(page, 40, "tab");

  const target = tabRows(page).filter({ hasText: "Homogenic on a Rega" });
  await waitUntilHydrated(target.getByRole("button", { name: "Cancel event" }));
  await target.getByRole("button", { name: "Cancel event" }).click();
  const win = page.getByRole("alertdialog", { name: "Cancel this event?" });
  await expect(win).toContainText("People who planned to go will no longer see it.");
  await screenshot(page, 40, "cancel-window", { fullPage: false });
  await win.getByRole("button", { name: "Keep it" }).click();
  await expect(win).toHaveCount(0);
  await expect(target).toContainText("Published");

  await target.getByRole("button", { name: "Cancel event" }).click();
  await win.getByRole("button", { name: "Cancel event" }).click();
  await expect(target).toContainText("Cancelled");
  await expect(target.getByRole("button", { name: "Cancel event" })).toHaveCount(0);
  await expect(eventsTab(page)).toHaveText("Events (1)");

  await page.goto(`/listings/${listingId}`); // buyers no longer see it
  await expect(page.getByRole("region", { name: "Hear it before you buy" }).getByRole("listitem").first()).toBeVisible();
  await expect(page.getByRole("region", { name: "Hear it before you buy" })).not.toContainText("Homogenic on a Rega");
});

test("selling the listing leaves its events published; the button and the form's address are gone", async ({ page }) => {
  await admin().from("listings").update({ status: "sold" }).eq("id", listingId);
  const { data } = await admin().from("listing_events").select("status").eq("listing_id", listingId).eq("title", "Soon");
  expect(data).toEqual([{ status: "published" }]);
  await openSignedIn(page, `/listings/${listingId}/events/new`);
  await expect(page).toHaveURL(new RegExp(`/listings/${listingId}$`)); // back to the listing, no message
  await expect(createLink(page)).toHaveCount(0);
  await page.goto(`/versions/${V_HOMOGENIC_2017}`);
  await expect(page.getByRole("region", { name: "Hear it before you buy" })).toContainText("Soon");
});
