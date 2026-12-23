import type { CSSProperties, ReactNode } from "react";
import c from "./SlipChain.module.css";

/** Four slips on one red thread: the post, a comment, the sheet that gets sent, the conversation. All of it is an example with made up people. */
const STEPS: { h: string; does: ReactNode; slip: ReactNode; kind: string }[] = [
  {
    h: "The post", kind: "post", does: "Says what the free thing is and who it helps. We write it and you approve it.",
    slip: <><b>Dana, Lakeside IT</b><p>Before we take over a company&apos;s IT we ask the same nine questions. I put them on one page.</p><p>Comment CHECKLIST and I&apos;ll send it to you.</p></>,
  },
  { h: "The comment", kind: "comment", does: "Somebody asks for it, in public. Now you know who wants it.", slip: <><b>Priya, office manager</b><p>CHECKLIST please</p></> },
  {
    h: "The sheet", kind: "sheet", does: "Everyone who comments gets it, whoever they are.",
    slip: <><b>Before you sign with an IT firm</b><ul><li>Who picks up at 2 a.m.?</li><li>When was a backup last tested?</li><li>What do you get back when you leave?</li></ul></>,
  },
  { h: "The conversation", kind: "talk", does: "The ones who fit your buyer get a question back. From there it's yours, or we keep it going.", slip: <><p>Which one made you ask for it?</p><p>Probably the backups. Why?</p></> },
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
      <figcaption className="sv-src">An example. Dana, Priya and Lakeside IT are made up.</figcaption>
    </figure>
  );
}
