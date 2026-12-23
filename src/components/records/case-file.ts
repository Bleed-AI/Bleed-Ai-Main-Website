import fs from "fs";
import path from "path";

/** One case study, read from src/content/case-studies/<slug>.json. Every section whose field is missing is left off the page. */
export type CaseLink = { href: string; label: string };
export type CasePicture = { src: string; alt: string; width: number; height: number; caption?: string };
export type CaseFile = {
  title: string;
  on: string;
  description: string;
  sub: string;
  client: { name?: string; what: string; link?: CaseLink };
  facts: { label: string; value: string }[];
  result: string;
  asked?: string[];
  made?: { title: string; when?: string; text: string; came?: string; picture?: CasePicture; link?: CaseLink }[];
  numbers?: { n: string; label: string }[];
  counted?: string;
  exhibit?: CasePicture & { title: string; shows: CaseMark[]; missing?: CaseMark[] };
  timeline?: { when: string; what: string }[];
  didNotWork?: { title: string; text: string }[];
  words?: { title: string; intro?: string; quotes: { text: string; by: string; role?: string }[]; link?: CaseLink };
  next: { title: string; text: string; link: CaseLink };
};
/** at = [left, top, width, height] of the red circle, in percent of the picture. */
export type CaseMark = { at: [number, number, number, number]; title: string; text: string };

const DIR = path.join(process.cwd(), "src/content/case-studies");
export const caseSlugs = () => fs.readdirSync(DIR).filter((f) => f.endsWith(".json")).map((f) => f.replace(/\.json$/, ""));
export function readCase(slug: string): CaseFile | null {
  if (!caseSlugs().includes(slug)) return null;
  return JSON.parse(fs.readFileSync(path.join(DIR, `${slug}.json`), "utf8")) as CaseFile;
}
