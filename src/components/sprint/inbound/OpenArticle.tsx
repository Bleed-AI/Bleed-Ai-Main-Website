"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Section, SectionHead } from "@/components/paper";
import { calm } from "./ui";

const NOTES = [
  { n: 1, t: "The answer comes first", b: "Two lines in, the reader has it. That is also the part Google and ChatGPT can quote." },
  { n: 2, t: "A tool inside", b: "They check their own site while they read." },
  { n: 3, t: "Numbers we counted ourselves", b: "We tested 364 companies for this one." },
  { n: 4, t: "It says where it could be wrong", b: "So people can trust the rest." },
];

export default function OpenArticle({ href, meta, children }: { href: string; meta: ReactNode; children: ReactNode }) {
  const pane = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(1);
  useEffect(() => {
    const el = pane.current;
    if (!el) return;
    const f = () => {
      const top = el.getBoundingClientRect().top + el.clientHeight * 0.55;
      let at = 1;
      el.querySelectorAll<HTMLElement>("[data-n]").forEach((m) => { if (m.getBoundingClientRect().top < top) at = Math.max(at, +m.dataset.n!); });
      setNow(at);
    };
    el.addEventListener("scroll", f, { passive: true });
    return () => el.removeEventListener("scroll", f);
  }, []);
  const jump = (n: number) => {
    const el = pane.current, m = el?.querySelector<HTMLElement>(`[data-n="${n}"]`);
    if (!el || !m) return;
    el.scrollTo({ top: el.scrollTop + m.getBoundingClientRect().top - el.getBoundingClientRect().top - 90, behavior: calm() ? "auto" : "smooth" });
    setNow(n);
  };
  return (
    <Section id="article" tone="ink" seed={9} className="ib-art">
      <SectionHead title="Read one of our articles right here." sub="It is live on our own site. Yours would answer the question your buyers keep asking you." />
      <div className="ib-art-g">
        <div className="ib-paper-w">
          <div ref={pane} className="ib-paper" tabIndex={0} role="region" aria-label="The article, scroll to read" data-now={now} data-nosnippet="">
            {meta}
            {children}
          </div>
          <a className="ib-paper-f" href={href}>Open it on its own page</a>
        </div>
        <div className="ib-notes">
          {NOTES.map((x) => (
            <button key={x.n} type="button" className={now === x.n ? "is-on" : ""} aria-pressed={now === x.n} onClick={() => jump(x.n)}>
              <b>{x.t}</b><span>{x.b}</span>
            </button>
          ))}
          <p className="ib-art-p">We sent a health software company one finished article. It was live on their own blog the next day, and they paid for their first month the day after. They saw the work, then hired us.</p>
        </div>
      </div>
    </Section>
  );
}
