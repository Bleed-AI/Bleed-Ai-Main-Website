import type { CSSProperties } from "react";
import { TornEdge } from "@/components/paper/Pieces";

type Note = { pre?: string; hl: string; post?: string; name: string; co: string };
const NOTES: Note[] = [
  { pre: "Great job on the emails boss. I have a ", hl: "letter of intent coming from a big player!", name: "John Speights", co: "JAMS Media" },
  { pre: "Love to hear it, thank you again. ", hl: "First leads starting to come in", post: " after the rebuild.", name: "Hunter Owens", co: "Umbrella" },
  { hl: "Excited about the stats!", post: " Now it's about converting them to paid users.", name: "Jayanthi Raja", co: "Rebus AI" },
];

/** The three client messages, stacked. Copied from Taha's homepage preview (Results.tsx, Notes); the scissor cut-out is left out on purpose. */
export default function TahaNotes() {
  return (
    <section id="client-notes" className="pp-sec is-band pp-tone-paper">
      <TornEdge tone="paper" seed={22} />
      <div className="pp-in">
        <div className="hm-table" style={{ marginTop: 0 }}>
          <ul className="hm-strips" aria-label="Messages from clients">
            {NOTES.map((n, i) => (
              <li key={n.hl} className="rv" style={{ "--rot": `${[-0.6, 0.5, -0.3][i]}deg`, "--d": `${i * 110}ms` } as CSSProperties}>
                <blockquote>&ldquo;{n.pre}<span className="pp-mark">{n.hl}</span>{n.post}&rdquo;</blockquote>
                <p><b>{n.name}</b>{n.co}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <TornEdge tone="paper" side="bottom" seed={25} />
    </section>
  );
}
