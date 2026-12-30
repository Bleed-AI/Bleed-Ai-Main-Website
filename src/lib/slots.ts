// The slot model: ONE source for prices, slots, outcomes and packages (Taha, 2026-10-30).
// Every page reads this file. Never hardcode a price or a slot count in a component.
// Rulings and reasons: bleedai-campaign-master clients/bleedai/strategy/shortlisted/DECISIONS.md #34 to #44,
// build plan: clients/bleedai/strategy/company-model-2026-10/BUILD-PLAN.md.
//
// NAMING (Taha 2026-10-30, second pass): the code says "slot", the SITE says "service". A visitor never
// reads the word slot. One unit = one service ($495). An outcome page = a PACKAGE (Shortlisted, Outbound...).
// The presets inside a package = PLANS (Starter, Full...). Use unitLabel() for counts in copy.
//
// PUBLIC FILE (it ships to the browser). Disclosure rule (#32): slot names, outcomes, monthly units,
// slot counts, prices and the swap only. Never write a vendor or tool name, our costs, inbox counts,
// pools, playbooks or prompts here. A pass-through cost is described by what it is, never by brand.

export const SLOT_PRICE = 495;
// Minimum 4 services, one of them free; 6 or 8 recommended (Taha 2026-12-17, campaign-master direction-2026-12 DECISIONS #76).
export const MIN_SLOTS = 4;
export const RECOMMENDED_SIZES = [6, 8];
/** Every 4th slot is free. */
export const FREE_EVERY = 4;
/** Paying outside the card subscription adds this fee. Suggested by Claude, Taha to confirm. */
export const PROCESSING_FEE_PCT = 5;

export const PRICE_LINE = "Founding price, locked while you stay";
export const SWAP_LINE = "Pick what you want most. Move the work to what's working, any month, at the same price.";

/** Public word for one unit. */
export const UNIT = "service";
export function unitLabel(n: number): string {
  return `${n} ${n === 1 ? "service" : "services"}`;
}

export type ThemeId = "linkedin" | "website" | "outbound";
export type SlotStatus = "live" | "soon";

export interface Theme {
  id: ThemeId;
  name: string;
  blurb: string;
}

export const THEMES: Theme[] = [
  { id: "linkedin", name: "LinkedIn", blurb: "Be the name your buyers already know." },
  { id: "website", name: "Website and AI search", blurb: "Get found on Google and recommended by AI." },
  { id: "outbound", name: "Outbound", blurb: "Start conversations with the buyers you pick." },
];

export interface PassThrough {
  label: string;
  amount: number;
  unit: "month" | "target";
}

export interface Slot {
  id: string;
  theme: ThemeId;
  /** Short catalogue name. */
  name: string;
  /** The result, written as an outcome. */
  title: string;
  /** What arrives every month. */
  monthly: string;
  /** One or two plain sentences for the hover tooltip. */
  tooltip: string;
  /** Slots this costs. */
  weight: number;
  status: SlotStatus;
  /** Hidden in the builder until this parent slot is picked. */
  parent?: string;
  /** Optional Pro version: one extra slot. */
  pro?: string;
  /** Optional "more volume": each extra unit is one more slot. */
  volume?: string;
  passThrough?: PassThrough;
  /** Months 1 to 3, GENERATED from campaign-master services.json (scripts/services/catalog-check.cjs --write-site). */
  months?: { 1: string; 2: string; 3: string };
}

export const SLOTS: Slot[] = [
  // LinkedIn
  {
    id: "linkedin-posts",
    theme: "linkedin",
    name: "LinkedIn posts",
    title: "Show up in your buyers' feed every week",
    monthly: "Up to 5 high quality LinkedIn posts a week, researched against your competitors, each with an image, carousel or GIF",
    tooltip: "We research what your market and your competitors are saying, then write and design up to 5 posts a week in your voice. You approve them before they go out.",
    weight: 1,
    status: "live",
    months: {1: "Kickoff: your voice, rules and topics set from your site and a short call; the first posts made, ideas first, each approved or changed by you; how they go out is agreed (your profile connected, or you post them).",2: "Posts shaped by what got reach and comments in month 1, with a short note on what worked and what we changed.",3: "Posts with more of the formats and topics that worked; the weekly ideas pass now draws on your own results."},
  },
  {
    id: "lead-magnet-posts",
    theme: "linkedin",
    name: "Lead magnet posts",
    title: "Turn your posts into leads",
    monthly: "3 lead magnet posts a month: a useful guide, template or tool your buyers comment to get",
    tooltip: "Each post offers something your buyers actually want. Everyone who asks for it is a warm lead we can follow up.",
    weight: 1,
    status: "live",
    months: {1: "One guide or tool made with you; 3 posts offering it; everyone who comments gets it.",2: "3 posts, with a new or refreshed guide.",3: "3 posts; the guide that pulled the most comments made into a second version."},
    parent: "linkedin-posts",
  },
  {
    id: "post-engagers",
    theme: "linkedin",
    name: "Post engager follow-up",
    title: "Reach everyone who engages with your posts",
    monthly: "The people who like and comment on your posts, followed up on LinkedIn and email every week",
    tooltip: "A like is a raised hand. We find the ones who fit your buyer and start the conversation for you.",
    weight: 1,
    status: "live",
    months: {1: "Engagers from your recent posts listed; the ones who fit your buyer picked; the follow-up messages approved by you; the first follow-ups sent.",2: "Weekly follow-ups to new engagers; replies handled or passed to you.",3: "The same, with the fit rules tightened on who replied."},
    parent: "linkedin-posts",
  },
  {
    id: "network-growth",
    theme: "linkedin",
    name: "Buyer network growth",
    title: "Grow a network made only of buyers",
    monthly: "Connection requests to 150 to 200 ideal prospects a week, sent from your profile",
    tooltip: "Your posts only work if buyers see them. We grow your network with the exact people you sell to, so every post lands in front of them.",
    weight: 1,
    status: "live",
    months: {1: "Your profile connected and the seat set up; the target list approved by you; requests rise to the weekly number while the account warms.",2: "150 to 200 requests a week to your buyers.",3: "The same, with the list refreshed on who accepted."},
    passThrough: { label: "LinkedIn automation seat, at cost", amount: 50, unit: "month" },
  },
  {
    id: "competitor-engagers",
    theme: "linkedin",
    name: "Competitor audience",
    title: "Win your competitors' audience",
    monthly: "People engaging with your competitors' posts, reached on LinkedIn and email",
    tooltip: "Anyone commenting on a competitor's post is shopping in your category right now. We reach them before your competitor does.",
    weight: 1,
    status: "live",
    months: {1: "Your competitors picked with you; the people engaging with their posts listed and filtered to your buyer; the messages approved by you; the first ones sent.",2: "Weekly sends to new engagers; replies handled.",3: "The same, with competitors added or dropped on what replied."},
    pro: "Pro: more competitors and a bigger weekly volume",
  },
  {
    id: "video",
    theme: "linkedin",
    name: "Video",
    title: "Get a great video without making one",
    monthly: "One 10 to 12 minute video a month: idea, script, editing and screen recording handled. You spend about 10 minutes reading the script.",
    tooltip: "We pick the topic, write the script and do the whole edit. Your part is a short read through and a screen share.",
    weight: 1,
    status: "live",
    months: {1: "The topic and script approved by you (about 10 minutes of your time); one finished video.",2: "The second video, on the next topic.",3: "The third video, in the format that did best."},
    volume: "Each extra video is one more service",
  },
  {
    id: "video-repurpose",
    theme: "linkedin",
    name: "Video everywhere",
    title: "Put every video everywhere",
    monthly: "Your video cut for YouTube and other channels, with titles, descriptions and calls to action",
    tooltip: "One recording becomes a YouTube video, short clips and posts, each written for the channel it lives on.",
    weight: 1,
    status: "live",
    months: {1: "Your footage in; cuts for each channel with titles, descriptions and calls to action; approved by you.",2: "Each new video cut the same way.",3: "The same, with the channel that did best getting more cuts."},
    parent: "video",
  },
  {
    id: "smart-engagement",
    theme: "linkedin",
    name: "Smart engagement",
    title: "Be seen in your buyers' comments",
    monthly: "Thoughtful comments and likes on posts across your target network",
    tooltip: "Real comments that add something, on the posts your buyers read, so your name keeps coming up.",
    weight: 1,
    status: "soon",
    months: {1: "Your target network agreed; comment drafts approved by you before any comment goes out; then comments most days.",2: "Comments most days across the network.",3: "The same, focused on the people who answered."},
    pro: "Pro: a bigger network and daily coverage",
  },

  // Website and AI search
  {
    id: "articles",
    theme: "website",
    name: "Articles",
    title: "Rank on Google and get quoted by AI",
    monthly: "A new in-depth article every week on your site, with interactive elements, custom images and GIFs, built on keyword research",
    tooltip: "Articles that answer the exact questions your buyers ask Google, ChatGPT and Claude, with calculators, charts and sources AI likes to quote.",
    weight: 1,
    status: "live",
    months: {1: "Your buyers' questions agreed; your site checked so search engines and AI crawlers can read it; the first articles as finished pages, each source linked; published by you or by us once we have access.",2: "More articles, a new one every week; month 1's articles checked for being indexed and submitted where they are not.",3: "More articles, a new one every week; a first read of how the articles show in Google for long, specific questions (needs your Search Console). No AI mention is promised by a date."},
    volume: "Each 2 more articles is one more service",
  },
  {
    id: "ai-search",
    theme: "website",
    name: "AI search tracking",
    title: "Know when AI recommends you, and fix it when it doesn't",
    monthly: "20 of your buyers' questions run every month across ChatGPT, Claude, Perplexity and Google AI, with a fix list",
    tooltip: "You see who gets named for each question, which pages the AI quoted, your share against competitors and the trend month on month. Then we fix what is missing.",
    weight: 1,
    status: "live",
    months: {1: "Your 20 buyer questions agreed; the baseline reading across 4 assistants; a check of your site (AI crawler access, service pages, sitemap, Google rank per question); the fix list.",2: "The second reading, the change against the baseline, and which fixes are done.",3: "The third reading and the trend; which pages the assistants cite now. Being named on broad 'best X' questions is not promised by a date."},
  },
  {
    id: "citations",
    theme: "website",
    name: "Get cited",
    title: "Get named on the sites AI reads",
    monthly: "Outreach to the lists, roundups and publications AI assistants quote, up to 40 sites a month",
    tooltip: "AI recommends the companies other sites mention. We get you onto the pages it reads.",
    weight: 1,
    status: "live",
    months: {1: "The pages AI cites for your category and who writes them; pitches approved by you and sent to up to 40 sites.",2: "Follow-ups and new outlets; replies handled; any listing that asks for money is put to you first.",3: "Placements won so far, what each one cost, and the next list. No number of placements is promised."},
    pro: "Pro: up to 60 sites a month",
  },
  {
    id: "lead-magnet-app",
    theme: "website",
    name: "Lead magnet app",
    title: "A tool on your site that collects leads",
    monthly: "A custom calculator, report or app built and live on your site",
    tooltip: "Something your buyers use and share, that asks for an email in return. Built, hosted on your site and improved every month.",
    weight: 1,
    status: "live",
    months: {1: "The tool agreed with you; a first version; your changes; live on your site or on a hosted link.",2: "Changes from how people used it; the leads it captured sent where you want them.",3: "A second tool or a bigger version of the first."},
    pro: "Pro: a more complex app",
  },
  {
    id: "page-revamp",
    theme: "website",
    name: "Page revamp",
    title: "A homepage that turns visits into calls",
    monthly: "Your homepage or a custom landing page rebuilt, with technical SEO",
    tooltip: "A sharper message, a faster page and the technical fixes Google and AI crawlers need to read you properly.",
    weight: 1,
    status: "live",
    months: {1: "The page agreed; a redesigned version as a mock; your changes; the page live with the technical SEO done.",2: "The next page, or a second version of the first tested against it.",3: "The next page."},
    pro: "Pro: several main pages",
  },

  // Outbound
  {
    id: "email-campaign",
    theme: "outbound",
    name: "Email campaign",
    title: "Put your offer in front of a new market",
    monthly: "One targeted campaign: 2,000 emails a month to about 1,000 buyers you pick, 2 emails each, every reply handled and followed up",
    tooltip: "We pick the buyers, write the emails with you, send them and handle every reply. You get the conversations.",
    weight: 1,
    status: "live",
    months: {1: "Your buyer and offer agreed; the list built and approved by you; the emails approved by you; sending set up (new inboxes warm up about 2 weeks first); the first emails out and every reply handled.",2: "2,000 emails; the angle that got replies kept, the weak one replaced; replies and follow-ups handled.",3: "2,000 emails; a new segment or angle tested beside the winner; calls booked counted against what was sent."},
    volume: "You can raise it any month, up to 60,000 emails",
  },
  {
    id: "buyer-list",
    theme: "outbound",
    name: "Signal list",
    title: "A list built around your best buyers",
    monthly: "Up to 4,000 contacts a month, researched on the signals that fit your buyer",
    tooltip: "Not a bought list. We find the companies showing the signals your best customers showed, and the right people inside them.",
    weight: 1,
    status: "live",
    months: {1: "The signals your best buyers showed, found with you; up to 4,000 contacts built, checked and approved by you.",2: "The next 4,000, with the signals sharpened on who replied or bought.",3: "The same, with a new signal tested beside the best one."},
    pro: "Pro: harder to find markets",
  },
  {
    id: "linkedin-outreach",
    theme: "outbound",
    name: "LinkedIn outreach",
    title: "Start conversations on LinkedIn",
    monthly: "Up to 600 connection requests a month to the buyers you pick, from your LinkedIn",
    tooltip: "Connection requests and messages to the buyers you pick, written for each one, with replies handed to you.",
    weight: 1,
    status: "live",
    months: {1: "Your profile connected and the seat set up; the target list and the messages approved by you; requests start slowly while the account warms, then rise.",2: "Up to about 600 requests; the sequence running; replies handled or passed to you.",3: "The same volume, with targeting tightened on who accepted and replied."},
    passThrough: { label: "LinkedIn automation seat, at cost", amount: 50, unit: "month" },
  },
  {
    id: "direct-mail",
    theme: "outbound",
    name: "Direct mail",
    title: "Land on their desk",
    monthly: "A personalised letter or card sent to your top accounts",
    tooltip: "For the accounts that matter most. A real card, written for them, that arrives when the emails do.",
    weight: 1,
    status: "live",
    months: {1: "Your top accounts picked; the card designed and approved by you; the first cards sent only after your OK.",2: "The next batch, timed with the emails they get.",3: "The same, to the accounts that opened or replied elsewhere."},
    passThrough: { label: "Printing and postage, at cost", amount: 1, unit: "target" },
  },
  {
    id: "website-visitors",
    theme: "outbound",
    name: "Website visitors",
    title: "Follow up on the companies visiting your site",
    monthly: "Companies visiting your site identified and reached",
    tooltip: "Most visitors leave without a word. We find out which companies they are and start a conversation.",
    weight: 1,
    status: "soon",
    passThrough: { label: "Visitor identification software, at cost", amount: 200, unit: "month" },
  },
  {
    id: "job-signals",
    theme: "outbound",
    name: "Job signals",
    title: "Reach companies the week they change",
    monthly: "New hires and job posts that signal a need for what you sell, reached every week",
    tooltip: "A new head of sales or a job post for your exact problem is the best timing you will get. We catch it and reach out that week.",
    weight: 1,
    status: "live",
    months: {1: "The hires and job posts that signal a need agreed with you; the first weekly list; the messages approved by you.",2: "A fresh list every week, reached.",3: "The same, with the signals that led to replies kept."},
  },
  {
    id: "reactivation",
    theme: "outbound",
    name: "Lead reactivation",
    title: "Wake up your old leads",
    monthly: "Your past leads and customers cleaned and re-engaged",
    tooltip: "The people who already know you are the cheapest deals you will close. We clean the list and give them a reason to reply.",
    weight: 1,
    status: "live",
    months: {1: "Your old list in, cleaned and checked; the wake-up emails approved by you and sent; replies handled.",2: "Follow-ups to the ones who did not answer; replies handled.",3: "What is left tried again with a new angle."},
  },
];

export interface PackageItem {
  slot: string;
  /** Units of this slot (e.g. 2 x articles = 4 articles a month). Defaults to 1. */
  qty?: number;
}

export interface Package {
  id: string;
  outcome: OutcomeId;
  name: string;
  pitch: string;
  items: PackageItem[];
  featured?: boolean;
}

export type OutcomeId = "shortlisted" | "linkedin-authority" | "outbound" | "inbound-engine";

export interface Outcome {
  id: OutcomeId;
  /** The promise, used as the card title. */
  title: string;
  /** Product name. */
  name: string;
  href: string;
  summary: string;
}

export const OUTCOMES: Outcome[] = [
  {
    id: "shortlisted",
    title: "Get recommended by ChatGPT",
    name: "Shortlisted",
    href: "/get-recommended-by-ai/",
    summary: "When your buyers ask ChatGPT, Claude or Perplexity who to hire, your name comes up. Articles, citations and LinkedIn, tracked every month.",
  },
  {
    id: "linkedin-authority",
    title: "Become the known name on LinkedIn",
    name: "LinkedIn Authority",
    href: "/linkedin-authority/",
    summary: "Posts your buyers read, a network made of buyers, and every person who engages followed up.",
  },
  {
    id: "outbound",
    title: "Book meetings with your buyers",
    name: "Outbound",
    href: "/outbound/",
    summary: "Targeted email and LinkedIn outreach to the buyers you pick, every reply handled for you.",
  },
  {
    id: "inbound-engine",
    title: "Turn your website into a lead source",
    name: "Inbound Engine",
    href: "/inbound-engine/",
    summary: "A homepage that converts, articles that rank and a tool on your site that collects leads.",
  },
];

export const PACKAGES: Package[] = [
  {
    id: "shortlisted",
    outcome: "shortlisted",
    name: "Shortlisted Full",
    pitch: "The full push to become the name AI recommends in your category.",
    items: [{ slot: "articles", qty: 2 }, { slot: "linkedin-posts" }, { slot: "citations" }, { slot: "ai-search" }],
    featured: true,
  },
  {
    id: "shortlisted-starter",
    outcome: "shortlisted",
    name: "Shortlisted Starter",
    pitch: "Everything Shortlisted does, at half the article volume.",
    items: [{ slot: "articles" }, { slot: "linkedin-posts" }, { slot: "citations" }, { slot: "ai-search" }],
  },
  {
    id: "linkedin-starter",
    outcome: "linkedin-authority",
    name: "LinkedIn Starter",
    pitch: "Great posts, seen by a network that is all buyers, and everyone who engages followed up.",
    items: [{ slot: "linkedin-posts" }, { slot: "network-growth" }, { slot: "post-engagers" }, { slot: "competitor-engagers" }],
  },
  {
    id: "linkedin-authority",
    outcome: "linkedin-authority",
    name: "LinkedIn Full",
    pitch: "Posts and a monthly video your buyers see, and every person who engages followed up.",
    items: [{ slot: "linkedin-posts" }, { slot: "network-growth" }, { slot: "post-engagers" }, { slot: "video" }],
    featured: true,
  },
  {
    id: "outbound-test",
    outcome: "outbound",
    name: "Test a market",
    pitch: "One market, worked by email and LinkedIn, a clear read on whether it bites.",
    items: [{ slot: "email-campaign" }, { slot: "buyer-list" }, { slot: "linkedin-outreach" }, { slot: "job-signals" }],
  },
  {
    id: "outbound-steady",
    outcome: "outbound",
    name: "Steady pipeline",
    pitch: "Email and LinkedIn working the same buyers, every month.",
    items: [{ slot: "email-campaign", qty: 2 }, { slot: "linkedin-outreach" }, { slot: "job-signals" }],
    featured: true,
  },
  {
    id: "inbound",
    outcome: "inbound-engine",
    name: "Inbound Full",
    pitch: "A site that ranks, converts and collects leads, with posts sending people to it.",
    items: [{ slot: "page-revamp" }, { slot: "articles" }, { slot: "lead-magnet-app" }, { slot: "linkedin-posts" }],
    featured: true,
  },
];

/** The homepage hybrid. Not tied to one outcome. */
export const HYBRID_PACKAGE = {
  id: "found-and-booked",
  name: "Found and Booked",
  pitch: "Get found by the buyers searching, and booked with the ones who are not searching yet.",
  items: [{ slot: "linkedin-posts" }, { slot: "articles" }, { slot: "email-campaign" }, { slot: "post-engagers" }] as PackageItem[],
};

/** Complex or high volume outbound. Priced as one plan, not built from services. Volumes are Claude's call 2026-10-30, Taha to veto. */
export const OUTBOUND_SPECIALIST = {
  id: "outbound-specialist",
  name: "Outbound Specialist",
  pitch: "For outbound that already works and needs more: several markets, constant tests, a list built per account.",
  launch: {
    price: 2500,
    label: "Launch month",
    items: ["Your buyers researched and lists built per account", "Emails written with you, campaigns live", "Tests set up from day one"],
  },
  monthly: [
    {
      id: "focused",
      label: "Focused",
      price: 2000,
      reach: "One market, worked deep",
      items: ["Up to 6,000 emails a month", "One market, lists built on buying signals", "2 new tests every month", "LinkedIn outreach to the same buyers", "Every reply handled, a report every week"],
    },
    {
      id: "scaled",
      label: "Scaled",
      price: 3000,
      reach: "Two to three markets in parallel",
      items: ["Up to 12,000 emails a month", "Two to three markets in parallel", "4 tests running every month", "Email and LinkedIn on every market", "Every reply handled, a report every week"],
    },
    {
      id: "full",
      label: "Full engine",
      price: 5000,
      reach: "High volume across several markets",
      items: ["Up to 25,000 emails a month", "Several markets at once", "A new angle tested every week", "Email, LinkedIn and direct mail to your top accounts", "Every reply handled, a report every week"],
    },
  ],
};

/** The main door on plan cards and the pricing page: book a call, we launch within 48 hours (Taha 2026-10-30). */
export const BOOK = {
  href: "/book-call/",
  label: "Book a call to get started",
};

// The free door is the first build (Taha 2026-12-16 and 2026-12-17, campaign-master direction-2026-12 DECISIONS #18 #33 #75):
// one finished thing made for the company, free, no clock, no card. The 2 free weeks are retired; never "trial" on a button.
// The name TRIAL is kept so every page that imports it follows. /trial/ (old links) shows the same free build page.
export const TRIAL = {
  href: "/free-build/",
  label: "Get your first build free",
  /** Nav button, where the full label does not fit. */
  short: "First build free",
  sub: "Tell us your site and what you want built. We make it and send it to you. No card.",
};

// ---------- helpers ----------

export function slotById(id: string): Slot {
  const s = SLOTS.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown slot: ${id}`);
  return s;
}

/** Slots you pay for when you hold n slots (every 4th is free). */
export function paidSlots(n: number): number {
  return n - Math.floor(n / FREE_EVERY);
}

export function freeSlots(n: number): number {
  return Math.floor(n / FREE_EVERY);
}

/** Monthly price for n slots, before pass-through costs. */
export function priceFor(n: number): number {
  return SLOT_PRICE * paidSlots(n);
}

/** How many more slots until the next free one (0 when the last slot added was free). */
export function slotsToNextFree(n: number): number {
  const r = n % FREE_EVERY;
  return r === 0 ? FREE_EVERY : FREE_EVERY - r;
}

/** The monthly line for qty units of a service, written out (no "times 2"). */
export function monthlyFor(id: string, qty = 1): string {
  const s = slotById(id);
  if (qty <= 1) return s.monthly;
  const n = (x: number) => (x * qty).toLocaleString("en-US");
  if (id === "email-campaign") return `${qty} targeted campaigns: ${n(1500)} emails a month to about ${n(750)} buyers you pick, 2 emails each, every reply handled and followed up`;
  if (id === "articles") return `A new in-depth article every week on your site, with interactive elements, custom images and GIFs, built on keyword research`;
  if (id === "video") return `${qty} videos a month, 10 to 12 minutes each: idea, script, editing and screen recording handled`;
  return `${s.monthly} (x${qty})`;
}

export function itemsSlotCount(items: PackageItem[]): number {
  return items.reduce((sum, it) => sum + slotById(it.slot).weight * (it.qty ?? 1), 0);
}

/** Monthly pass-through costs that are per month (per-target costs are shown separately). */
export function itemsPassThroughMonthly(items: PackageItem[]): number {
  return items.reduce((sum, it) => {
    const p = slotById(it.slot).passThrough;
    return p && p.unit === "month" ? sum + p.amount : sum;
  }, 0);
}

export function packageById(id: string): Package | undefined {
  const hit = PACKAGES.find((p) => p.id === id);
  if (hit) return hit;
  // The homepage hybrid is not in an outcome grid but must still preload in the builder and /trial.
  if (id === HYBRID_PACKAGE.id) return { ...HYBRID_PACKAGE, outcome: "outbound" } as Package;
  return undefined;
}

export function packagesFor(outcome: OutcomeId): Package[] {
  return PACKAGES.filter((p) => p.outcome === outcome);
}

export function outcomeById(id: OutcomeId): Outcome {
  return OUTCOMES.find((o) => o.id === id)!;
}

/** Deep link into the builder with a package preloaded. */
export function customiseHref(_packageId?: string): string {
  return "/pricing/";
}

/**
 * The main page each service lives on now. The 20 service pages are parked (Taha 2026-12-30, sprint-2027-01 S11): their
 * addresses forward with vercel.json, which scripts/check-site.cjs compares with this list. How to bring one back:
 * src/app/_parked/README.md.
 */
export const SERVICE_HOME: Record<string, string> = {
  "linkedin-posts": "/linkedin-authority/", "post-engagers": "/linkedin-authority/", "network-growth": "/linkedin-authority/", "competitor-engagers": "/linkedin-authority/",
  video: "/linkedin-authority/", "video-repurpose": "/linkedin-authority/", "smart-engagement": "/linkedin-authority/",
  articles: "/get-recommended-by-ai/#month", "ai-search": "/get-recommended-by-ai/#month", citations: "/get-recommended-by-ai/#month",
  "page-revamp": "/inbound-engine/#page", "lead-magnet-app": "/inbound-engine/#try", "lead-magnet-posts": "/inbound-engine/#post", "website-visitors": "/inbound-engine/",
  "email-campaign": "/outbound/", "buyer-list": "/outbound/", "linkedin-outreach": "/outbound/", "direct-mail": "/outbound/", "job-signals": "/outbound/", reactivation: "/outbound/",
};

export function slotHref(slotId: string): string {
  return SERVICE_HOME[slotId] ?? "/pricing/";
}

export function money(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}
