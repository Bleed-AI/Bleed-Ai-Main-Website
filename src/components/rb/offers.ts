// The free start of each page (Taha, 2 January 2027, campaign-master sprint-2027-01 DECISIONS S100, S105, S106). One place for the words.
// `build` is the choice the free page opens with (lib/free-build.ts). No em or en dashes in this file.
export const START = {
  outbound: { label: "Start a free outbound campaign today", href: "/free-build/?build=outbound", note: "Up to 1,500 people, if your company fits. No card." },
  inbound: { label: "Get a free lead magnet app", href: "/free-build/?build=inbound", note: "Or a landing page. Built for your company, yours to keep." },
  authority: { label: "Get a free week of LinkedIn", href: "/free-build/?build=linkedin", note: "Or one animated film. No card." },
  ai: { label: "See who AI names instead of you", href: "/free-build/?build=ai", note: "Free, with an article for the biggest gap." },
  any: { label: "Pick your free start", href: "/free-build/", note: "One finished piece of work before you pay anything." },
} as const;
export const CALL = { href: "/book-call/", label: "or talk to Taha first" };
export const PENN_SITE = "https://penn.bleedai.com/", INFRA_SITE = "https://infra.bleedai.com/";
