
/** The all-in-one line and the unique selling point, big (STYLE-GUIDE-PAPER row 22: the gift line is locked, copied from HowPrice.tsx). */
export function GiftCard() {
  return (
    <div className="sp-in grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="rv min-w-0">
        <h2 className="sp-h2">Stop hiring a different team for every channel.</h2>
        <p className="sp-sub mt-4 max-w-[520px]">We run all of it, and you only deal with us.</p>
      </div>
      <div className="rv price-card sk min-w-0">
        <div className="usp-big">Move the work any month.</div>
        <p className="gift-line mt-2 flex items-center gap-2 text-[18px] font-semibold text-[color:var(--ink)]">
          At the same price
        </p>
        <a href="/pricing/" className="sp-link mt-5 inline-flex min-h-[44px] items-center">See plans and prices</a>
      </div>
    </div>
  );
}

export interface Faq { q: string; a: string }

/** Short, casual FAQ (native details rows, styled by .faq-l in home-light.css). */
export function ServiceFaq({ items }: { items: Faq[] }) {
  return (
    <div className="mx-auto max-w-[760px]">
      <h2 className="sp-h2 rv text-center">Common questions.</h2>
      <div className="faq-l rv mt-8 border-t border-[color:var(--border)]">
        {items.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
