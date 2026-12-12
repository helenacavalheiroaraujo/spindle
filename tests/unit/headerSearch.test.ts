// Decision table for story 38: which pages show the search in the desktop header.
import { describe, expect, it } from "vitest";
import { showsHeaderSearch } from "@/lib/rules/headerSearch";

describe("showsHeaderSearch", () => {
  it.each([
    ["home", "/", true],
    ["search results", "/search", true],
    ["album page", "/albums/abc", true],
    ["genre page", "/genres/jazz", true],
    ["versions", "/versions/v1", true],
    ["listings", "/versions/v1/listings", true],
    ["one listing", "/listings/l1", true],
    ["order placed", "/orders/placed", true],
    ["log in", "/login", true],
    ["a page that only starts like the cart", "/cartography", true],
    ["cart", "/cart", false],
    ["checkout of the cart", "/cart/checkout", false],
    ["checkout of one record", "/checkout/l1", false],
    ["account, Orders tab", "/account/orders", false],
    ["account, For sale tab", "/account/for-sale", false],
    ["account, details tab", "/account/details", false],
    ["account root", "/account", false],
    ["sell", "/sell", false],
    ["sell, one version", "/sell/versions/v1", false],
    ["events (DECISIONS 2026-12-12)", "/events", false],
    ["a page that only starts like events", "/eventsx", true],
    ["artists (story 54, DECISIONS 2026-12-12)", "/artists", false],
    ["artists, trailing slash", "/artists/", false],
    ["an artist's page keeps it", "/artists/nas", true],
    ["create a listening event (DECISIONS 2026-12-12)", "/listings/l1/events/new", false],
    ["create a listening event, trailing slash", "/listings/l1/events/new/", false],
    ["one listing is still searchable", "/listings/l1/events", true],
  ])("%s → %s", (_name, path, expected) => {
    expect(showsHeaderSearch(path)).toBe(expected);
  });
});
