/** The shape of a file in src/content/industries. `title` and `buyers` also make the page title and description. */
export type Moment = { when: string; who: string; what: string; to: string; by: string; line: string; status?: string; form?: string };
export type Industry = {
  title: string;
  /** The words of the title that sit on the red strip. */
  on: string;
  buyers: string;
  sub: string;
  scene: "book" | "permits" | "board" | "pad" | "release";
  /** What the opening object shows. Every company in it is made up. */
  moments: Moment[];
  cards: string;
  segments: { name: string; when: string; signs: string; doors: string[]; rows: { who: string; what: string; to: string }[] }[];
};
