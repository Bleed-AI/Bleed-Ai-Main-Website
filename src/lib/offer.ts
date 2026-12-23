/**
 * What we sell and what it costs, in one place (Taha 2026-12-16 and 2026-12-23).
 *
 * One objective, done for you: be the name buyers and AI assistants bring up. From $2,500 a month.
 * RULE: the price is printed on /pricing/ and nowhere else. No other page, card, footer, meta description or schema
 * carries a number. The older per-service model (the per-service price, the minimum, "every 4th free") is retired:
 * do not import SLOT_PRICE, MIN_SLOTS, FREE_EVERY, priceFor or PRICE_LINE from slots.ts in anything new.
 */
export const OBJECTIVE = "Be the name buyers and AI assistants bring up.";

/** /pricing/ only. */
export const PLAN_FROM = 2500;
export const PLAN_TOP = 4000;

/** The free door. One finished piece of work, no clock, no card. */
export const FREE_BUILD = {
  href: "/free-build/",
  label: "Get your first build free",
  short: "First build free",
  sub: "One finished piece of work made for your company. No card, no call needed.",
};

export const TERMS_LINE = "Month to month. Cancel any time.";
export const PRICING_LINK = { href: "/pricing/", label: "See how pricing works" };

/** The locked ending (Sophiya, 22 Dec 2026, row 18b). Never edit. */
export const ENDING = {
  title: "Your next customer is already looking.",
  sub: "Be the company they find first.",
};
