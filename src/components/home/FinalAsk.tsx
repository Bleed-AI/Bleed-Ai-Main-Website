import { TRIAL } from "@/lib/slots";
import { PenArrow, PenUnderline } from "./Pen";

export default function FinalAsk() {
  return (
    <section id="final-cta" className="relative bg-[var(--p-table)] py-[64px] lg:py-[120px]">
            <div className="rv mx-auto flex max-w-[680px] flex-col items-center px-5 text-center">
        <h2 className="text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[color:var(--p-ink)] lg:text-[40px] lg:leading-[48px]">
          <span className="relative inline-block">
            Your next customer is already looking.
            <PenUnderline className="final-line" delay={300} />
          </span>
        </h2>
        <p className="mt-4 text-[18px] text-[color:var(--p-sub)] lg:text-[20px]">Be the company they find first.</p>
        <a href={TRIAL.href} data-penn-cta="" className="hl-btn mt-8">
          {TRIAL.label}
          <PenArrow className="btn-arrow" />
        </a>
      </div>
    </section>
  );
}
