import type { CSSProperties, ReactNode } from "react";
import { Example } from "@/components/paper";
import c from "./SlipChain.module.css";

/** Four slips on one red thread: the post, a comment, the sheet that gets sent, the conversation. All of it is an example with made up people. */
const STEPS: { h: string; does: ReactNode; slip: ReactNode; kind: string }[] = [
  {
    h: "The post", kind: "post", does: "Says what the free thing is and who it helps. We write it, you say yes.",
    slip: <><b>Dana, Northwind Freight</b><p>Before we quote a food brand we go through the same checklist every time. I put it on one page.</p><p>Comment CHECKLIST and I&apos;ll send it to you.</p></>,
  },
  { h: "The comment", kind: "comment", does: "Somebody asks for it, in public. That is a raised hand with a name on it.", slip: <><b>Priya, Harbor Pantry</b><p>Checklist please! We&apos;re picking new carriers right now.</p></> },
  {
    h: "The sheet", kind: "sheet", does: "Everyone who comments gets it, whoever they are.",
    slip: <><b>Before you sign a carrier</b><ul><li>Who pays when a load arrives warm?</li><li>How often do they log the temperature?</li><li>Which of your lanes run half empty?</li></ul></>,
  },
  { h: "The conversation", kind: "talk", does: "The ones who fit your buyer get a question back. From there it's yours, or we keep it going.", slip: <><p>Which line on it is the sore one for you?</p><p>The warm loads, honestly. We argued about that again last week.</p></> },
];

export default function SlipChain() {
  return (
    <figure className={`${c.fig} rv`}>
      <svg className={c.thread} viewBox="0 0 1088 120" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M140 40C230 52 330 64 419 72 505 66 600 52 686 42 780 50 880 56 965 58" /></svg>
      <ol className={c.chain}>
        {STEPS.map((s, i) => (
          <li key={s.h} className={c.link} data-kind={s.kind} style={{ "--d": `${i * 170}ms` } as CSSProperties}>
            <div className={c.slip}><i className={c.pin} aria-hidden="true" />{s.slip}</div>
            <h3>{s.h}</h3>
            <p className={c.does}>{s.does}</p>
          </li>
        ))}
      </ol>
      <figcaption className="sv-src"><Example /> Dana, Priya and both of their companies are made up.</figcaption>
    </figure>
  );
}
