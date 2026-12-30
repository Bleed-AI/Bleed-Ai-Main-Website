import model from "@/components/plan-builder/model.json";
import { TIERS, areaOf, interested, money, onceOf, priceOf, readyFor } from "@/components/plan-builder/math";
/** Prices, names and amounts are read from the price model; nothing here is typed by hand except the words. */
export const PLANS = TIERS.map((t) => ({ name: t.name, badge: t.badge, price: money(priceOf(t.blocks)) }));
const meetings = readyFor("meetings", "steady"), mails = areaOf("email").levels[meetings.email].n;
/** Launch for somebody who wants meetings: emails a month, and how many write back interested at our own average (each person gets about two emails). */
export const BRINGS = { mails: mails.toLocaleString("en-US"), hope: interested(meetings)!, /** the one thing on top: new sending domains, paid once */ once: money(onceOf(meetings)) };
/** Launch for somebody who wants meetings. `every` is in all three plans. Unlimited always has its pace beside it. */
export const LAUNCH = {
  goal: [["Up to 15,000 emails", "written, sent and kept out of spam"], ["Up to 600 LinkedIn requests", "from your own profile, to buyers you picked"], ["A landing page", "built once, then that work moves to your next goal"]],
  every: [["Unlimited posts, up to 5 a week", "for the founder and the company page"], ["Unlimited articles, up to 1 a week", "each one answers a question buyers ask"], ["Every email reply answered", "Penn, our AI, writes back and follows up"], ["The AI visibility report", "who ChatGPT names, and where you're missing"], ["A strategy call every month", "and you can move the work any time"], ["The outside tools", "we pay for them"]],
} as const;
/** Our own average without and with our best campaign, and the people a month Launch writes to (about two emails each). */
export const AVERAGE = { low: model.average.interested[0], high: model.average.interested[1], people: mails / 2 };
