// Which pages show the search in the desktop header (story 38). The sell pages have their own search (story 8); the
// purchase pages (cart, checkouts) and the account pages have none, so nothing pulls the buyer away. Every other page,
// where one looks for records, keeps it. The Events page has none either (owner's choice, 12 Dec 2026): it is a page to
// browse events, and the search pushed its headline off the grid. The Artists page has none either (story 54; owner's
// choice, 12 Dec 2026): it is a page to browse artists; an artist's page keeps it, like a genre page.
const WITHOUT_SEARCH = ["/sell", "/cart", "/checkout", "/account", "/events"];
const ARTISTS = /^\/artists\/?$/;

// "Create a listening event" (story 40) has none either (owner's choice, 12 Dec 2026): the seller is there to set up
// an event, not to look for records.
const NEW_EVENT = /^\/listings\/[^/]+\/events\/new\/?$/;

export function showsHeaderSearch(path: string): boolean {
  if (NEW_EVENT.test(path) || ARTISTS.test(path)) return false;
  return !WITHOUT_SEARCH.some((start) => path === start || path.startsWith(`${start}/`));
}
