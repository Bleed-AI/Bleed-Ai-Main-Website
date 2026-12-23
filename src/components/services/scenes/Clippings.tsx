import type { CSSProperties } from "react";
import c from "./Clippings.module.css";

/** Titles of published posts, cut out and pinned up in order. `w` is the width in twelfths, `s` the size of the type. */
type Clip = { on: string; kind: string; t: string; w: number; s: 1 | 2 | 3; look?: "cream" | "ink" | "red"; r: number };
const CLIPS: Clip[] = [
  { on: "2 Nov", kind: "carousel", t: "Your cold email is probably too long for Outlook", w: 7, s: 3, r: -0.8 },
  { on: "5 Nov", kind: "carousel", t: "Check if ChatGPT recommends your company", w: 5, s: 2, look: "cream", r: 1.4 },
  { on: "21 Nov", kind: "carousel", t: "ChatGPT's agency shortlist is wide open", w: 3, s: 1, look: "ink", r: 1.6 },
  { on: "24 Nov", kind: "carousel", t: "We asked four AIs 20 agency questions, twice. Who they named.", w: 5, s: 2, r: -0.6 },
  { on: "26 Nov", kind: "video", t: "Short or long cold emails: 24 tests said it does not matter", w: 4, s: 1, look: "cream", r: 1.1 },
  { on: "28 Nov", kind: "video", t: "Sure, it sends. Unsure, it asks.", w: 4, s: 2, r: 0.9 },
  { on: "2 Dec", kind: "carousel", t: "Four AIs, four different habits", w: 3, s: 1, look: "cream", r: -1.7 },
  { on: "3 Dec", kind: "video", t: "Same 60 companies, three databases, three different answers", w: 5, s: 2, r: 0.7 },
  { on: "9 Dec", kind: "carousel", t: "One market where a single name is in every AI answer", w: 4, s: 1, r: -1 },
  { on: "10 Dec", kind: "video", t: "Guessed email addresses: more than a third bounced", w: 5, s: 2, look: "red", r: 0.8 },
  { on: "15 Dec", kind: "image", t: "Before you send a LinkedIn request, check when they last posted", w: 3, s: 1, look: "cream", r: -1.2 },
];

export default function Clippings() {
  return (
    <ul className={c.wall}>
      {CLIPS.map((k, i) => (
        <li key={k.t} className={`${c.clip} rv`} data-look={k.look} data-s={k.s} style={{ "--w": k.w, "--r": `${k.r}deg`, "--in": `${k.r * 3}deg`, "--d": `${(i % 3) * 70}ms` } as CSSProperties}>
          <div className={c.paper}><p className={c.t}>{k.t}</p><p className={c.on}>{k.on}, {k.kind}</p></div>
          <i className={c.pin} aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}
