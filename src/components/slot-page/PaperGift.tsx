import { FREE_EVERY } from "@/lib/slots";
import { PaperMeter } from "./PaperBits";

/** The all-in-one line and the unique selling point, big (STYLE-GUIDE-PAPER row 22: the gift line is locked, copied from HowPrice.tsx). */
export function GiftCard() {
  return (
    <div className="sp-in grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
      <div className="rv min-w-0">
        <h2 className="sp-h2">Stop hiring a different team for every channel.</h2>
        <p className="sp-sub mt-4 max-w-[520px]">We run all of it, and you only deal with us.</p>
      </div>
      <div className="rv price-card sk min-w-0">
        <div className="usp-big">Every {FREE_EVERY}th service free.</div>
        <p className="gift-line mt-2 flex items-center gap-2 text-[18px] font-semibold text-[color:var(--ink)]">
          (That&apos;s our gift to you)
          <svg className="sp-gift" viewBox="0 0 24 24" width="20" height="20" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4.2 11.3 C 4.1 14.5, 4.4 17.6, 4.3 20.2 C 8.6 20.5, 15.4 20.4, 19.7 20.1 C 19.6 17.5, 19.8 14.4, 19.7 11.2" />
            <g className="gift-lid">
              <path d="M2.8 7.9 C 8 7.6, 16 7.7, 21.3 8 C 21.4 9.2, 21.3 10.3, 21.2 11.4 C 16 11.7, 8 11.6, 2.9 11.3 C 2.7 10.2, 2.7 9, 2.8 7.9 Z" />
              <path d="M12 7.8 C 11.9 5.5, 12.1 3.5, 12 2.8" />
              <path d="M12 7.8 C 10 7.6, 7.6 7.2, 7.5 5.4 C 7.5 3.7, 9.9 3.9, 12 7.8 C 14.1 3.9, 16.5 3.7, 16.5 5.4 C 16.4 7.2, 14 7.6, 12 7.8" />
            </g>
            <path d="M12 11.4 C 12.1 14.5, 11.9 17.6, 12 20.3" />
          </svg>
        </p>
        <div className="mt-6">
          <PaperMeter count={FREE_EVERY} />
        </div>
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
