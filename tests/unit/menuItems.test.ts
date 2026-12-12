// Decision tables from SPEC story 15, story 19, story 46 and story 45 · Acceptance criteria.
import { describe, expect, it } from "vitest";
import { desktopMenu, menuItems } from "@/lib/rules/menuItems";

const labels = (signedIn: boolean) => menuItems(signedIn, "/").map((i) => i.label);
const current = (signedIn: boolean, path: string) => menuItems(signedIn, path).find((i) => i.current)?.label ?? null;

describe("menuItems", () => {
  it("shows the same six items everywhere (no All genres and formats, story 46; Events right after Artists, story 45); signed out says Log in, signed in says Your account", () => {
    expect(labels(false)).toEqual(["Home", "Sell for free", "Log in", "Cart", "Artists", "Events"]);
    expect(labels(true)).toEqual(["Home", "Sell for free", "Your account", "Cart", "Artists", "Events"]);
  });

  it.each([
    [false, "/", "Home"],
    [false, "/sell", "Sell for free"],
    [false, "/sell/albums/abc", "Sell for free"],
    [false, "/login", "Log in"],
    [false, "/signup", "Log in"],
    [true, "/account", "Your account"],
    [true, "/my-listings", "Your account"],
    [true, "/search", null], // no item for the results page
    [true, "/sellers", null], // a prefix is not a match
    [false, "/events", "Events"], // story 45
    [true, "/events", "Events"],
  ] as const)("signed in %s, on %s → current: %s", (signedIn, path, expected) => {
    expect(current(signedIn, path)).toBe(expected);
  });

  it("Artists is 'Coming soon': no link, never current", () => {
    expect(menuItems(true, "/")[4]).toMatchObject({ label: "Artists", href: null, soon: true, current: false });
    for (const item of [...menuItems(true, "/").slice(0, 4), menuItems(true, "/")[5]]) expect(item).toMatchObject({ soon: false });
  });

  it("Events opens the Events page (story 45)", () => {
    expect(menuItems(false, "/")[5]).toMatchObject({ label: "Events", href: "/events", soon: false });
  });

  it("no item is called All genres and formats (story 46)", () => {
    for (const signedIn of [false, true]) {
      expect(menuItems(signedIn, "/").map((i) => i.label)).not.toContain("All genres and formats");
      expect(desktopMenu(signedIn, "/").map((c) => c.label)).not.toContain("All genres and formats");
    }
  });

  it("the four working items have a link", () => {
    expect(menuItems(false, "/").slice(0, 4).map((i) => i.href)).toEqual(["/", "/sell", "/login", "/cart"]);
  });

  it.each([
    ["/", "", "/login"],
    ["/versions/v1/listings", "priorities=price", "/login?next=%2Fversions%2Fv1%2Flistings%3Fpriorities%3Dprice"],
    ["/account", "", "/login?next=%2Faccount"],
    ["/signup", "next=%2Faccount", "/login?next=%2Faccount"], // keeps the return address it carries
    ["/login", "", "/login"],
  ] as const)("'Log in' on %s?%s → %s", (path, query, href) => {
    expect(menuItems(false, path, query)[2].href).toBe(href);
  });
});

describe("every item has a chevron box (story 19)", () => {
  it("working items say 'Nothing here yet'; Artists says 'Coming soon'", () => {
    const [home, sell, login, cart, artists, events] = menuItems(false, "/");
    for (const item of [home, sell, cart]) expect(item.note).toEqual({ title: "Nothing here yet", text: "More options will appear here in the future." });
    for (const item of [artists]) expect(item.note).toEqual({ title: "Coming soon", text: "This will open more options in the future." });
    expect(login.label).toBe("Log in");
    expect(events.note).toBeNull(); // a working link: no "Nothing here yet" box (story 45)
    expect(login.note).toBeNull(); // a working link: no chevron box (the box said "Nothing here yet", which was wrong)
    const [, , account] = menuItems(true, "/");
    expect(account.label).toBe("Your account");
    expect(account.note).toBeNull(); // a working link like Log in: no chevron box (bug 24)
  });
});

describe("the Cart cell (story 20)", () => {
  const cart = (path: string, count?: number) => menuItems(true, path, "", count)[3];

  it("sits after the account and shows the number of records; an empty cart shows none", () => {
    expect(cart("/", 2)).toMatchObject({ label: "Cart", href: "/cart", count: 2 });
    expect(cart("/")).toMatchObject({ count: 0 });
  });

  it.each([
    ["/cart", true],
    ["/cart/checkout", true],
    ["/cartoon", false], // a prefix is not a match
    ["/", false],
  ] as const)("on %s → current: %s", (path, expected) => {
    expect(cart(path).current).toBe(expected);
  });

  it("no other item shows a number", () => {
    expect(menuItems(true, "/", "", 3).filter((i) => i.count > 0).map((i) => i.label)).toEqual(["Cart"]);
  });

  it("the desktop cells do not repeat it: the cart is the icon at the right of the header", () => {
    expect(desktopMenu(true, "/").map((c) => c.label)).not.toContain("Cart");
  });
});

describe("desktopMenu (story 19)", () => {
  const labels = (signedIn: boolean, path = "/", initials = "RC") => desktopMenu(signedIn, path, "", initials, "Rui Costa").map((c) => c.label);

  it("Home is the logo, so the cells are Artists, Events, Log in or the initials, Sell for free (stories 46 and 45)", () => {
    expect(labels(false)).toEqual(["Artists", "Events", "Log in", "Sell for free"]);
    expect(labels(true)).toEqual(["Artists", "Events", "RC", "Sell for free"]);
  });

  it("no link appears twice: one Sell for free, one Log in or the initials", () => {
    for (const signedIn of [false, true]) {
      const l = labels(signedIn);
      expect(new Set(l).size).toBe(l.length);
      expect(l.filter((x) => x === "Sell for free")).toHaveLength(1);
    }
  });

  it("'Log in' is not shown on the log-in and sign-up pages; the initials always are", () => {
    expect(labels(false, "/login")).toEqual(["Artists", "Events", "Sell for free"]);
    expect(labels(false, "/signup")).toEqual(["Artists", "Events", "Sell for free"]);
    expect(labels(true, "/login")).toContain("RC");
  });

  it("a signed-in user with no name shows 'Me' and their account link says so", () => {
    const cell = desktopMenu(true, "/", "", "", "")[2];
    expect(cell).toMatchObject({ label: "Me", accountLabel: "Your account", href: "/account" });
    expect(desktopMenu(true, "/", "", "RC", "Rui Costa")[2].accountLabel).toBe("Your account, signed in as Rui Costa");
  });

  it("Artists is a grey 'Soon' cell without a link; Sell for free is the outline cell; one divider before Log in", () => {
    const cells = desktopMenu(false, "/");
    expect(cells.slice(0, 2).map((c) => [c.href, c.soon, c.cta])).toEqual([[null, true, false], ["/events", false, false]]);
    expect(cells[3]).toMatchObject({ label: "Sell for free", href: "/sell", cta: true, soon: false });
    expect(cells.filter((c) => c.divider).map((c) => c.label)).toEqual(["Log in"]);
    expect(desktopMenu(false, "/login").filter((c) => c.divider).map((c) => c.label)).toEqual(["Sell for free"]); // no Log in: the divider moves
  });

  it("'Log in' keeps the page the user was on", () => {
    expect(desktopMenu(false, "/search", "q=bowie")[2].href).toBe("/login?next=%2Fsearch%3Fq%3Dbowie");
  });
});
