// The fourth chair on /about/: five real lines that reached a desk here, and what happened to each one.
// Every one has a row in campaign-master clients/bleedai/PROOF-COMMENT-FACTS.md (marked "yes") or stands in a live article:
//   doubled-was-not-measured · held-68-emails · prac-no-loved-your-post · ai-study-we-had-it-wrong ·
//   /blog/sdr-agency-vs-in-house-sdr/ (its opening lines). Do not add a line without its row. No em or en dashes.
export type Slip = { from: string; text: string; fate: "bin" | "send"; why: string; who: 0 | 1 | 2 };
export const SLIPS: Slip[] = [
  { from: "A line in a draft post", text: "We doubled our acceptance rate.", fate: "bin", who: 0, why: "Nobody had measured that. We'd measured something close to it, and close isn't the same." },
  { from: "A line for one of our own articles", text: "In the best known poll, only 7% said an agency had closed a lot for them.", fate: "send", who: 1, why: "We're an agency, and it's true. So it went out, near the top of the article." },
  { from: "A line in 68 emails, ready to go", text: "We asked ChatGPT your buyers' question, and it named nobody.", fate: "bin", who: 2, why: "In some of those answers it had mentioned a big name in passing. Mostly true isn't true. All 68 stayed here." },
  { from: "A note for the top of our own study", text: "We had this wrong the first time.", fate: "send", who: 0, why: "We'd published the wrong conclusion. So we rewrote the page, and said so on it." },
  { from: "The first line of a message", text: "Loved your post!", fate: "bin", who: 1, why: "Every AI writes that now." },
];
