import { Section, Sheet } from "@/components/paper";
import { ASK, type Build } from "./words";

const PICKS: { b: Build; t: string; s: string }[] = [
  { b: "landing-page", t: "A landing page", s: "Your busiest page, rewritten and laid out so it asks for the call." },
  { b: "calculator", t: "A calculator", s: "A first working version you can open, try and send around." },
  { b: "article", t: "An article", s: "One question your buyers keep asking, answered properly." },
];

export default function Ask() {
  return (
    <Section id="first" tone="red" seed={21} className="ib-ask">
      <div className="pp-head is-center">
        <h2 className="pp-h2">We&apos;ll build one for your site first, free.</h2>
        <p className="pp-sub">Pick one. You get it finished, and you keep it. No card, no call.</p>
      </div>
      <div className="ib-picks">
        {PICKS.map((p, i) => (
          <Sheet key={p.b} href={ASK.href(p.b)} tape={i === 1 ? "left" : true} tilt={[-0.8, 0.5, -0.3][i]}>
            <h3>{p.t}</h3>
            <p>{p.s}</p>
            <span className="pp-link">Build this one first</span>
          </Sheet>
        ))}
      </div>
    </Section>
  );
}
