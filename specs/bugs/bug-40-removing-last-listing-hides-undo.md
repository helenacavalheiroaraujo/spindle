# Bug 40 · Removing the only listing hides the "Undo" toast

> Found in manual testing · 2026-11-22 (TC-29). Status: open · known issue, to be fixed in the next delivery (owner's decision of 22 Nov 2026).

> Type: edge case (owner, 22 Nov 2026): it only happens when the seller has a single listing.

## Description
When a seller removes their only listing, the "Listing removed · Undo" toast does not appear, so the removal cannot be undone. With two or more listings the toast works.

## Steps to reproduce
1. Sign in as a seller who has exactly one listing and no sold listings.
2. Go to Your account → For sale, tap the listing, tap "Remove listing" and confirm.
3. Look for the "Listing removed" toast with "Undo".

## Current vs expected behaviour
**Current:** The page shows "Nothing for sale yet" and no toast. The listing stays removed with no way to undo it.
**Expected:** The toast "Listing removed" with "Undo" shows for 5 seconds (story 8), also when it was the last listing.

## Cause
After the removal the page reads the listings again and finds none, so `app/account/for-sale/page.tsx` replaces `MyListings` with "Nothing for sale yet". `MyListings` holds the toast, so it disappears with it. The automated test uses three listings, so the list is never empty.

## Possible fix (next delivery)
Keep `MyListings` mounted and show "Nothing for sale yet" inside it. Add a Playwright test with a single listing.

## Customer impact
A seller who removes the only listing by mistake cannot get it back.

## Priority
P3 Medium
