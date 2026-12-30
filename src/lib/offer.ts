import model from "@/components/plan-builder/model.json";

/** What we offer, in one place. Prices live on /pricing/; a service page may repeat the starting price from PLAN_FROM, never type it. */
export const OBJECTIVE = "Be the name buyers and AI assistants bring up.";

/** The starting price. */
export const PLAN_FROM: number = model.base;

/** The four service pages (Taha 2026-12-30, sprint-2027-01 DECISIONS S3). The menu, the footer and /about/ read this list. */
export const SERVICES = [
  { id: "outbound", name: "Outbound", href: "/outbound/", line: "Email and LinkedIn to the buyers you pick" },
  { id: "inbound", name: "Inbound", href: "/inbound-engine/", line: "Pages and tools that turn visits into leads" },
  { id: "authority", name: "Authority", href: "/linkedin-authority/", line: "Posts and films, for the founder and the company page" },
  { id: "ai", name: "AI visibility", href: "/get-recommended-by-ai/", line: "Be the one ChatGPT and Google AI name" },
] as const;

/** The free door: one finished piece of work, no card. Never "trial" on a button. */
export const FREE_BUILD = {
  href: "/free-build/",
  label: "Get your first build free",
  short: "First build free",
  sub: "One finished piece of work made for your company. No card, no call needed.",
};

export const TERMS_LINE = "Month to month. Cancel any time.";
export const PRICING_LINK = { href: "/pricing/", label: "See how pricing works" };

/** The ending of every page. Fixed words. */
export const ENDING = {
  title: "Your next customer is already looking.",
  sub: "Be the company they find first.",
};
