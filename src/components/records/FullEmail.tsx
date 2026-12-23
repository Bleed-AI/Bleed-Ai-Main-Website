import { Section, SectionHead, Sheet } from "@/components/paper";
import type { FullEmailText } from "./industry";
import Words from "./Words";
import c from "./FullEmail.module.css";

/** One whole email on a sheet of paper, with the services that would send it named under it. */
export default function FullEmail({ e, tone = "white", at }: { e: FullEmailText; tone?: "white" | "paper" | "ink"; at: "left" | "right" | "center" }) {
  return (
    <Section id="email" tone={tone} seed={e.subject.length}>
      <div className={`${c.row} ${c[at]}`}>
        <SectionHead title={e.title} align={at === "center" ? "center" : "left"} className={c.head} />
        <div>
          <Sheet tape={at === "right" ? "right" : "left"} tilt={at === "left" ? 0.6 : -0.5} className={`${c.mail} rv`}>
            <dl className={c.top}>
              <div><dt>From</dt><dd>{e.from}</dd></div>
              <div><dt>To</dt><dd>{e.to}</dd></div>
              <div><dt>Subject</dt><dd><b>{e.subject}</b></dd></div>
            </dl>
            {e.body.map((p) => <p key={p}>{p}</p>)}
          </Sheet>
          <p className={c.services}><Words parts={e.services} /></p>
        </div>
      </div>
    </Section>
  );
}
