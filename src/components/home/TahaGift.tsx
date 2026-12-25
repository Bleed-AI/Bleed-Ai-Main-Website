import { FREE_BUILD } from "@/lib/offer";
import Ph from "@/components/home/Ph";
import { Btn, TextLink, Ticks } from "@/components/paper/Pieces";

/** "Your first build is free", the gift band. Copied from Taha's homepage preview (site-paper-2026-12-23), HowPrice.tsx. */
export default function TahaGift() {
  return (
    <section id="free-first-build" className="pp-sec th-gift-sec">
      <div className="pp-in">
        <div className="pp-sheet hm-gift rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/paper/gift-flat.webp" alt="" width={420} height={508} loading="lazy" />
          <div>
            <p className="hm-gift-t">Your first build is free.</p>
            <p className="hm-gift-s">(That&apos;s our gift to you)</p>
            <Ticks items={["One finished piece, made for your company", "Yours to use, whatever you decide", "No card"]} />
          </div>
          <div className="hm-gift-go">
            <Btn href={FREE_BUILD.href}>{FREE_BUILD.label}</Btn>
            <p className="pp-small mt-4"><Ph full="Two minutes: your website and what you want built. We write back within one working day." short="Two minutes. We write back within one working day." /></p>
            <p className="mt-3 text-[15px]"><TextLink href="/blog/ai-search-citation-study-2026/">See a finished article of ours</TextLink></p>
          </div>
        </div>
      </div>
    </section>
  );
}
