"use client";

// Small paper-theme pieces shared by /shortlisted and /inbound-engine (2026-12-24).
// Colours come from CSS tokens in paper-sub.css / home-light.css, never typed here.

import { useId, useState, type ReactNode } from "react";

export type PaperQA = { q: string; a: string; more?: boolean };

/** Five questions open to read, the rest behind a "More questions" toggle. All are in the HTML for crawlers. */
export function PaperFaq({ items, title = "Common questions." }: { items: PaperQA[]; title?: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <section id="faq" className="pp-sec snap">
      <div className="pp-in">
        <div className="pp-narrow">
          <h2 className="pp-h2 rv text-center">{title}</h2>
          <div className="faq-l rv mt-8">
            {items.filter((f) => !f.more).map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
            <div id={id} className={`faq-more ${open ? "is-open" : ""}`} aria-hidden={!open}>
              <div className="faq-more-in">
                {items.filter((f) => f.more).map((f) => (
                  <details key={f.q}>
                    <summary tabIndex={open ? 0 : -1}>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
          {items.some((f) => f.more) && (
            <button type="button" className="faq-toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
              {open ? "Fewer questions" : "More questions"}
              <svg viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="var(--red)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 7.5 10 13.5 16 7.5" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

/** Tabs for work samples. The first panel is in the HTML; the others mount when first opened. */
export function WorkTabs({ tabs }: { tabs: { id: string; label: string; node: ReactNode }[] }) {
  const [active, setActive] = useState(tabs[0].id);
  // Sample mocks mount when first opened, so the page stays light; the first tab is in the HTML.
  const [seen, setSeen] = useState<string[]>([tabs[0].id]);
  const pick = (id: string) => { setActive(id); setSeen((v) => (v.includes(id) ? v : [...v, id])); };
  return (
    <div>
      <div role="tablist" aria-label="Work samples" className="pp-tabs">
        {tabs.map((t) => (
          <button key={t.id} type="button" role="tab" id={`tab-${t.id}`} aria-selected={active === t.id} aria-controls={`panel-${t.id}`} onClick={() => pick(t.id)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={active !== t.id} className="pp-panel">
          {seen.includes(t.id) ? t.node : null}
        </div>
      ))}
    </div>
  );
}
