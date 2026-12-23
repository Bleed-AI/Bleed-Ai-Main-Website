import type { CSSProperties, ReactNode } from "react";
import { ENDING, FREE_BUILD } from "@/lib/offer";

/**
 * The paper kit. Every page of the site is built from these (docs: campaign-master, night-2026-12-23/rooms/01a-site-home/SHARED.md).
 * All of them render on the server and read without JavaScript. Styles: src/app/paper.css.
 */
type Tone = "white" | "paper" | "ink" | "red";
const TONE_FILL: Record<Tone, string> = { white: "#FFFFFF", paper: "#F4F1EA", ink: "#17171A", red: "#C4161C" };
const cx = (...a: (string | false | undefined)[]) => a.filter(Boolean).join(" ");

/** A torn paper edge: a rough coloured edge with a thin pale fibre line behind it. Same seed, same tear. */
export function tornPath(seed: number, amp = 9, base = 11, w = 1440, step = 13): string {
  let s = (seed * 7919 + 13) % 2147483647;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  let y = base, d = `M0 ${base}`;
  for (let x = step; x < w; x += step * (0.6 + r() * 0.9)) {
    y += (r() - 0.5) * amp;
    y = Math.max(base - amp, Math.min(base + amp * 0.8, y + (base - y) * 0.16));
    d += `L${x.toFixed(0)} ${y.toFixed(1)}`;
  }
  return `${d}L${w} ${base}L${w} 24L0 24Z`;
}
export function TornEdge({ tone = "paper", side = "top", seed = 1 }: { tone?: Tone; side?: "top" | "bottom"; seed?: number }) {
  return (
    <svg className={`pp-torn is-${side}`} viewBox="0 0 1440 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={tornPath(seed + 40, 8, 7)} fill={tone === "ink" ? "#CFC8B8" : tone === "red" ? "#F3D5D3" : "#E3DDCF"} />
      <path d={tornPath(seed, 8, 11)} fill={TONE_FILL[tone]} />
    </svg>
  );
}

/** A page section. tone other than white makes a full width band of paper with torn edges. */
export function Section({ id, tone = "white", width = "wide", torn = true, seed = 1, className, children, ...rest }: {
  id?: string; tone?: Tone; width?: "wide" | "mid" | "text"; torn?: boolean; seed?: number; className?: string; children: ReactNode;
} & Record<`data-${string}`, string | undefined>) {
  const band = tone !== "white";
  return (
    <section id={id} className={cx("pp-sec", band && `is-band pp-tone-${tone}`, className)} {...rest}>
      {band && torn && <TornEdge tone={tone} seed={seed} />}
      <div className={cx("pp-in", width === "mid" && "is-mid", width === "text" && "is-text")}>{children}</div>
      {band && torn && <TornEdge tone={tone} side="bottom" seed={seed + 3} />}
    </section>
  );
}

export function SectionHead({ title, sub, align = "left", className }: { title: ReactNode; sub?: ReactNode; align?: "left" | "center"; className?: string }) {
  return (
    <div className={cx("pp-head rv", align === "center" && "is-center", className)}>
      <h2 className="pp-h2">{title}</h2>
      {sub && <p className="pp-sub">{sub}</p>}
    </div>
  );
}

/** The opening of a page: H1, one line, actions on the left; the drawn scene or real example on the right (or below when `stack`). */
export function PageHero({ title, sub, actions, art, stack = false, above }: { title: ReactNode; sub?: ReactNode; actions?: ReactNode; art?: ReactNode; stack?: boolean; above?: ReactNode }) {
  return (
    <header className="pp-in" style={{ paddingTop: "clamp(48px, 7vw, 92px)" }}>
      <div className={art && !stack ? "grid items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-14" : ""}>
        <div className={!art || stack ? "mx-auto max-w-[820px] text-center" : ""}>
          {above && <div className="mb-5">{above}</div>}
          <h1 className="pp-h1">{title}</h1>
          {sub && <p className={cx("pp-sub mt-5", (!art || stack) && "mx-auto max-w-[640px]")}>{sub}</p>}
          {actions && <div className={cx("mt-8 flex flex-wrap items-center gap-x-6 gap-y-4", (!art || stack) && "justify-center")}>{actions}</div>}
        </div>
        {art && <div className={stack ? "mt-14" : ""}>{art}</div>}
      </div>
    </header>
  );
}

/** A sheet of paper. tape pins it; tilt is in degrees (keep it under 1.5). */
export function Sheet({ tone = "white", tape, tilt = 0, flat, href, className, style, children }: {
  tone?: "white" | "cream" | "ink" | "red"; tape?: boolean | "left" | "right"; tilt?: number; flat?: boolean; href?: string; className?: string; style?: CSSProperties; children: ReactNode;
}) {
  const cls = cx("pp-sheet", tone !== "white" && `is-${tone}`, flat && "is-flat", className);
  const st = { "--rot": `${tilt}deg`, ...style } as CSSProperties;
  const inner = (<>{tape && <span aria-hidden="true" className={cx("pp-tape", typeof tape === "string" && `is-${tape}`)} />}{children}</>);
  return href ? <a href={href} className={cls} style={st}>{inner}</a> : <div className={cls} style={st}>{inner}</div>;
}

/** A word on the red paper strip. One per screen. */
export const Strip = ({ children }: { children: ReactNode }) => <span className="pp-strip">{children}</span>;
/** Red marker under a few words. */
export const Mark = ({ children }: { children: ReactNode }) => <span className="pp-mark">{children}</span>;
export const Tag = ({ tone, children }: { tone?: "red" | "white"; children: ReactNode }) => <span className={cx("pp-tag", tone && `is-${tone}`)}>{children}</span>;
export const Stamp = ({ children }: { children: ReactNode }) => <span className="pp-stamp">{children}</span>;
/** Goes on every made up screen, name or reply. */
export const Example = ({ children = "Example" }: { children?: ReactNode }) => <span className="pp-ex">{children}</span>;

export const Arrow = () => (
  <svg className="pp-arrow" viewBox="0 0 24 14" aria-hidden="true" focusable="false"><path d="M1.5 7.4C7 6.6 14 7.3 22 7M16.6 1.6C18.2 3.8 20 5.6 22.3 7 20 8.4 18.4 10.2 16.9 12.4" /></svg>
);
/** The button. Red is for the one action of the page. */
export function Btn({ href, plain, small, arrow = true, children, ...rest }: { href: string; plain?: boolean; small?: boolean; arrow?: boolean; children: ReactNode } & Record<`data-${string}`, string | undefined>) {
  return <a href={href} className={cx("pp-btn", plain && "is-plain", small && "is-small")} {...(!plain ? { "data-penn-cta": "" } : {})} {...rest}>{children}{arrow && !plain && <Arrow />}</a>;
}
export const FreeBuildBtn = ({ small }: { small?: boolean }) => <Btn href={FREE_BUILD.href} small={small}>{FREE_BUILD.label}</Btn>;
export const TextLink = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} className="pp-link">{children}</a>;

const Tick = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.4 10.8C5 12.2 6.4 13.9 7.7 15.8 10 10.9 12.8 7.2 16.8 4" /></svg>;
const Cross = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5.2C8.2 8.2 11.6 11.7 15 15M15 5C11.8 8.4 8.4 11.8 5.1 15" /></svg>;
export function Ticks({ items, no }: { items: ReactNode[]; no?: boolean }) {
  return <ul className={cx("pp-ticks", no && "is-no")}>{items.map((x, i) => <li key={i}>{no ? <Cross /> : <Tick />}<span>{x}</span></li>)}</ul>;
}
export function Steps({ items }: { items: { title: ReactNode; body: ReactNode }[] }) {
  return <ol className="pp-steps">{items.map((s, i) => <li key={i} className="rv" style={{ "--d": `${i * 80}ms` } as CSSProperties}><span className="pp-n" aria-hidden="true">{i + 1}</span><div><h3 className="pp-h3">{s.title}</h3><p className="mt-1 text-[16.5px] leading-[1.6] text-[#55555F]">{s.body}</p></div></li>)}</ol>;
}

/** Wrap any table in this. It scrolls inside its sheet on a phone and can be reached by keyboard. */
export const PaperTable = ({ label, children }: { label: string; children: ReactNode }) => <div className="pp-table-wrap" role="region" aria-label={label} tabIndex={0}>{children}</div>;
export const Prose = ({ children, className }: { children: ReactNode; className?: string }) => <div className={cx("pp-prose", className)}>{children}</div>;

/** Questions. `text` is the plain answer; pass `a` too when the shown answer needs links. `schema` adds FAQPage data built from the same words. */
export type QA = { q: string; text: string; a?: ReactNode };
export function Faq({ items, schema = false }: { items: QA[]; schema?: boolean }) {
  return (
    <>
      <div className="pp-faq">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <div className="pp-a">{f.a ?? <p>{f.text}</p>}</div>
          </details>
        ))}
      </div>
      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.text } })) }) }} />
      )}
    </>
  );
}

/** A picture on a white paper frame. Always give width and height (no layout shift) and a real alt. */
export function Frame({ src, alt, width, height, caption, tape, tilt = 0, eager, className }: { src: string; alt: string; width: number; height: number; caption?: ReactNode; tape?: boolean | "left" | "right"; tilt?: number; eager?: boolean; className?: string }) {
  return (
    <figure className={cx("pp-frame", className)} style={{ "--rot": `${tilt}deg` } as CSSProperties}>
      {tape && <span aria-hidden="true" className={cx("pp-tape", typeof tape === "string" && `is-${tape}`)} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** A small app or browser window made of paper. */
export function PaperWindow({ title, example, children, className }: { title: string; example?: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={cx("pp-win", className)}>
      <div className="pp-win-bar"><i /><i /><i /><b>{title}</b>{example && <Example />}</div>
      <div className="pp-win-body">{children}</div>
    </div>
  );
}
/** A question to an AI assistant and what it answers. Mark it as an example unless it is a real, dated answer. */
export function AskAnswer({ ask, children }: { ask: ReactNode; children: ReactNode }) {
  return <><div className="pp-ask">{ask}</div><div className="pp-answer">{children}</div></>;
}

export function Quote({ children, by, role }: { children: ReactNode; by: string; role?: string }) {
  return <figure className="pp-quote rv"><blockquote>&ldquo;{children}&rdquo;</blockquote><figcaption>{by}{role ? `, ${role}` : ""}</figcaption></figure>;
}

/** The ending of every page. The words are locked (Sophiya, 22 Dec). `link` adds a second, quiet way out. */
export function FinalCta({ link = { href: "/book-call/", label: "or book a call" } }: { link?: { href: string; label: string } | null }) {
  return (
    <section id="final-cta" className="pp-sec" style={{ paddingBottom: "clamp(72px, 9vw, 112px)" }}>
      <div className="pp-in is-text rv flex flex-col items-center text-center">
        <h2 className="pp-h2">{ENDING.title}</h2>
        <p className="pp-sub mt-3">{ENDING.sub}</p>
        <div className="mt-8"><FreeBuildBtn /></div>
        {link && <p className="mt-5 text-[15.5px] text-[#55555F]"><TextLink href={link.href}>{link.label}</TextLink></p>}
      </div>
    </section>
  );
}
