import { FREE_BUILD } from "@/lib/offer";

/** The free way in, beside the title of the pricing page: for somebody who is not ready to pay. The pictures are real pieces of ours. */
export default function FreeDoor() {
  return (
    <section className="fd" aria-labelledby="fd-h">
      <div className="fd-p" aria-hidden="true">
        {/* eslint-disable @next/next/no-img-element */}
        <img src="/images/free-build/article-crawler-check.webp" alt="" width={1050} height={860} />
        <img src="/images/free-build/tool-roi-calculator.webp" alt="" width={1050} height={958} />
        <img src="/images/free-build/post-who-ai-names.webp" alt="" width={800} height={1000} />
      </div>
      <div className="fd-t">
        <h2 id="fd-h">Start free.</h2>
        <p>We make you a list of buyers, an article or a LinkedIn post. No card, no call. You keep it.</p>
        <a className="pp-btn is-ink" href={FREE_BUILD.href}>{FREE_BUILD.label}</a>
        <a className="pp-link" href="/book-call/" data-book-plan="">or book a strategy call</a>
      </div>
    </section>
  );
}
