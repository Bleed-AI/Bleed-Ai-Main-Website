// The free first build: the words of /free-build/ and the ONE list of what we build for free, for the whole site.
// Rulings (campaign-master clients/bleedai/strategy/direction-2026-12/DECISIONS.md): #18 #33 the offer is the free build,
// "Get your first build free", never "2 free weeks" or "trial"; #75 (2026-12-17) the live site is revised in place.
// The list (Taha 2026-12-30, sprint-2027-01): 25 buyers, a page or a tool, an article, a post, who AI names plus an article.
// No em or en dashes anywhere in this file.

/** `film` came with the free starts of 2 January 2027 (S106). It is not in BUILDS, the list the older pages draw. */
export type BuildId = "outbound" | "inbound" | "article" | "linkedin" | "film" | "ai" | "any";

/**
 * `want` is what the form sends as build_wanted. Slack, the CRM and the first reply ("Got your ask on our site for ...")
 * print it as it is, so each one reads as a thing, never as "my" or "our".
 */
export const BUILDS: { id: BuildId; name: string; want: string; line: string }[] = [
  { id: "outbound", name: "25 buyers", want: "25 buyers for your company, why each one now, and three emails", line: "why each one now, and three emails" },
  { id: "inbound", name: "A page or a tool", want: "A page or a small tool that collects leads", line: "that collects leads for you" },
  { id: "article", name: "An article", want: "An article that answers one question buyers keep asking", line: "that answers one question buyers ask" },
  { id: "linkedin", name: "A LinkedIn post", want: "A LinkedIn post, written and designed", line: "written and designed, ready to publish" },
  { id: "ai", name: "Who AI names", want: "Who AI names when buyers ask, with an article for the biggest gap", line: "when buyers ask, plus an article" },
  { id: "any", name: "You choose for me", want: "Not sure, you pick", line: "we read your site and pick" },
];
const FILM: (typeof BUILDS)[number] = { id: "film", name: "An animated film", want: "One animated film, up to 90 seconds", line: "script, voice and pictures" };
export const buildById = (id: BuildId) => (id === "film" ? FILM : BUILDS.find((b) => b.id === id)!);

/** A page or a tool: the visitor can say which. The first is shown when they have not. */
export type InboundKind = "landing-page" | "calculator";
export const INBOUND_KINDS: { id: InboundKind; name: string; want: string }[] = [
  { id: "calculator", name: "A calculator", want: "A small calculator that collects leads" },
  { id: "landing-page", name: "A landing page", want: "A landing page that collects leads" },
];

/** Every word another page or an old link uses for a choice. Unknown words open the page as usual. */
const ALIAS: Record<string, { id: BuildId; kind?: InboundKind }> = {
  outbound: { id: "outbound" }, buyers: { id: "outbound" }, list: { id: "outbound" }, email: { id: "outbound" },
  inbound: { id: "inbound" }, "inbound-engine": { id: "inbound" },
  "landing-page": { id: "inbound", kind: "landing-page" }, page: { id: "inbound", kind: "landing-page" },
  calculator: { id: "inbound", kind: "calculator" }, tool: { id: "inbound", kind: "calculator" }, article: { id: "article" },
  linkedin: { id: "linkedin" }, authority: { id: "linkedin" }, "linkedin-authority": { id: "linkedin" }, post: { id: "linkedin" },
  film: { id: "film" }, "animated-film": { id: "film" }, video: { id: "film" },
  ai: { id: "ai" }, "ai-visibility": { id: "ai" }, "ai-search": { id: "ai" }, shortlisted: { id: "ai" },
  any: { id: "any" },
};

/** Something a visitor typed on another page, made safe to carry: one line, with emails, links and phone numbers taken out. */
export function cleanTyped(raw: string): string {
  return String(raw || "")
    .replace(/[\u0000-\u001f<>\ufffd]/g, " ")
    .replace(/\S+@\S+/g, " ")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, " ")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 600);
}

/**
 * THE address other pages use:  /free-build/?build=<id>#q=<typed text>
 *   freeBuildHref("ai", "best payroll software for restaurants")  ->  /free-build/?build=ai#q=best%20payroll...
 * The choice sits in the query, so analytics can count it. Typed text sits behind the #, which a browser never sends to a
 * server. It lands in the form's last field. Never put a name, an email or a company in here.
 *
 * Read as well, because pages and old links send them:  ?build=landing-page|calculator|article  ·  ?outcome=outbound (and the
 * older page names)  ·  ?want=linkedin  ·  typed text as ?q= or ?note=.
 */
export function freeBuildHref(build: string = "any", typed = ""): string {
  const q = cleanTyped(typed);
  return `/free-build/${build && build !== "any" ? `?build=${encodeURIComponent(build)}` : ""}${q ? `#q=${encodeURIComponent(q)}` : ""}`;
}

/** Runs in the <head> before analytics (layout.tsx): takes typed text out of the address and keeps it on this page only. */
export const TAKE_TYPED_TEXT = `(function(){try{var l=location;if(!/^\\/(free-build|trial)\\/?$/.test(l.pathname))return;var s=new URLSearchParams(l.search),h=new URLSearchParams(l.hash.slice(1));var t=h.get("q")||s.get("q")||s.get("note")||h.get("note");if(!t)return;window.__fbTyped=t;s.delete("q");s.delete("note");var q=s.toString();history.replaceState(history.state,"",l.pathname+(q?"?"+q:""))}catch(e){}})();`;

export interface FreeBuildVisit { id: BuildId | null; kind: InboundKind | null; typed: string }
export function readFreeBuild(search: string, hash: string, kept = ""): FreeBuildVisit {
  const s = new URLSearchParams(search), h = new URLSearchParams(hash.replace(/^#/, ""));
  const hit = ALIAS[(s.get("build") || s.get("want") || s.get("outcome") || "").toLowerCase()];
  return { id: hit?.id ?? null, kind: hit?.kind ?? null, typed: cleanTyped(kept || h.get("q") || s.get("q") || s.get("note") || "") };
}

/** How the typed text reads in the last field, for the choice it came with. */
export function typedAsNote(id: BuildId | null, typed: string): string {
  if (!typed) return "";
  if (id === "ai" || id === "article") return `The question my buyers ask: ${typed}`;
  if (id === "linkedin") return `Everyone in my market thinks: ${typed}`;
  return typed;
}

/** The one promise about time, the same words on every page. We answer within a working day, and the answer can be a kind no.
 *  Do not promise the day the piece lands until the reply itself names it and somebody covers Taha's days off (rest-of-site.md). */
export const REPLY_LINE = "You hear from us within one working day.";

export const FREE_BUILD_PAGE = {
  headline: "Get your first build",
  headlineEm: "free.",
  sub: `One finished thing for your company, before you pay us anything. ${REPLY_LINE}`,
  fields: {
    website: "Your website",
    want: "What should we make first?",
    name: "Your name",
    email: "Work email",
    note: "Anything we should know? (optional)",
  },
  submit: "Send it to the team",
  sending: "Sending",
  fit: "If we're not the right team for you, we'll tell you that instead.",
  after: ["We make it.", "You say what to change.", "If you liked it, we ask for a short review.", "Want more, we talk about a plan. If not, it's still yours."],
  doneTitle: "Got it. The team is on it.",
  doneBody: `${REPLY_LINE} `,
  doneNo: "Nothing by then? Check the email you typed, or send the form again.",
  doneCall: "Want to talk first? Book 15 minutes with Taha",
  // Must agree with /privacy-policy/ section 3 (it covers replies, and news of our work until you say stop).
  privacy: "We use your details to make your build and to stay in touch about it and our work. Tell us to stop any time.",
};
