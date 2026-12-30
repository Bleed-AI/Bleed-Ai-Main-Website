/** The words inside the exhibits. Two kinds, never mixed: REAL (ours, with its source) and EXAMPLE (made up, says "Example" on screen).
 *  No em or en dashes. Example people never get the trade or the town of a client.
 *  The example story is the one on /outbound/ (components/sprint/outbound/data.ts): Leo runs a warehouse staffing firm, Dana runs operations at a pet food maker. */
import type { ReactNode } from "react";

/* ---------------------------------------------------------------- email (EXAMPLE) */
export type Mail = { from: string; addr?: string; to?: string; when: string; tone?: string; photo?: string; body: ReactNode[]; file?: { name: string; size: string }; invite?: { month: string; day: string; title: string; when: string; state: string }; folded?: boolean };
export const LEO = { from: "Leo Marsh", addr: "leo@harrowlanestaffing.com", tone: "#1F4E5F" }, DANA = { from: "Dana Whitlock", addr: "dana@brindlewoodpet.com", tone: "#8A4B2A" };
export const DANA_THREAD: Mail[] = [
  { ...LEO, to: "dana", when: "Tue, Jan 12, 9:04 AM", body: ["Dana,", "Eleven night shift jobs went up for Grove City in nine days. Your first site took about four months to fill, going by the old ads, and peak season is closer than that.", "We staffed two pet food warehouses in Ohio last year, nights included. Want the plan we used there?", "Leo"] },
  { ...DANA, to: "leo", when: "Tue, Jan 12, 11:26 AM", body: ["Sure, send it. How fast could you fill the first twelve?", "Thursday after 2 works if it's easier to talk."] },
  { ...LEO, to: "dana", when: "Tue, Jan 12, 11:41 AM", body: ["Hi Dana, here it is, week by week. Your question is on page 2: twelve people inside two weeks, nights first.", "Thursday at 2:30 then. The invite is on its way.", "Leo"], file: { name: "Night shift plan, Grove City.pdf", size: "2 pages" }, invite: { month: "Jan", day: "14", title: "Dana and Leo: night shift, Grove City", when: "Thu, Jan 14, 2:30 to 2:50 PM", state: "Dana accepted" } },
];
export const DANA_SUBJECT = "night shift, Grove City";

export type Row = { from: string; subject: string; say: string; when: string; label?: string; unread?: boolean; star?: boolean };
/** Leo's inbox: what comes back in a day. A yes, a question, a "not now", an out of office, a "wrong person", a no. Labels say what Penn did. */
export const ROWS: Row[] = [
  { from: "Dana Whitlock", subject: "Re: night shift, Grove City", say: "Sure, send it. How fast could you fill the first twelve?", when: "11:26 AM", label: "Call agreed", star: true },
  { from: "Marcus Oyelaran", subject: "Re: two buildings, one peak season", say: "Twelve on Monday? Go on then, who are they?", when: "10:52 AM", label: "Answered", unread: true },
  { from: "Priya Nair", subject: "Re: your Saturday crew", say: "Not now, we're moving buildings. Try me in March.", when: "10:15 AM", label: "Write in March" },
  { from: "Elena Ortiz", subject: "Re: the 6 AM trucks", say: "You want Sam for this, I've copied him in.", when: "9:48 AM", label: "Wrote to Sam", unread: true },
  { from: "Tom Ferris", subject: "Automatic reply: second dock", say: "I'm away until 19 January with no email.", when: "9:31 AM", label: "Wait for the 19th" },
  { from: "Wade Lindqvist", subject: "Re: pickers for peak", say: "We're set, thanks. Good email though.", when: "9:12 AM", label: "Thanked, stopped" },
];

/* ---------------------------------------------------------------- LinkedIn (REAL: posted 23 Dec 2026, 14:30 UTC, on Taha's profile; campaign-master content/posts/2026-12-24-who-ai-names-pt-software/post.md) */
export const PT_POST = ["ChatGPT's search pulled up one company's articles while answering buyers.", "Then it named other companies, and never that one.", "I asked ChatGPT, Claude, Perplexity and Google's AI the 4 questions a physical therapy clinic owner asks when picking software. Twice, three days apart. 32 answers."];
/** The chart in that post. Counts: counts.json next to it. None of these companies paid us and none is a client. */
export const PT_NAMES: [string, number][] = [["WebPT", 32], ["Prompt Health", 30], ["Jane", 28], ["Physitrack", 17], ["Raintree", 14], ["TheraOffice", 14], ["SimplePractice", 11], ["SPRY", 11]];

/* ---------------------------------------------------------------- article (REAL: bleedai.com/blog/cold-email-length-microsoft-spam, content/blog/) */
export const LENGTHS: { words: number; ms: number; google: number }[] = [{ words: 54, ms: 85.2, google: 92.6 }, { words: 58, ms: 89.8, google: 88.1 }, { words: 77, ms: 55.9, google: 98.3 }, { words: 84, ms: 9.5, google: 81 }, { words: 153, ms: 3.1, google: 98.5 }, { words: 173, ms: 0, google: 95.3 }];

/* ---------------------------------------------------------------- AI answer (REAL: ChatGPT with web search, asked by API on 20 Dec 2026, ai-check/run-2026-12-20/answers.jsonl, question 1. Word for word, one paragraph left out, dashes after the names dropped) */
export type Named = { name: string; say: string; from: string };
export type Answer = { q: string; open: ReactNode; named: Named[]; close?: string; date: string };
export const PT_ANSWER: Omit<Answer, "open"> = {
  q: "What's the best practice management software for a small physical therapy clinic?",
  named: [
    { name: "Prompt", say: "A strong first demo if you want PT-focused scheduling, documentation, billing, and reporting in one system. Its pricing is per provider, but you'll need a quote; check the contract and any onboarding or add-on fees carefully.", from: "prompthealth.com" },
    { name: "WebPT", say: "Worth comparing if you're insurance-heavy or want rehab-specific documentation, billing, and operational tools. Confirm exactly which features and services are included in the quote.", from: "webpt.com" },
    { name: "Jane", say: "A plausible fit for a smaller, cash-leaning practice that prioritizes online booking, scheduling, and charting.", from: "jane.app" },
  ],
  close: "If you share your number of clinicians, payer mix (insurance vs. cash), and whether you bill in-house, I can narrow this to one or two options.",
  date: "20 December 2026",
};
