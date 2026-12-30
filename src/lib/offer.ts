import model from "@/components/plan-builder/model.json";

/** What we offer, in one place. A price is printed on /pricing/ and nowhere else on the site. */
export const OBJECTIVE = "Be the name buyers and AI assistants bring up.";

/** /pricing/ only. */
export const PLAN_FROM: number = model.base;

/** The free door: one finished piece of work, no card. */
export const FREE_BUILD = {
  href: "/free-build/",
  label: "Get your first build free",
  short: "First piece of work free",
  sub: "One finished piece of work made for your company. No card, no call needed.",
};

export const TERMS_LINE = "Month to month. Cancel any time.";
export const PRICING_LINK = { href: "/pricing/", label: "See how pricing works" };

/** The ending of every page. Fixed words. */
export const ENDING = {
  title: "Your next customer is already looking.",
  sub: "Be the company they find first.",
};
