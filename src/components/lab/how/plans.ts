import { PLAN_FROM } from "@/lib/offer";
/** Names and amounts of campaign-master sprint-2027-01/lab/PRICING-ROUND-2.md. 5 blocks are the base, each further one $300. */
const at = (blocks: number) => "$" + (PLAN_FROM + 300 * (blocks - 5)).toLocaleString("en-US");
export const PLANS = [
  { name: "Launch", price: at(5), line: "One goal pushed properly, with posts, articles and Penn around it." },
  { name: "Growth", price: at(12), line: "The main goal pushed hard, and the others behind it." },
  { name: "Full team", price: at(25), line: "Everything we do, at full pace." },
];
/** Launch for somebody who wants meetings. `every` is in all three plans. Unlimited always has its pace beside it. */
export const LAUNCH = {
  goal: [["Up to 15,000 emails", "written, sent and kept out of spam"], ["Up to 600 LinkedIn requests", "from your own profile, to buyers you picked"], ["A landing page", "built once, then that work moves to your next goal"]],
  every: [["Unlimited posts, up to 5 a week", "for the founder and the company page"], ["Unlimited articles, up to 1 a week", "each one answers a question buyers ask"], ["Every email reply answered", "Penn, our AI, writes back and follows up"], ["The AI visibility report", "who ChatGPT names, and where you're missing"], ["A strategy call every month", "and you can move the work any time"], ["The outside tools", "we pay for them"]],
} as const;
export const FINE = "Month to month. Cancel any time. With email in your plan, sending domains are a one-time cost of about $13 each.";
