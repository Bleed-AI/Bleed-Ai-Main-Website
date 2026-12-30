// The free first build: the words of /free-build/ and the ONE list of what we build for free, for the whole site.
// Rulings (campaign-master clients/bleedai/strategy/direction-2026-12/DECISIONS.md): #18 #33 the offer is the free build,
// "Get your first build free", never "2 free weeks" or "trial"; #75 (2026-12-17) the live site is revised in place.
// The list (Taha 2026-12-30, sprint-2027-01): 25 buyers, a page or a tool, a post, who AI names plus an article.
// No em or en dashes anywhere in this file.

export type BuildId = "outbound" | "inbound" | "linkedin" | "ai" | "any";

/**
 * `want` is what the form sends as build_wanted. Slack, the CRM and the first reply ("Got your ask on our site for ...")
 * print it as it is, so each one reads as a thing, never as "my" or "our".
 */
export const BUILDS: { id: BuildId; service: string; name: string; want: string; line: string }[] = [
  { id: "outbound", service: "Outbound", name: "25 buyers", want: "25 buyers who fit, with three emails written for them", line: "and three emails written for them" },
  { id: "inbound", service: "Inbound", name: "A page or a tool", want: "A landing page or a small tool that collects leads", line: "that collects leads for you" },
  { id: "linkedin", service: "Authority", name: "A LinkedIn post", want: "A LinkedIn post, written and designed", line: "written and designed, ready to publish" },
  { id: "ai", service: "AI visibility", name: "Who AI names", want: "Who AI names when buyers ask, with an article for the biggest gap", line: "and an article for the biggest gap" },
  { id: "any", service: "Not sure", name: "We pick", want: "Not sure, you pick", line: "we read your site and choose" },
];
export const buildById = (id: BuildId) => BUILDS.find((b) => b.id === id)!;

/** Every word another page or an old link may use for a choice. Unknown words open the page as usual. */
const ALIAS: Record<string, { id: BuildId; note?: string }> = {
  outbound: { id: "outbound" }, buyers: { id: "outbound" }, list: { id: "outbound" }, email: { id: "outbound" },
  inbound: { id: "inbound" }, "inbound-engine": { id: "inbound" }, page: { id: "inbound", note: "A landing page, please." }, "landing-page": { id: "inbound", note: "A landing page, please." },
  tool: { id: "inbound", note: "A small tool or calculator, please." }, calculator: { id: "inbound", note: "A small tool or calculator, please." },
  linkedin: { id: "linkedin" }, authority: { id: "linkedin" }, "linkedin-authority": { id: "linkedin" }, post: { id: "linkedin" },
  ai: { id: "ai" }, "ai-visibility": { id: "ai" }, "ai-search": { id: "ai" }, shortlisted: { id: "ai" }, article: { id: "ai", note: "An article, please." },
  any: { id: "any" },
};

/** A question somebody typed, made safe to carry: one line, short, and with emails, links and phone numbers taken out. */
export function cleanQuestion(raw: string): string {
  return String(raw || "")
    .replace(/[\u0000-\u001f<>]/g, " ")
    .replace(/\S+@\S+/g, " ")
    .replace(/(?:https?:\/\/|www\.)\S+/gi, " ")
    .replace(/\+?\d[\d\s().-]{6,}\d/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);
}

/**
 * The address that opens the free build page with a choice made and, if you have one, a typed question filled in.
 *   freeBuildHref("ai", "best payroll software for restaurants")  ->  /free-build/?build=ai#q=best%20payroll...
 * The choice sits in the query, so analytics can count it. The question sits behind the #, which a browser never sends to
 * a server, and the page takes it out of the address as soon as it has read it. Never put a name, an email or a company in here.
 */
export function freeBuildHref(build: BuildId | string = "any", question = ""): string {
  const q = cleanQuestion(question);
  return `/free-build/${build && build !== "any" ? `?build=${encodeURIComponent(build)}` : ""}${q ? `#q=${encodeURIComponent(q)}` : ""}`;
}

/** Reads that address. `outcome` is the older word the same links used. */
export function readFreeBuild(search: string, hash: string): { id: BuildId | null; note: string; question: string } {
  const s = new URLSearchParams(search), h = new URLSearchParams(hash.replace(/^#/, ""));
  const hit = ALIAS[(s.get("build") || s.get("outcome") || "").toLowerCase()];
  return { id: hit?.id ?? null, note: hit?.note ?? "", question: cleanQuestion(h.get("q") || s.get("q") || "") };
}

export const FREE_BUILD_PAGE = {
  headline: "Get your first build",
  headlineEm: "free.",
  sub: "One finished thing, made for your company, before you pay us anything.",
  pick: "Pick one and see it finished.",
  fields: {
    name: "Your name",
    email: "Work email",
    website: "Your website",
    want: "What should we build first?",
    note: "Anything we should know? (optional)",
  },
  formTitle: "Now one like it, for you.",
  submit: "Send it to the team",
  sending: "Sending",
  doneTitle: "Got it. The team is on it.",
  doneBody:
    "Taha or someone on the team writes back within one working day with what we will build for you and when. No reply by then? Check the email you typed, or send the form again.",
  replyLine: "A person on the team writes back within one working day to say what we will build and when it lands.",
  doneCall: "Want to talk first? Book 15 minutes with Taha",
  privacy: "We use your details only to make your build and talk to you about it.",
  afterTitle: "What happens after you send it",
  after: [
    { name: "We build it", body: "One finished thing, made for your company, sent to you." },
    { name: "Changes if you want them", body: "Reply with what you'd change and we change it. No call needed." },
    { name: "Then one ask", body: "If you liked it, we ask you for a short review." },
    { name: "Then you decide", body: "Want it every month? We talk about a plan. Either way the build is yours." },
  ],
};
