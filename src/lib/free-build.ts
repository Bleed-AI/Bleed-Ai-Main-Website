import { SLOTS } from "@/lib/slots";

// The words of the free build page, plus the helpers that read a link into it (?for=, ?services=, ?outcome=).

export const FREE_BUILD_PAGE = {
  headline: "Get your first build",
  headlineEm: "free.",
  sub: "Tell us four things. We make one finished piece of work for your company and send it to you. No card, nothing to pay.",
  fields: {
    name: "Your name",
    email: "Work email",
    website: "Your website",
    want: "What should we build first? Pick one.",
    note: "Anything we should know? (optional)",
  },
  wants: [
    "Who ChatGPT names for my buyers, and an article aimed at the biggest gap",
    "An article for our site",
    "A LinkedIn post with a short video",
    "A first list of 50 buyers with two emails",
    "A competitor gap report",
    "Not sure, you pick",
  ],
  submit: "Send it to the team",
  sending: "Sending",
  doneTitle: "Got it. The team is on it.",
  doneBody:
    "Within one working day Taha or someone on the team writes back, confirms your piece and tells you the day it lands.",
  replyLine: "Within one working day a person writes back, confirms your piece and tells you the day it lands.",
  doneCall: "Want to talk too? Book 15 minutes with Taha",
  privacy: "We use your details only to make your build and talk to you about it. Nothing is posted or sent in your name.",
  afterTitle: "What happens after you send it",
  after: [
    { name: "We build it", body: "One finished thing, made for your company, on the day we told you in that first email." },
    { name: "Changes if you want them", body: "Reply with what you'd change and we change it. No call needed." },
    { name: "Then one ask", body: "If you liked it, we ask you for a short review." },
    { name: "Then you decide", body: "Want another? Tell us what to build next. Want it every month, we talk about a plan. Either way the build is yours." },
  ],
};

const W = FREE_BUILD_PAGE.wants;
const BY_SERVICE: Record<string, string> = {
  "ai-search": W[0],
  citations: W[0],
  articles: W[1],
  "linkedin-posts": W[2],
  "lead-magnet-posts": W[2],
  video: W[2],
  "video-repurpose": W[2],
};
const BY_OUTCOME: Record<string, string> = {
  shortlisted: W[0],
  "inbound-engine": W[1],
  "linkedin-authority": W[2],
  outbound: W[3],
};

export type LinkPick = {
  /** Company name to write on the ticket. */
  company: string;
  /** One of the six choices, or empty. */
  want: string;
  /** Text to start the note with. The visitor sees it and can change it. */
  note: string;
  /** Came from an outbound page: show the line about the list. */
  outbound: boolean;
};

/** Up to 60 characters, cut between words when there is a space to cut at. */
function clip(raw: string): string {
  const v = raw.replace(/\s+/g, " ").trim();
  if (v.length <= 60) return v;
  const cut = v.slice(0, 60);
  return v[60] === " " || !cut.includes(" ") ? cut.trim() : cut.slice(0, cut.lastIndexOf(" "));
}

/** Reads ?for=Company, ?services=articles:1 and ?outcome=outbound. Unknown values are ignored. */
export function readLink(search: string): LinkPick {
  const q = new URLSearchParams(search);
  const company = clip(q.get("for") ?? "");
  const outcome = q.get("outcome") ?? "";
  const id = (q.get("services") ?? "").split(",").map((p) => p.split(":")[0]).find((x) => SLOTS.some((s) => s.id === x));
  const service = SLOTS.find((s) => s.id === id);
  const outbound = outcome === "outbound" || service?.theme === "outbound";

  if (outbound) return { company, want: W[3], note: "Please put me on the outbound list.", outbound };
  if (service) {
    const want = BY_SERVICE[service.id];
    return { company, want: want ?? W[5], note: want ? "" : `I was looking at: ${service.name}.`, outbound };
  }
  return { company, want: (Object.hasOwn(BY_OUTCOME, outcome) && BY_OUTCOME[outcome]) || "", note: "", outbound };
}

/** "https://www.acme.com/about" becomes "acme.com". */
export function siteName(typed: string): string {
  return typed.trim().replace(/^[a-z]+:\/\//i, "").replace(/^www\./i, "").split(/[/?#\s]/)[0].slice(0, 60);
}
