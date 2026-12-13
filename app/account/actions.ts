"use server";
// Log out (story 9 · use case 3): signed out, back to the home page.
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { EVENTS_TAG } from "@/lib/external/onplan";
import { changePassword, currentUser, currentUserId, logOut } from "@/lib/db/session";
import { saveAddresses } from "@/lib/db/addresses";
import { sendOrderMessage } from "@/lib/db/messages";
import { checkMessage } from "@/lib/rules/orderMessage";
import { checkAddresses, checkPasswordChange, passwordErrorFor, type AddressesErrors, type PasswordErrors } from "@/lib/rules/accountSettings";
import type { ShippingAddress } from "@/lib/rules/shippingAddress";
import { cancelOrder, confirmReceipt } from "@/lib/db/orders";
import { afterLogOut } from "@/lib/rules/accountTabs";
import { addReview } from "@/lib/db/reviews";
import { isValidRating } from "@/lib/rules/sellerRating";
import { saveRanking } from "@/lib/db/preferences";
import { parsePriorities } from "@/lib/rules/priorities";
import { cancelEvent, connect, disconnect } from "@/lib/flows/onplan";
import { ALREADY_LINKED, failureMessage, REFUSED_CODE, type Failure } from "@/lib/rules/onplanAnswer";
import { onplanCodeError } from "@/lib/rules/onplanLink";
import { currentProfileId } from "@/lib/db/profiles";

export type LogOutState = { failed: boolean };

export async function logOutAction(_prev: LogOutState): Promise<LogOutState> {
  try {
    await logOut();
  } catch {
    return { failed: true };
  }
  redirect("/");
}

// Log out from the account menu (story 32): on a page that needs an account the user goes home (lib/rules/accountTabs ·
// afterLogOut). The redirect happens here, on the server: otherwise the page refreshes signed out first and sends the
// user to the log-in page. On any other page the menu reloads it.
export async function logOutFromMenuAction(from: string): Promise<LogOutState> {
  try {
    await logOut();
  } catch {
    return { failed: true };
  }
  const home = afterLogOut(from);
  if (home) redirect(home);
  return { failed: false };
}

// "It arrived, all good" (story 7 · step 3): the order becomes "Seller paid". Only its buyer can do it, once.
// "done": confirmed now, or already confirmed (nothing to retry). "failed": anything unexpected.
export type ConfirmState = { status: "ready" | "done" | "failed" };

export async function confirmReceiptAction(orderId: string, _prev: ConfirmState): Promise<ConfirmState> {
  try {
    const userId = await currentUserId();
    if (!userId) return { status: "failed" };
    await confirmReceipt(orderId, userId);
  } catch {
    return { status: "failed" };
  }
  revalidatePath("/account", "layout"); // every tab and the counts (story 31)
  return { status: "done" };
}

// "Cancel order" (story 39): the order becomes "cancelled" and the record goes back on sale. Only its buyer, only while
// it is "Paid". "done": cancelled. "refused": no longer "Paid" (confirmed in another tab): the card refreshes to its real
// status with "This order can no longer be cancelled.". "failed": anything unexpected (the shared error with "Try again").
export type CancelState = { status: "ready" | "done" | "refused" | "failed" };

export async function cancelOrderAction(orderId: string, _prev: CancelState): Promise<CancelState> {
  let result: "cancelled" | "not_cancellable";
  try {
    const userId = await currentUserId();
    if (!userId) return { status: "failed" };
    result = await cancelOrder(orderId, userId);
  } catch {
    return { status: "failed" };
  }
  if (result === "not_cancellable") return { status: "refused" }; // nothing changed; the card refreshes itself
  revalidatePath("/", "layout"); // every account tab and the counts, and the record on sale again (search, album, seller)
  return { status: "done" };
}

// "Send review" (story 18): the buyer rates the seller of a "Seller paid" order, once. Only its buyer can do it.
// "done": saved now, or already rated (nothing to retry). "failed": anything unexpected.
export type RateState = { status: "ready" | "done" | "failed" };

export async function rateSellerAction(orderId: string, _prev: RateState, formData: FormData): Promise<RateState> {
  try {
    const userId = await currentUserId();
    const rating = Number(formData.get("rating"));
    if (!userId || !isValidRating(rating)) return { status: "failed" };
    await addReview(orderId, userId, rating);
  } catch {
    return { status: "failed" };
  }
  revalidatePath("/account", "layout"); // every tab and the counts (story 31)
  return { status: "done" };
}

// "Save password" (bug 9): the current password is checked by Supabase Auth; neither password is sent back.
export type PasswordState = { status: "ready" | "done" | "failed"; errors: PasswordErrors };

export async function changePasswordAction(_prev: PasswordState, form: FormData): Promise<PasswordState> {
  const input = { current: String(form.get("current") ?? ""), next: String(form.get("next") ?? "") };
  const errors = checkPasswordChange(input);
  if (Object.keys(errors).length > 0) return { status: "ready", errors };
  try {
    const user = await currentUser();
    if (!user) return { status: "failed", errors: {} };
    const result = await changePassword(user.email, input.current, input.next);
    if ("errorCode" in result) {
      const fieldErrors = passwordErrorFor(result.errorCode);
      return fieldErrors ? { status: "ready", errors: fieldErrors } : { status: "failed", errors: {} };
    }
  } catch {
    return { status: "failed", errors: {} };
  }
  return { status: "done", errors: {} };
}

// "Save addresses" (bug 9): the delivery address and, when it is different, the billing address.
export type AddressesState = { status: "ready" | "done" | "failed"; errors: AddressesErrors };

const read = (form: FormData, prefix: string): ShippingAddress => ({
  name: String(form.get(`${prefix}name`) ?? ""),
  street: String(form.get(`${prefix}street`) ?? ""),
  postcode: String(form.get(`${prefix}postcode`) ?? ""),
  city: String(form.get(`${prefix}city`) ?? ""),
});

export async function saveAddressesAction(_prev: AddressesState, form: FormData): Promise<AddressesState> {
  const input = { delivery: read(form, "delivery-"), billingSame: form.get("billingSame") === "on", billing: read(form, "billing-") };
  const errors = checkAddresses(input);
  if (Object.keys(errors).length > 0) return { status: "ready", errors };
  try {
    const user = await currentUser();
    if (!user) return { status: "failed", errors: {} };
    await saveAddresses(user.id, user.name, input.delivery, input.billingSame ? null : input.billing);
  } catch {
    return { status: "failed", errors: {} };
  }
  revalidatePath("/account", "layout"); // every tab and the counts (story 31)
  return { status: "done", errors: {} };
}

// "Send message" (bug 8): the buyer writes once to the seller of a "Paid" order, without cancelling it.
// "done": saved now, or already sent (nothing to retry). "ready" with `error`: the text is not valid.
export type MessageState = { status: "ready" | "done" | "failed"; error?: string; text?: string };

export async function sendMessageAction(orderId: string, _prev: MessageState, form: FormData): Promise<MessageState> {
  const checked = checkMessage(String(form.get("message") ?? ""));
  if ("error" in checked) return { status: "ready", error: checked.error };
  try {
    const userId = await currentUserId();
    if (!userId) return { status: "failed" };
    const result = await sendOrderMessage(orderId, userId, checked.text);
    if (result === "not_allowed") return { status: "failed" };
  } catch {
    return { status: "failed" };
  }
  revalidatePath("/account", "layout"); // every tab and the counts (story 31)
  revalidatePath("/my-listings");
  return { status: "done", text: checked.text };
}

// "Save my order" (story 26): replaces the saved buying order. The order is read through the same rule as the address.
// "ready" without a change: nothing valid was sent. "failed": anything unexpected (the error screen offers "Try again").
export type RankingState = { status: "ready" | "done" | "failed" };

export async function saveRankingAction(_prev: RankingState, form: FormData): Promise<RankingState> {
  const ranking = parsePriorities(String(form.get("ranking") ?? ""));
  if (ranking.length === 0) return { status: "ready" };
  try {
    const userId = await currentUserId();
    if (!userId) return { status: "failed" };
    await saveRanking(userId, ranking);
  } catch {
    return { status: "failed" };
  }
  revalidatePath("/account", "layout"); // every tab and the counts (story 31)
  return { status: "done" };
}

// "Connect" (stories 43 and 55): a well-formed code is sent to OnPlan (POST /account-links).
// "ready" with `error`: refused, with its message (nothing saved). "failed": anything else (the shared error with "Try again").
export type OnplanConnectState = { status: "ready" | "done" | "failed"; error?: string };

export async function connectOnplanAction(_prev: OnplanConnectState, form: FormData): Promise<OnplanConnectState> {
  const code = String(form.get("onplanCode") ?? "");
  const error = onplanCodeError(code);
  if (error) return { status: "ready", error };
  let result: Awaited<ReturnType<typeof connect>>;
  try {
    const user = await currentUser();
    if (!user) return { status: "failed" };
    result = await connect(user.id, user.name, code);
  } catch {
    return { status: "failed" };
  }
  if (result === "invalid_code") return { status: "ready", error: REFUSED_CODE };
  if (result === "already_linked") return { status: "ready", error: ALREADY_LINKED };
  if (result !== "done") return refused(result);
  revalidatePath("/account/details");
  revalidatePath("/listings/[listingId]/events/new", "page"); // connecting from there shows the form (story 40)
  return { status: "done" };
}

function refused(failure: Failure): { status: "ready" | "failed"; error?: string } {
  const message = failureMessage(failure);
  return message ? { status: "ready", error: message } : { status: "failed" };
}

// "Disconnect" (stories 43 and 55): cancels the seller's events that have not started, on OnPlan and here, then
// removes the link. "ready" with `error`: OnPlan did not do it, nothing changed here.
export type OnplanDisconnectState = { status: "ready" | "done" | "failed"; error?: string };

export async function disconnectOnplanAction(_prev: OnplanDisconnectState): Promise<OnplanDisconnectState> {
  let result: "done" | Failure;
  try {
    const [userId, sellerId] = await Promise.all([currentUserId(), currentProfileId()]);
    if (!userId || !sellerId) return { status: "failed" };
    result = await disconnect(userId, sellerId);
  } catch {
    return { status: "failed" };
  }
  if (result !== "done") return refused(result);
  updateTag(EVENTS_TAG);
  revalidatePath("/", "layout"); // the cancelled events leave the Events page, version and listing pages
  return { status: "done" };
}

// "Cancel event" (stories 40 and 55): cancelled on OnPlan first, then here. Only the seller's own event, only while
// it is published and has not started. "refused": that is no longer so: the tab refreshes to the real status.
// "not_linked": OnPlan has no link any more → Account details, "Connect OnPlan". "ready" with `error`: nothing changed.
export type CancelEventState = { status: "ready" | "done" | "refused" | "not_linked" | "failed"; error?: string };

export async function cancelEventAction(eventId: string, _prev: CancelEventState): Promise<CancelEventState> {
  let result: Awaited<ReturnType<typeof cancelEvent>>;
  try {
    const [userId, sellerId] = await Promise.all([currentUserId(), currentProfileId()]);
    if (!userId || !sellerId) return { status: "failed" };
    result = await cancelEvent(userId, sellerId, eventId);
  } catch {
    return { status: "failed" };
  }
  if (result !== "cancelled" && result !== "not_your_event" && result !== "not_linked") return refused(result);
  updateTag(EVENTS_TAG);
  revalidatePath("/", "layout"); // the Events tab and its count, and the buyer's pages (listing, version, /events)
  if (result === "not_linked") return { status: "not_linked" };
  return { status: result === "cancelled" ? "done" : "refused" };
}
