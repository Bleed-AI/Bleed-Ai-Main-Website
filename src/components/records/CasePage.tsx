import type { CSSProperties } from "react";
import { FinalCta, FreeBuildBtn, Frame, PageHero, PaperShell, Prose, Section, SectionHead, Sheet, Strip, TextLink } from "@/components/paper";
import type { CaseFile, CaseMark } from "./case-file";
import c from "./CasePage.module.css";

const out = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {});
const Out = ({ href, label }: { href: string; label: string }) => <a href={href} className="pp-link" {...out(href)}>{label}</a>;

/** The cover sheet of the file, held by a paper clip. A client without a name gets a black bar. */
function Cover({ d }: { d: CaseFile }) {
  return (
    <div className={`${c.file} rv`}>
      <span className={c.back} aria-hidden="true" />
      <div className={c.cover}>
        <svg className={c.clip} viewBox="0 0 40 96" aria-hidden="true"><path d="M12 30V70C12 84 30 84 30 70V20C30 4 6 4 6 20V72" /></svg>
        <dl>
          <div><dt>Client</dt><dd>{d.client.name ? (d.client.link ? <Out {...d.client.link} label={d.client.name} /> : d.client.name) : <span className={c.bar}>Name withheld</span>}</dd></div>
          <div><dt>What they do</dt><dd>{d.client.what}</dd></div>
          {d.facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
          <div className={c.res}><dt>What came back</dt><dd><span>{d.result}<svg viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength={1} d="M46 14C120 2 236 4 280 26 306 46 238 70 150 74 66 78 4 64 10 40 16 20 74 8 168 8" /></svg></span></dd></div>
        </dl>
      </div>
    </div>
  );
}

const Marks = ({ items, from, title }: { items: CaseMark[]; from: number; title: string }) => (
  <div>
    <h3 className="pp-h3">{title}</h3>
    <ol className={c.key} start={from}>
      {items.map((m, i) => <li key={m.title}><span className={c.no} aria-hidden="true">{from + i}</span><p><b>{m.title}.</b> {m.text}</p></li>)}
    </ol>
  </div>
);

/** The picture the numbers come from, with red pen circles that match the list under it. */
function Exhibit({ x }: { x: NonNullable<CaseFile["exhibit"]> }) {
  const missing = x.missing ?? [], all = [...x.shows, ...missing];
  return (
    <Section id="picture" tone="paper" seed={6}>
      <SectionHead title={x.title} />
      <div className={c.print} role="region" aria-label="Dashboard picture, scrolls sideways on a phone" tabIndex={0}>
        <div className={`${c.shot} rv`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={x.src} alt={x.alt} width={x.width} height={x.height} loading="lazy" decoding="async" />
          {all.map((m, i) => (
            <span key={m.title} aria-hidden="true" className={c.mark} style={{ left: `${m.at[0]}%`, top: `${m.at[1]}%`, width: `${m.at[2]}%`, height: `${m.at[3]}%`, "--d": `${300 + i * 170}ms` } as CSSProperties}>
              <svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M18 6C44 0 84 2 95 18 104 36 74 56 44 57 14 58 -2 44 3 26 8 10 32 4 62 5" /></svg><i>{i + 1}</i>
            </span>
          ))}
        </div>
      </div>
      <p className={c.hint}>Slide the picture sideways to see all of it.</p>
      <div className={c.keys}>
        <Marks items={x.shows} from={1} title="What it shows" />
        {missing.length > 0 && <Marks items={missing} from={x.shows.length + 1} title="What it can't tell you" />}
      </div>
    </Section>
  );
}

export default function CasePage({ data: d }: { data: CaseFile }) {
  const [before, after] = d.title.split(d.on);
  return (
    <PaperShell>
      <PageHero title={<>{before}<Strip>{d.on}</Strip>{after}</>} sub={d.sub} actions={<><FreeBuildBtn /><TextLink href="/book-call/">or book a call</TextLink></>} art={<Cover d={d} />} />

      {d.asked && (
        <Section id="asked">
          <div className={c.pair}>
            <SectionHead title="What they came with." />
            <Prose className="rv">{d.asked.map((t) => <p key={t}>{t}</p>)}</Prose>
          </div>
        </Section>
      )}

      {d.made && (
        <Section id="made">
          <SectionHead title="What we made, and what came of it." />
          <ol className={c.made}>
            {d.made.map((m, i) => (
              <li key={m.title} className="rv">
                {m.picture && <Frame {...m.picture} tape={i % 2 ? "right" : "left"} tilt={i % 2 ? 0.7 : -0.7} />}
                <div>
                  {m.when && <p className={c.when}>{m.when}</p>}
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  {m.came && <p className={c.came}><b>What came of it.</b> {m.came}</p>}
                  {m.link && <p className="mt-4"><Out {...m.link} /></p>}
                </div>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {(d.numbers || d.timeline) && (
        <Section id="happened">
          <SectionHead title="What happened." sub={d.counted} />
          {d.numbers && <dl className={c.nums}>{d.numbers.map((x, i) => <div key={x.label} className="rv" style={{ "--d": `${i * 80}ms` } as CSSProperties}><dt>{x.label}</dt><dd>{x.n}</dd></div>)}</dl>}
          {d.timeline && <ol className={c.time}>{d.timeline.map((t) => <li key={t.when + t.what} className="rv"><span>{t.when}</span><p>{t.what}</p></li>)}</ol>}
        </Section>
      )}

      {d.exhibit && <Exhibit x={d.exhibit} />}

      {d.didNotWork && (
        <Section id="did-not-work">
          <SectionHead title="What didn't work." />
          <ul className={c.wrong}>{d.didNotWork.map((w) => <li key={w.title} className="rv"><h3>{w.title}</h3><p>{w.text}</p></li>)}</ul>
        </Section>
      )}

      {d.words && (
        <Section id="words">
          <div className={c.pair}>
            <div>
              <SectionHead title={d.words.title} sub={d.words.intro} />
              {d.words.link && <p className="mt-6 text-[16.5px]"><Out {...d.words.link} /></p>}
            </div>
            <div className={c.quotes}>
              {d.words.quotes.map((q, i) => (
                <Sheet key={q.text} tone={i ? "cream" : "white"} tape={i ? false : "right"} tilt={i ? 0.8 : -0.6} className="rv">
                  <blockquote className={i ? c.q2 : c.q}>&ldquo;{q.text}&rdquo;</blockquote>
                  <p className={c.by}>{q.by}{q.role ? `, ${q.role}` : ""}</p>
                </Sheet>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section id="next" width="mid">
        <div className={`${c.next} rv`}>
          <h2>{d.next.title}</h2>
          <p>{d.next.text} <TextLink href={d.next.link.href}>{d.next.link.label}</TextLink></p>
        </div>
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
