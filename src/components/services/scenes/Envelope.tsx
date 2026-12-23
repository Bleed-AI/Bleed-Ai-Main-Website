import type { CSSProperties } from "react";
import { Mark } from "@/components/paper";
import c from "./Envelope.module.css";

/** Four letters of one email conversation coming out of an open envelope. Date and days between them sit at the top of each sheet. */
const LETTERS: { from: "them" | "us"; date: string; gap: string; text: React.ReactNode }[] = [
  { from: "them", date: "13 Oct", gap: "their first reply", text: <>I am curious about your warm leads model and would love to hear more about how that works.</> },
  { from: "us", date: "14 Oct", gap: "one day later", text: <>343 security and GRC leaders sit at companies with a live risk or GRC role posted right now, and an open req is the one moment someone has already admitted the work is piling up.</> },
  { from: "them", date: "19 Oct", gap: "five days later", text: <>I read your strategy this weekend [...] <Mark>What is your pricing model</Mark> for the marketing/sales of our GRC services? Also, what is your scope, do you just get us qualified leads, do you handle all the way through closing, or somewhere in between?</> },
  { from: "us", date: "22 Oct", gap: "three days later", text: <>we handle everything up to a real conversation. we find the security and GRC leaders, write the messages, send them [...] you take the calls and close.</> },
];

export default function Envelope() {
  return (
    <figure className={`${c.stage} rv`}>
      <svg className={c.flap} viewBox="0 0 1000 300" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 300L462 14Q500 -8 538 14L1000 300Z" fill="#CFC6B2" />
        <path d="M34 300L468 32Q500 14 532 32L966 300Z" fill="#DDD5C4" />
      </svg>
      <ol className={c.letters}>
        {LETTERS.map((l, i) => (
          <li key={l.date} className={`${c.letter} ${l.from === "them" ? c.them : ""}`} style={{ "--rot": `${[-1.1, 0.7, -0.5, 1.2][i]}deg`, "--k": i } as CSSProperties}>
            <p className={c.head}><b>{l.date}</b><span>{l.from === "them" ? "They wrote" : "We wrote"}, <i>{l.gap}</i></span></p>
            <p className={c.text}>{l.text}</p>
          </li>
        ))}
      </ol>
      <div className={c.pocket}>
        <span className={c.front} aria-hidden="true" />
        <figcaption className={c.cap}>
          <strong>Six days from a first reply to a pricing question.</strong>
          <span>Excerpts from one of our own cold email threads, with a US cybersecurity company, October 2026. One short note from us and three automatic follow-ups are not shown. In November they told us they would hold off for now.</span>
        </figcaption>
      </div>
    </figure>
  );
}
