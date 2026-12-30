"use client";
import { useSeen } from "./hooks";

/** Three months as one line of posts: few and full of red marks, then steady on both pages, then films and articles among them. A drawing, not a count. */
type P = "you" | "co" | "red" | "film" | "art";
const M: { n: string; line: string; row: P[] }[] = [
  { n: "Month 1", line: "Getting your voice right. Be hard on the first drafts, this is the month you'll change the most.", row: ["red", "red", "you", "red"] },
  { n: "Month 2", line: "Both pages, every week. We start to see which subjects people answer.", row: ["you", "co", "you", "co", "film", "you", "co"] },
  { n: "Month 3", line: "More of what got answered, now as films and articles too. The quiet subjects stop.", row: ["you", "film", "co", "art", "you", "film", "co", "you", "art"] },
];

export default function Months() {
  const [ref, seen] = useSeen<HTMLOListElement>(0.35);
  let k = 0;
  return (
    <ol ref={ref} className={`sa-line ${seen ? "is-on" : ""}`}>
      {M.map((m) => (
        <li key={m.n} style={{ "--n": m.row.length } as React.CSSProperties}>
          <div aria-hidden="true">{m.row.map((p, i) => <i key={i} className={`is-${p}`} style={{ "--k": k++ } as React.CSSProperties} />)}</div>
          <h3>{m.n}</h3>
          <p>{m.line}</p>
        </li>
      ))}
    </ol>
  );
}
