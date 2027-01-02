// The free starts and the questions that go with each. One place for the words of /free-build/ (Taha 2 January 2027, campaign-master
// sprint-2027-01 DECISIONS S100, S105, S106). Keys are the ids of src/lib/free-build.ts, so every link on the site keeps working.
// `want` is what the form sends as build_wanted: Slack, the CRM and the first reply print it ("Got your ask on our site for ..."), so it reads as a thing.
// "What's in it" follows research/D-service-truth.md. Nothing here promises a result or a day of delivery. No em or en dashes.
import { INBOUND_KINDS, type BuildId, type InboundKind } from "@/lib/free-build";

export type StartId = "outbound" | "inbound" | "linkedin" | "film" | "ai" | "any";
export type Q = {
  k: string; ask: string; hint?: string;
  /** taps; `many` lets somebody press several */ taps: string[]; many?: boolean;
  /** own words, beside the taps */ own?: string; /** the line in the note we receive */ note: string;
  /** the label on their own card */ card: string;
};
export type Start = { id: StartId; name: string; /** short, for tabs and their card */ tag: string; line: string; want: string; title: string; qs: Q[]; gets: string[]; not: string[] };

const LATER = "I’ll tell you on a call";
export const STARTS: Start[] = [
  { id: "outbound", tag: "Outbound campaign", name: "An outbound campaign", line: "Up to 1,500 people, if your company fits", want: "A free outbound campaign, up to 1,500 people", title: "Your free outbound campaign.",
    qs: [
      { k: "who", ask: "Who do you want to reach?", hint: "Press as many as you like.", taps: ["Owners and founders", "Operations", "Finance", "HR", "IT", "Sales and marketing"], many: true, own: "Or in your words: plant managers at food factories", note: "Wants to reach", card: "To" },
      { k: "worth", ask: "What’s one new customer worth to you in a year?", hint: "A rough guess is fine.", taps: ["Under $2,000", "$2,000 to $10,000", "$10,000 to $50,000", "More than $50,000"], note: "One new customer is worth (a year)", card: "Worth" },
      { k: "before", ask: "Have you emailed strangers before?", taps: ["Never", "Yes, and it got us calls", "Yes, and nothing came back", "Yes, and we landed in spam"], note: "Emailed strangers before", card: "Before" },
    ],
    gets: ["We find up to 1,500 people who fit", "We write the emails, you say yes first", "We send from new domains, never from yours", "Interested people land in a Slack channel with you"],
    not: ["LinkedIn messages", "A promised number of calls"] },
  { id: "inbound", tag: "App or landing page", name: "A lead magnet app or a landing page", line: "Collects leads while you sleep", want: "A lead magnet app or a landing page", title: "Your free lead magnet app.",
    qs: [
      { k: "kind", ask: "Which one?", taps: ["A small app", "A landing page", "You choose"], note: "Wants", card: "What" },
      { k: "asked", ask: "What do buyers always ask you?", hint: "The best ones answer exactly that.", taps: ["What does it cost?", "How long does it take?", "Is it right for us?", "What could go wrong?"], own: "Or the one you’ve answered a hundred times", note: "Buyers always ask", card: "They ask" },
      { k: "leads", ask: "Where should the leads go?", taps: ["My inbox", "A Slack channel", "My newsletter list", "Not sure yet"], note: "Leads should go to", card: "Leads go to" },
    ],
    gets: ["One app or one page, built for your company", "Made around the question your buyers ask", "A form that collects the lead", "Yours to keep"],
    not: ["A whole new website", "Ads that bring people to it"] },
  { id: "linkedin", tag: "Week of LinkedIn", name: "A week of LinkedIn", line: "Written, designed, ready for your yes", want: "A free week of LinkedIn", title: "Your free week of LinkedIn.",
    qs: [
      { k: "whose", ask: "Whose profile is it for?", taps: ["Mine", "Our company page", "Both", "Somebody else on the team"], note: "Profile", card: "Profile" },
      { k: "wrong", ask: "What does your market get wrong?", hint: "One sentence is enough. It becomes the first post.", taps: ["They think cheap is cheaper", "They wait too long", "They think they can do it themselves"], own: "Everyone in my market thinks...", note: "What the market gets wrong", card: "First post" },
    ],
    gets: ["Three posts in your words", "A picture or slides where it helps", "You change what you like", "Yours to post"],
    not: ["Comments and connection requests", "More weeks after this one"] },
  { id: "film", tag: "Animated film", name: "One animated film", line: "Up to 90 seconds, no camera", want: "One animated film, up to 90 seconds", title: "Your free animated film.",
    qs: [
      { k: "about", ask: "What should it explain?", taps: ["What we do", "A mistake buyers make", "Why we cost what we cost", "You choose"], own: "Or in your words", note: "The film should explain", card: "About" },
      { k: "where", ask: "Where will people see it?", taps: ["LinkedIn", "Our website", "In our emails", "Everywhere"], many: true, note: "Will be shown on", card: "Seen on" },
    ],
    gets: ["The script, for your yes", "Drawn, animated and voiced", "Up to 90 seconds, yours to keep"],
    not: ["Filming you or your product", "More than one film"] },
  { id: "ai", tag: "Who AI names", name: "Who AI names instead of you", line: "And an article to change that", want: "Who AI names when buyers ask, with an article for the biggest gap", title: "See who AI names instead of you.",
    qs: [
      { k: "question", ask: "What would a buyer ask ChatGPT?", hint: "Type it the way they’d say it.", taps: ["You choose the question"], own: "Who’s good at... for a small company?", note: "The question buyers ask", card: "They ask" },
      { k: "rival", ask: "Who do you expect to see there?", hint: "A rival you keep meeting.", taps: ["No idea", LATER], own: "Their name", note: "Expects AI to name", card: "Your bet" },
    ],
    gets: ["We ask ChatGPT, Claude, Perplexity and Google", "You see who they name, and who they read", "One article for the biggest gap, for your site"],
    not: ["A promise that AI names you next week", "A new check every month"] },
  { id: "any", tag: "You choose", name: "You choose for me", line: "We read your site and pick", want: "Not sure, you pick", title: "Pick one. We make it free.",
    qs: [
      { k: "most", ask: "What would help you most right now?", taps: ["More calls with buyers", "People finding us by themselves", "Being known in our market", "I honestly don’t know"], note: "Would help most", card: "Needs" },
      { k: "last", ask: "Where did your last customers come from?", taps: ["People who know us", "Our website", "LinkedIn", "Cold emails or calls", "Ads"], many: true, note: "Last customers came from", card: "Last ones" },
    ],
    gets: ["We read your site", "We pick the one that helps you soonest", "We tell you why"],
    not: ["A sales call first"] },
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
export const cleanHost = (site: string) => site.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[/?#].*$/, "").toLowerCase();
