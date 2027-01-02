// The free start of each page (Taha, 2 January 2027, campaign-master sprint-2027-01 DECISIONS S100, S105, S106). One place for the words.
// `build` is the choice the free page opens with (lib/free-build.ts). No em or en dashes in this file.
export const START = {
  outbound: { label: "Start a free outbound campaign today", href: "/free-build/?build=outbound", note: "By email, to up to 1,500 people, if your company fits. First emails in about two weeks. No card." },
  inbound: { label: "Get a free app that collects leads", href: "/free-build/?build=inbound", note: "Or a landing page. Built for your company, yours to keep." },
  authority: { label: "Get a free week of LinkedIn", href: "/free-build/?build=linkedin", note: "Three posts and five comments, ready for your yes. Or one animated film." },
  ai: { label: "See who AI names instead of you", href: "/free-build/?build=ai", note: "Free, with an article for the biggest gap." },
  any: { label: "Pick your free start", href: "/free-build/", note: "One finished piece of work before you pay anything." },
} as const;
export const CALL = { href: "/book-call/", label: "or talk to Taha first" };
export const PENN_SITE = "https://penn.bleedai.com/", INFRA_SITE = "https://infra.bleedai.com/";

/**
 * What each free start holds. ONE list: the page that offers it and /free-build/ both say exactly this (the panel of 2 January found five contradictions).
 * Nothing else may be promised on a page.
 */
export const HOLDS = {
  outbound: { gets: ["Up to 1,500 people who fit, found by us", "Emails written, you say yes first", "Sent from new domains, never from yours", "Every email reply answered by Penn, our agent", "Interested people sent to you, in Slack or by email"], not: ["LinkedIn messages", "A promised number of calls"], usual: "Our usual is 5 to 8 interested people out of 1,500.", start: "Emails start in about two weeks, once the new inboxes are warm." },
  inbound: { gets: ["A small app that answers what your buyers ask", "It asks for their name and email", "It sends you every name, in Slack or by email", "It adds them to your newsletter", "It shows them what you sell"], not: ["A whole new website", "People to visit it"] },
  authority: { gets: ["Three posts, written and designed", "Five comments for posts your buyers read", "You say yes before anything goes out"], not: ["Rewriting your profile or your listings"] },
  film: { gets: ["One animated film, up to 90 seconds", "A script you say yes to first", "The post that goes with it"], not: ["A second film", "You on camera"] },
} as const;
