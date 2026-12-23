import type { CSSProperties, ReactNode } from "react";
import { Btn, PaperShell, Section, SectionHead, Strip } from "@/components/paper";
import { MartijnVideo, Scores, SpeightsMessage } from "@/components/doors/Proof";
import { ENDING, FREE_BUILD } from "@/lib/offer";
import { FREE_BUILD_PAGE as C } from "@/lib/free-build";
import FreeBuildForm from "./FreeBuildForm";
import s from "./FreeBuildPage.module.css";

const Sheet = ({ x, y, r = 0, red }: { x: number; y: number; r?: number; red?: boolean }) => (
  <g transform={`rotate(${r} ${x + 34} ${y + 46})`}>
    <path d={`M${x} ${y + 1}l68-1l1 92l-69 .8z`} className={s.sheet} />
    <path d={`M${x + 10} ${y + 15}c14-.8 30 .8 46 0M${x + 10} ${y + 25}c9 .6 18-.6 28 0`} className={s.bold} />
    <path d={`M${x + 10} ${y + 40}h48v20h-48z`} fill={red ? "#C4161C" : "#EAE5DA"} />
    <path d={`M${x + 10} ${y + 70}c16-.6 32 .6 48 0M${x + 10} ${y + 80}c12 .5 24-.5 36 0`} className={s.thin} />
  </g>
);

// one drawing per step, in the order of the words in lib/free-build.ts
const DRAWN: ReactNode[] = [
  <svg key="a" viewBox="20 0 140 130" aria-hidden="true">
    <path d="M22 56l68-34l68 34z" className={s.flap} />
    <Sheet x={56} y={12} r={-3} />
    <path d="M22 56l68 40l68-40l.6 66l-137 .8z" className={s.env} /><path d="M23 121l52-38M157 121l-52-38" className={s.fold} />
  </svg>,
  <svg key="b" viewBox="26 2 128 126" aria-hidden="true"><Sheet x={36} y={22} r={-9} /><Sheet x={74} y={17} r={5} red /></svg>,
  <svg key="c" viewBox="18 8 140 116" aria-hidden="true">
    <g transform="rotate(-3 88 62)"><path d="M24 28l128-1l1 68l-92 .8l-19 20l1-20l-18-.4z" className={s.sheet} /><path d="M45 44.55l2.84 6.20l6.72 0.84l-4.94 4.62l1.26 6.72l-5.88 -3.26l-5.88 3.26l1.26 -6.72l-4.94 -4.62l6.72 -0.84zM67 44.55l2.84 6.20l6.72 0.84l-4.94 4.62l1.26 6.72l-5.88 -3.26l-5.88 3.26l1.26 -6.72l-4.94 -4.62l6.72 -0.84zM89 44.55l2.84 6.20l6.72 0.84l-4.94 4.62l1.26 6.72l-5.88 -3.26l-5.88 3.26l1.26 -6.72l-4.94 -4.62l6.72 -0.84zM111 44.55l2.84 6.20l6.72 0.84l-4.94 4.62l1.26 6.72l-5.88 -3.26l-5.88 3.26l1.26 -6.72l-4.94 -4.62l6.72 -0.84zM133 44.55l2.84 6.20l6.72 0.84l-4.94 4.62l1.26 6.72l-5.88 -3.26l-5.88 3.26l1.26 -6.72l-4.94 -4.62l6.72 -0.84z" fill="#C4161C" /><path d="M38 78c22-.8 46 .8 74 0" className={s.bold} /></g>
  </svg>,
  <svg key="d" viewBox="22 4 134 126" aria-hidden="true">
    <path d="M88 126l1-116" className={s.post} />
    <path d="M52 20l84-1l18 15l-18 16l-84 .6z" className={s.signRed} /><path d="M70 35.500c18-.8 36 .8 54 0" stroke="#fff" strokeWidth="4" />
    <path d="M124 64l-82 .6l-18 15l18 16l82-.6z" className={s.sign} /><path d="M50 80c18-.8 38 .8 58 0" className={s.bold} />
  </svg>,
];

/** The page behind every "Get your first build free" button, served at /free-build/ and at /trial/. */
export default function FreeBuildPage({ path }: { path: string }) {
  return (
    <PaperShell>
      <header className={`pp-in ${s.top}`}>
        <div>
          <h1 className="pp-h1">{C.headline} <Strip>{C.headlineEm}</Strip></h1>
          <p className="pp-sub mt-5 max-w-[560px]">{C.sub}</p>
        </div>
        <div className={s.word}>
          <Scores />
        </div>
      </header>

      <div className={`pp-in ${s.desk}`}><FreeBuildForm page={path} /></div>

      <Section id="after" tone="paper" seed={17}>
        <SectionHead title={C.afterTitle} />
        <ol className={s.steps}>
          {C.after.map((a, i) => (
            <li key={a.name} className="rv" style={{ "--d": `${i * 90}ms` } as CSSProperties}>
              <span className={s.drawn}>{DRAWN[i]}</span>
              <div><h3>{a.name}</h3><p>{a.body}</p></div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="catch">
        <div className={s.catch}>
          <div>
            <SectionHead title="What's the catch?" />
            <div className={`${s.say} rv`}>
              <p>We sell a monthly plan. A finished piece with your company on it shows you what a month of that looks like, so we make one and let you judge.</p>
              <p>If you liked it, we ask for a short, honest review. Say no and the piece is still yours.</p>
            </div>
            <div className="mt-12"><SpeightsMessage /></div>
          </div>
          <MartijnVideo />
        </div>
      </Section>

      <section id="final-cta" className="pp-sec" style={{ paddingBottom: "clamp(72px, 9vw, 112px)" }}>
        <div className="pp-in is-text rv flex flex-col items-center text-center">
          <h2 className="pp-h2">{ENDING.title}</h2>
          <p className="pp-sub mt-3">{ENDING.sub}</p>
          <div className="mt-8"><Btn href="#ticket">{FREE_BUILD.label}</Btn></div>
          <p className="mt-5 text-[15.5px] text-[#55555F]"><a href="/book-call/" className="pp-link">or book a call</a></p>
        </div>
      </section>
    </PaperShell>
  );
}
