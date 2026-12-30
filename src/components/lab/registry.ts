/** Homepage lab: every section in page order, Sophiya's original first, then our versions. Words here are for Sophiya and Taha, not visitors.
 *  The component of a version is src/components/lab/<section>/<version id>.tsx, listed in map.tsx. Created 2026-12-30. */
export type Version = { id: string; name: string; idea: string; hers?: boolean; pick?: boolean };
export type Section = { id: string; name: string; job: string; fresh?: boolean; note?: string; versions: Version[] };
export const HERS = (idea: string): Version => ({ id: "hers", name: "Sophiya's", idea, hers: true });

export const SECTIONS: Section[] = [
  { id: "hero", name: "First screen", job: "Say who we are and make them stay.", versions: [HERS("The search line that changes, with the app icons around it")] },
  { id: "ways", name: "What we do", job: "Show the four ways buyers find you.", versions: [HERS("Six tiles, one for each result")] },
  { id: "proof", name: "Client videos", job: "Real clients, in their own words.", versions: [HERS("Three client videos and a quote")] },
  { id: "how", name: "How it works and price", job: "Make starting feel easy.", versions: [HERS("The steps, then the free first build")] },
  { id: "results", name: "Results", job: "Numbers and messages from real work.", versions: [HERS("Campaign results and Taha's notes")] },
  { id: "founder", name: "Taha", job: "A person to trust.", versions: [HERS("Hi, I'm Taha")] },
  { id: "faq", name: "Questions", job: "Answer the last doubts.", versions: [HERS("Sixteen questions")] },
  { id: "ending", name: "Ending", job: "One last clear step.", versions: [HERS("The final ask")] },
];
export const pickOf = (s: Section) => (s.versions.find((v) => v.pick) ?? s.versions[0]).id;
export const sectionOf = (id: string) => SECTIONS.find((s) => s.id === id);
