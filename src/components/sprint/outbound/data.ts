import { freeBuildHref, buildById } from "@/lib/free-build";

// Every word and number on /outbound/ that carries a claim, in one place.
// Sources: campaign-master clients/bleedai/strategy/sprint-2027-01/pages/outbound.md section 5. No em or en dashes in this file.

/** The free build form, opened on the outbound choice (lib/free-build.ts reads it). */
export const ASK = { href: freeBuildHref(buildById("outbound").id), label: "Show me 25 buyers for my company" };
export const CALL = { href: "/book-call/", label: "or book a strategy call" };
export const INFRA = "https://infra.bleedai.com/";
export const PENN = "https://penn.bleedai.com/";
export const ARTICLE = "/blog/what-people-reply-to-cold-emails/";
export const LENGTH_ARTICLE = "/blog/cold-email-length-microsoft-spam/";

/* ------------------------------------------------------------------ one company, followed (all made up, labelled Example) */
export type Fact = { tag: string; fact: string; from: string; line: string; dull: string };
export type Company = {
  id: string; name: string; what: string; place: string; bait: string; out?: boolean;
  to?: string; subject?: string; facts?: Fact[];
};
const DULL = [
  "Hi there,",
  "I hope this email finds you well.",
  "I know hiring can be a challenge for companies like yours.",
  "We are a leading provider of staffing solutions.",
  "Do you have 15 minutes this week for a quick call?",
];
export const COMPANIES: Company[] = [
  {
    id: "brindle", name: "Brindlewood Pet Food", what: "Makes it, packs it, ships it", place: "Columbus, 140 people", bait: "11 warehouse jobs open",
    to: "Dana Whitlock", subject: "night shift, Grove City",
    facts: [
      { tag: "Who", fact: "Dana Whitlock runs operations.", from: "Quoted in the local paper. Two databases had nobody.", line: "Dana,", dull: DULL[0] },
      { tag: "Why now", fact: "11 night shift ads in nine days, all for a second site.", from: "Their careers page", line: "Eleven night shift jobs went up for Grove City in nine days.", dull: DULL[1] },
      { tag: "The pain", fact: "The first site's ads stayed up for four months.", from: "Old copies of the same page", line: "Your first site took about four months to fill, going by the old ads, and peak season is closer than that.", dull: DULL[2] },
      { tag: "Why you", fact: "You staffed two pet food warehouses in Ohio.", from: "Your own client list", line: "We staffed two pet food warehouses in Ohio last year, nights included.", dull: DULL[3] },
      { tag: "The easy yes", fact: "You have a week by week plan, ready to send.", from: "Your own files", line: "Want the plan we used there? I can walk you through it on Thursday.", dull: DULL[4] },
    ],
  },
  {
    id: "quillan", name: "Quillan Outdoor", what: "Tents and camping gear, online", place: "Reno, 90 people", bait: "Took on a second warehouse",
    to: "Marcus Oyelaran", subject: "two buildings, one peak season",
    facts: [
      { tag: "Who", fact: "Marcus Oyelaran, five weeks into running fulfilment.", from: "LinkedIn. One database still lists the person before.", line: "Marcus,", dull: DULL[0] },
      { tag: "Why now", fact: "They took over a building in Sparks in June and kept Reno.", from: "The town's business news", line: "You're running Sparks and Reno at the same time now, right before peak.", dull: DULL[1] },
      { tag: "The pain", fact: "Seven reviews since September mention late parcels.", from: "Public reviews", line: "My guess is picking is the tight spot, more than space.", dull: DULL[2] },
      { tag: "Why you", fact: "You have 60 trained pickers around Reno.", from: "Your own roster", line: "We have 60 trained pickers within twenty minutes of both buildings.", dull: DULL[3] },
      { tag: "The easy yes", fact: "Twelve of them are free on Monday.", from: "Your own roster", line: "Should I send you the twelve who could start Monday?", dull: DULL[4] },
    ],
  },
  { id: "gantry", name: "Gantry Street Logistics", what: "Storage and trucking", place: "Dayton, 210 people", bait: "22 warehouse jobs open", out: true },
];

/* ------------------------------------------------------------------ what really comes back (final.json, 23 Dec 2026) */
export type Kind = "away" | "gone" | "machine" | "no" | "stop" | "other" | "yes";
export const PILE: { k: Kind; n: number; label: string; short: string; said?: string; note: string }[] = [
  { k: "away", n: 1576, label: "Away, back later", short: "Away", said: "I am beginning a lengthy homicide trial on Monday", note: "We note the date and write once when they're back." },
  { k: "gone", n: 773, label: "Left the company", short: "Left", said: "I retired seven years ago. Please take me off your email list.", note: "686 of these notes named another address. That's the one to write to." },
  { k: "machine", n: 288, label: "Help desks and other machines", short: "Machines", note: "We stop writing there and look for a person." },
  { k: "no", n: 439, label: "No", short: "No", note: "More than half of them said thanks. We say thanks back, and stop." },
  { k: "stop", n: 215, label: "Take me off your list", short: "Stop", note: "Off every list, the same day." },
  { k: "other", n: 208, label: "A question, passed on, or no idea", short: "Other", said: "7", note: "The whole reply, from a founder. We filed it under no idea. Real questions get an answer in two lines." },
  { k: "yes", n: 343, label: "Yes, show me", short: "Yes", said: "sure lets see it im not paying for anything", note: "They get the thing they said yes to first. Then we ask for the call." },
];
export const TOTAL = 3842, PEOPLE = 1205, YES = 343;

/* ------------------------------------------------------------------ results, good and bad */
export const RESULTS = [
  { who: "A software company offering a free trial", when: "March and April", sent: 11436, hit: 529, big: "529", unit: "interested", line: "About one in 22.", shot: "/images/sprint-home/campaign-numbers.webp" },
  { who: "A company that runs a conference", when: "December 2025", sent: 17181, hit: 102, big: "102", unit: "interested", line: "About one in 170.", shot: "" },
  { who: "A video studio writing to founders", when: "April 2026", sent: 423, hit: 33, big: "33", unit: "interested", line: "A small list. 48 of them wrote back, 11.3%.", shot: "" },
  { who: "Software companies that had just raised money", when: "mid 2026", sent: 1457, hit: 0, big: "0", unit: "interested", line: "Not one. Our guess is everybody else had the same idea that week.", shot: "", bad: true },
];

/* ------------------------------------------------------------------ questions */
export const QUESTIONS = [
  { q: "We already run Apollo or Clay. What would you add?", text: "Keep it, we'll happily start from its list. A tool gives you names. Somebody still has to throw out the wrong ones, find the people it missed, write, and answer what comes back. That's us." },
  { q: "How many meetings do you promise?", text: "None, and be careful with anyone who does before they've seen your market. If yours doesn't bite, we change the market or the offer, or move the work to something else at the same price." },
  { q: "My industry is small and everybody knows me. Will this annoy people?", text: "You see the names before anything goes out, so you can take anyone off. Each person gets one email and one follow-up, never from your own domain. Whoever says stop is off every list the same day." },
  { q: "Is it AI that writes to my buyers?", text: "AI does the drafting and the counting. You approve every email before the first one goes out, and it goes in the name of someone on your team. You choose if replies wait for your yes too." },
  { q: "Who answers on LinkedIn?", text: "You do, from your own profile, and we tell you who wrote. Penn, our AI agent, answers email." },
];
