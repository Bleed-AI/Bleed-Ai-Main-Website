import { TRIAL } from "@/lib/slots";
import { PenArrow, PenUnderline } from "./Pen";

export default function FinalAsk() {
  return (
    <section id="final-cta" className="relative bg-white py-[72px] lg:py-[120px]">
            <div className="rv mx-auto flex max-w-[680px] flex-col items-center px-5 text-center">
        <h2 className="text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">
          <span className="relative inline-block">
            Tell us what to build first.
            <PenUnderline className="final-line" delay={300} />
          </span>
        </h2>
        <a href={TRIAL.href} data-penn-cta="" className="hl-btn mt-8">
          {TRIAL.label}
          <PenArrow className="btn-arrow" />
        </a>
      </div>
    </section>
  );
}
