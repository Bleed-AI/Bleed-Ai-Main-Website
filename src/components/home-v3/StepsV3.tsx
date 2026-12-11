import { FreeWeeksButton } from "@/components/print/Print";
import { FREE_EVERY, money, SLOT_PRICE, TRIAL } from "@/lib/slots";
import AppFrame from "./AppFrame";

/**
 * How it works, redesign 2026-12-11. Reads as a team, not software (Taha, direction DECISIONS #9: every plan has call support).
 * Three steps (a real sequence, so numbers are earned), one short line each,
 * beside a real screenshot of an approved article in the client app. Replaces the three step cards with paragraphs.
 */
const STEPS = [
  { title: `Get ${TRIAL.length} free`, line: `${TRIAL.slots}, made for you to judge. No card.` },
  { title: "We do the work, you approve it", line: "Every piece waits for your yes. Ask for a change in plain words." },
  { title: "Talk to us any time", line: `Every plan includes calls with Taha and the team. ${money(SLOT_PRICE)} a service a month, every ${FREE_EVERY}th free.` },
];

export default function StepsV3() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-4 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <div>
          <h2 className="font-display text-[32px] font-semibold leading-[1.05] text-white sm:text-[44px]">
            A team that <em className="hd-em whitespace-nowrap">does the work</em>
          </h2>
          <ol className="mt-10 space-y-7">
            {STEPS.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[36px_1fr] gap-4">
                <span className="font-display flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[15px] font-semibold text-white tabular-nums">
                  {i + 1}
                </span>
                <div>
                  <div className="text-[18px] font-semibold text-white">{s.title}</div>
                  <div className="mt-1 text-[15.5px] leading-snug text-[#a3a6b8]">{s.line}</div>
                </div>
              </li>
            ))}
          </ol>
          <FreeWeeksButton className="mt-10 w-full sm:w-auto sm:px-8" />
        </div>

        <AppFrame
          src="/images/redesign/app-article-approved.png"
          phoneSrc="/images/redesign/app-article-approved-phone.png"
          alt="Example from the BleedAI client app: an article approved by the client, ready to publish on their site"
          path="app.bleedai.com/content"
        />
      </div>
    </section>
  );
}
