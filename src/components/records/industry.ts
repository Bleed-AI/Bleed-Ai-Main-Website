/** The shape of a file in src/content/industries. `title` and `buyers` also make the page title and description. */
export type Link = { label: string; href: string };
/** A sentence with links in it. */
export type Part = string | Link;
export type By = "Email" | "LinkedIn" | "Post";

/** One thing that happened at a company, and the email it leads to. Without a `line` nothing is sent. */
export type Moment = { when: string; who: string; what: string; to: string; by?: By; line: string; status?: string; form?: string };
export type Folder = { name: string; when: string; signs: string; by: By[]; rows: { who: string; what: string; to: string }[] };
export type PermitText = { form: string; status: string; boxes: { label: string; value: string; note: string }[] };
/** Weeks are counted down to the deadline: 16 is sixteen weeks before, -2 is two weeks after. */
export type Plan = { who: string; weeks: string; from: number; until: number; text: string; to: string; by: By[]; quiet?: boolean };
export type Route = { from: string; to: string; out: string; back: string };
export type Stop = { who: string; text: string; to: string; by: By[] };
export type Release = { version: string; when: string; lines: { tag: string; text: string; mark?: number }[] };
export type Size = { n: number; who: string; text: string; by: By[] };
export type CountText = { look: "side" | "scale" | "stack"; title: string; lead: string; figures: { n: string; text: string }[]; note: string; link: Link };
export type FullEmailText = { title: string; from: string; to: string; subject: string; body: string[]; services: Part[] };

type Base = {
  title: string;
  /** The words of the title that sit on the red strip. */
  on: string;
  buyers: string;
  sub: string;
  /** One line for a visitor who works in the trade itself. */
  inTrade: Part[];
  /** The made up company that writes every email on the page. */
  seller: { say: string; from: string };
  moments: Moment[];
  second: string;
  email: FullEmailText;
};
export type Industry = Base & (
  | { scene: "book"; folders: Folder[]; count: CountText }
  | { scene: "permits"; permit: PermitText; count: CountText }
  | { scene: "pad"; planner: Plan[]; facts: Part[][] }
  | { scene: "board"; route: Route; stops: Stop[]; count: CountText }
  | { scene: "release"; log: Release[]; sizes: Size[]; facts: Part[][] }
);
