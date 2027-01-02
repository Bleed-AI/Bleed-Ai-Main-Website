// The free starts and the questions that go with each. One place for the words of /free-build/ (Taha 2 January 2027, campaign-master
// sprint-2027-01 DECISIONS S100, S105, S106; FIX-ROUND-1.md). Keys are the ids of src/lib/free-build.ts, so every link on the site keeps working.
// WHAT A START HOLDS comes from ../offers.ts (HOLDS), the one list every page says. Never add a promise here.
// `want` is what the form sends as build_wanted: Slack, the CRM and the first reply print it ("Got your ask on our site for ..."), so it reads as a thing.
// The two mails are examples of our answer; names in them are made up. No em or en dashes.
import { INBOUND_KINDS, type BuildId, type InboundKind } from "@/lib/free-build";
import { HOLDS } from "../offers";

export type StartId = "outbound" | "inbound" | "linkedin" | "film" | "ai" | "any";
export type Q = {
  k: string; ask: string; hint?: string;
  /** taps; `many` lets somebody press several */ taps: string[]; many?: boolean;
  /** own words, beside the taps */ own?: string; /** the line in the note we receive */ note: string;
  /** the label on their own card */ card: string;
};
export type Start = {
  id: StartId; name: string; /** short, for tiles, tabs and their card */ tag: string; line: string; want: string; title: string; /** the button that goes back to the form */ go: string;
  qs: Q[]; gets: readonly string[]; not: readonly string[]; /** under what they get */ plus?: string;
  mail: { subject: string; to: string; yes: string[]; no: string[] };
  /** the third thing that happens after sending */ then: [string, string];
};

const LATER = "I’ll tell you on a call";
const MADE: [string, string] = ["We make it", "and you say what to change."];
export const STARTS: Start[] = [
  { id: "outbound", tag: "Outbound campaign", name: "An outbound campaign", line: "By email, to up to 1,500 people, if your company fits.", want: "A free outbound campaign, up to 1,500 people", title: "Your free outbound campaign.", go: "Start my free campaign",
    qs: [
      { k: "who", ask: "Who do you want to reach?", hint: "Press as many as you like.", taps: ["Owners and founders", "Operations", "Finance", "HR", "IT", "Sales and marketing"], many: true, own: "Or in your words: plant managers at food factories", note: "Wants to reach", card: "To" },
      { k: "worth", ask: "What’s one new customer worth to you in a year?", hint: "We ask so we can tell you if cold email can pay off for you. A guess is fine.", taps: ["Under $2,000", "$2,000 to $10,000", "$10,000 to $50,000", "More than $50,000"], note: "One new customer is worth (a year)", card: "Worth" },
      { k: "before", ask: "Have you emailed strangers before?", taps: ["Never", "Yes, and it got us calls", "Yes, and nothing came back", "Yes, and we landed in spam"], note: "Emailed strangers before", card: "Before" },
    ],
    gets: HOLDS.outbound.gets, not: HOLDS.outbound.not, plus: `${HOLDS.outbound.usual.replace(/\.$/, "")}, no promise. ${HOLDS.outbound.start}`,
    mail: { subject: "your free campaign", to: "Dana", yes: ["I read your site. This fits.", "These are the first five companies we’d write to. Is there anybody you’d take off?"], no: ["I read your site. I wouldn’t do a campaign for you. Your buyers find you by searching, so cold email would waste your time.", "An article would help more. Want that instead?"] },
    then: ["You say yes to the words, we send", "Emails start in about two weeks, once the new inboxes are warm. Our usual is 5 to 8 interested people out of 1,500, no promise."] },
  { id: "inbound", tag: "App or landing page", name: "An app that collects leads", line: "An app that collects leads, or a landing page. Yours to keep.", want: "A small app that collects leads, or a landing page", title: "Your free app that collects leads.", go: "Get my free app",
    qs: [
      { k: "kind", ask: "Which one?", hint: "An app answers one question for your buyers. A page explains one offer.", taps: ["A small app", "A landing page", "You choose"], note: "Wants", card: "What" },
      { k: "asked", ask: "What do buyers always ask you?", hint: "The best ones answer exactly that.", taps: ["What does it cost?", "How long does it take?", "Is it right for us?", "What could go wrong?"], own: "The one you answer every week", note: "Buyers always ask", card: "They ask" },
      { k: "leads", ask: "Where should the names go?", taps: ["My inbox", "A Slack channel", "Not sure yet"], note: "Leads should go to", card: "Names go to" },
    ],
    gets: HOLDS.inbound.gets, not: HOLDS.inbound.not, plus: "Rather have a landing page? Same start, you pick it in the form.",
    mail: { subject: "your free app", to: "Tom", yes: ["I read your site. This fits.", "Your buyers keep asking how long it takes, so the app tells them in one minute. Is that the question you hear most?"], no: ["I read your site. I wouldn’t make an app for you yet. Hardly anybody visits the page it would sit on.", "Writing to buyers first would help more. Want that instead?"] },
    then: MADE },
  { id: "linkedin", tag: "Week of LinkedIn", name: "A week of LinkedIn", line: "Three posts and five comments, ready for your yes.", want: "A free week of LinkedIn", title: "Your free week of LinkedIn.", go: "Get my free week",
    qs: [
      { k: "whose", ask: "Whose profile is it for?", taps: ["Mine", "Our company page", "Both", "Somebody else on the team"], note: "Profile", card: "Profile" },
      { k: "wrong", ask: "What does your market get wrong?", hint: "Say it roughly. We ask you about it before we write a word.", taps: ["They think cheap is cheaper", "They wait too long", "They think they can do it themselves"], own: "Everyone in my market thinks...", note: "What the market gets wrong", card: "You said" },
    ],
    gets: HOLDS.authority.gets, not: HOLDS.authority.not,
    mail: { subject: "your free week of LinkedIn", to: "Signe", yes: ["I read your site and your last ten posts. This fits.", "I’d open with the client you turned down in October. How did that one end?"], no: ["I read your site. I wouldn’t start on LinkedIn. Your buyers run kitchens, and they’re not on it.", "Writing to them by email would reach more of them. Want that instead?"] },
    then: ["We write it", "and nothing goes out before your yes."] },
  { id: "film", tag: "Animated film", name: "One animated film", line: "Up to 90 seconds, and the post that goes with it. No camera.", want: "One animated film, up to 90 seconds", title: "Your free animated film.", go: "Get my free film",
    qs: [
      { k: "about", ask: "What should it explain?", taps: ["What we do", "A mistake buyers make", "Why we cost what we cost", "You choose"], own: "Or in your words", note: "The film should explain", card: "About" },
      { k: "where", ask: "Where will people see it?", hint: "Press as many as you like.", taps: ["LinkedIn", "Our website", "In our emails", "Everywhere"], many: true, note: "Will be shown on", card: "Seen on" },
    ],
    gets: HOLDS.film.gets, not: HOLDS.film.not,
    mail: { subject: "your free film", to: "Ines", yes: ["I read your site. This fits.", "I’d show the one mistake people make before they call you. You see the script first. Shall I write it?"], no: ["I read your site. I wouldn’t make a film for you. What you sell needs a page to explain, not a minute.", "An article would do it better. Want that instead?"] },
    then: ["You say yes to the script", "then we draw it, and you say what to change."] },
  { id: "ai", tag: "Who AI names", name: "Who AI names instead of you", line: "Free, with an article for the biggest gap.", want: "Who AI names when buyers ask, with an article for the biggest gap", title: "See who AI names instead of you.", go: "Show me who AI names",
    qs: [
      { k: "question", ask: "What would a buyer ask ChatGPT?", hint: "Type it the way they’d say it.", taps: ["You choose the question"], own: "Who’s good at... for a small company?", note: "The question buyers ask", card: "They ask" },
      { k: "rival", ask: "Who do you expect to see there?", hint: "A rival you keep meeting.", taps: ["No idea", LATER], own: "Their name", note: "Expects AI to name", card: "Your bet" },
    ],
    gets: ["We ask ChatGPT, Claude, Perplexity and Google", "You see who they name, and who they read", "One article for the biggest gap, for your site"],
    not: ["A promise that AI names you next week", "A new check every month"],
    mail: { subject: "who AI names", to: "Priya", yes: ["I read your site. This fits.", "I’d ask it the way your buyers do: “who can run payroll for 30 people in two countries?” Would they say it like that?"], no: ["I read your site. I wouldn’t start here. People ask a friend for what you sell, they don’t ask ChatGPT yet.", "Writing to buyers would do more. Want that instead?"] },
    then: ["We count, then we write", "You get the names first and the article after. You say what to change."] },
  { id: "any", tag: "You choose for me", name: "You choose for me", line: "We read your site and pick the one that helps you soonest.", want: "Not sure, you pick", title: "We pick one for you. Free.", go: "Let them choose for me",
    qs: [
      { k: "most", ask: "What would help you most right now?", taps: ["More calls with buyers", "People finding us by themselves", "Being known in our market", "I honestly don’t know"], note: "Would help most", card: "Needs" },
      { k: "last", ask: "Where did your last customers come from?", hint: "Press as many as you like.", taps: ["People who know us", "Our website", "LinkedIn", "Cold emails or calls", "Ads"], many: true, note: "Last customers came from", card: "Last ones" },
    ],
    gets: ["We read your site", "We pick the one that helps you soonest", "We tell you why"],
    not: ["A sales call first"],
    mail: { subject: "your free start", to: "Dana", yes: ["I read your site. I’d start with a week of LinkedIn.", "You have the stories and nobody has heard them yet. Shall we?"], no: ["I read your site. I don’t think we’re the right team for you. You sell to families, and everything we do is for companies that sell to companies.", "I didn’t want to waste your time finding that out on a call."] },
    then: MADE },
];
export const startById = (id: StartId) => STARTS.find((s) => s.id === id)!;
/** The start a link opens with. An article asked for by itself is part of the AI start. */
export const fromBuild = (id: BuildId): StartId => (id === "article" ? "ai" : id);
export const KIND_TAP: Record<InboundKind, string> = { calculator: "A small app", "landing-page": "A landing page" };
/** build_wanted, as exact as we know it. */
export function wantOf(s: Start, kind: string | undefined, article: boolean) {
  if (s.id === "ai" && article) return "An article that answers one question buyers keep asking";
  if (s.id !== "inbound") return s.want;
  return kind === "A small app" ? "A small app that collects leads" : kind === "A landing page" ? INBOUND_KINDS.find((k) => k.id === "landing-page")!.want : s.want;
}
/** brindlewood-pet.com becomes "Brindlewood Pet": a first guess for the company name, theirs to change. */
export function guessCompany(site: string) {
  const host = site.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#:]/)[0];
  const n = host.split(".")[0] || ""; return n.length < 2 || !host.includes(".") ? "" : n.length < 4 ? n.toUpperCase() : n.split(/[-_]/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}
/** The address of a page somebody else made the mistake in: an email address holds a website after the @, unless it is a mailbox anybody can have. */
const ANYBODY = /^(gmail|googlemail|outlook|hotmail|live|msn|yahoo|ymail|icloud|me|mac|aol|proton|protonmail|gmx|web|mail|zoho|yandex|fastmail)\./;
export const isSite = (site: string) => !/[\s@]/.test(site.trim()) && /^[^\s@.]+(\.[^\s@.]+)*\.[^\s@.\d]{2,}$/u.test(cleanHost(site));
export function siteFromMail(typed: string) { const d = typed.includes("@") ? cleanHost(typed.split("@").pop() || "") : ""; return d && isSite(d) && !ANYBODY.test(d) ? d : ""; }
export const cleanHost = (site: string) => site.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[/?#].*$/, "").toLowerCase();
