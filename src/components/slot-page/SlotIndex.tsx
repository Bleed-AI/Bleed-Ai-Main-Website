import Reveal from "@/components/Reveal";
import {
  FREE_EVERY,
  PRICE_LINE,
  SLOT_PRICE,
  SLOTS,
  SWAP_LINE,
  THEMES,
  TRIAL,
  money,
  slotById,
  slotHref,
  unitLabel,
} from "@/lib/slots";
import ServiceSample from "./ServiceSample";
import HomeMotion from "@/components/home/HomeMotion";
import { GiftCard } from "./PaperGift";
import "./slot-paper.css";
import PhoneTrim from "@/components/PhoneTrim";

const PHONE_RULES = [
  { sel: ".sp-hero .sp-sub", max: 15 },
  { sel: ".sp-sec .sp-sub", max: 12 },
  { sel: ".sp-tile p.sp-small", max: 10 },
];

const ROT = ["sp-r1", "sp-r2", "sp-r3"];

/** The /services/ catalogue: every service, grouped by theme (2026-10-30). Public word: service, never slot.
 *  Paper cut-out theme (2026-12-24): words, prices and links unchanged. */
export default function SlotIndex() {
  const live = SLOTS.filter((s) => s.status === "live").length;
  return (
    <>
      <PhoneTrim rules={PHONE_RULES} />
      <section className="sp-hero">
        <div className="sp-in mx-auto max-w-4xl text-center">
          <div className="sp-label">Every service</div>
          <h1 className="sp-h1">
            Pick your services. <span className="sp-em">Swap any of them,</span> any month.
          </h1>
          <p className="sp-sub mx-auto mt-5 max-w-2xl">
            Each service is a full service on its own, with a fixed amount of work every month. Swap any of them next month if it isn't pulling its weight.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <span className="sp-tag">{money(SLOT_PRICE)} a service</span>
            <span className="sp-tag sp-tag-red">Every {FREE_EVERY}th service free</span>
          </div>
          <p className="sp-small mt-4">{PRICE_LINE}. {unitLabel(live)} live today.</p>
          <a href={TRIAL.href} className="hl-btn mt-8">{TRIAL.label}</a>
          <nav className="sp-nav mt-8" aria-label="Themes">
            {THEMES.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="sp-tag">
                {t.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {THEMES.map((t) => {
        const slots = SLOTS.filter((s) => s.theme === t.id);
        return (
          <section key={t.id} id={t.id} className="sp-sec scroll-mt-16">
            <div className="sp-in">
              <Reveal className="mb-10 grid items-center gap-6 md:grid-cols-[1fr_380px]">
                <div className="min-w-0">
                  <div className="sp-label">{unitLabel(slots.length)}</div>
                  <h2 className="sp-h2s">{t.name}</h2>
                  <p className="sp-sub mt-2">{t.blurb}</p>
                </div>
                <ServiceSample theme={t.id} still clip={300} className="hidden md:block" />
              </Reveal>
              <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                {slots.map((s, i) => (
                  <Reveal key={s.id} delay={(i % 3) * 70} className="min-w-0">
                    <a href={slotHref(s.id)} className={`sp-card sp-tile ${ROT[i % 3]}`}>
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <span className="text-[14px] font-semibold text-[color:var(--ink)]">{s.name}</span>
                        {s.status === "soon" && <span className="sp-tag sp-tag-soon">Soon</span>}
                        <span className="sp-small ml-auto">{money(SLOT_PRICE * s.weight)}/mo</span>
                      </div>
                      <h3 className="sp-h3">{s.title}</h3>
                      <p className="sp-small mt-2">{s.monthly}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                        {s.parent && <span className="sp-tag" style={{ fontSize: 12, fontWeight: 500 }}>Add on to {slotById(s.parent).name}</span>}
                        {s.pro && <span className="sp-tag" style={{ fontSize: 12, fontWeight: 500 }}>Pro option</span>}
                        {s.volume && <span className="sp-tag" style={{ fontSize: 12, fontWeight: 500 }}>More volume</span>}
                        {s.passThrough && <span className="sp-tag" style={{ fontSize: 12, fontWeight: 500 }}>+ cost passed through</span>}
                        <span className="sp-go">See it &rarr;</span>
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        );
      })}

      <section className="sp-sec">
        <GiftCard />
      </section>

      <section className="sp-sec sp-last">
        <Reveal className="sp-final mx-auto max-w-[680px]">
          <h2 className="sp-h2">
            Not sure which services? <span className="sp-em">Start with a free build.</span>
          </h2>
          <p className="sp-sub mx-auto mt-4 max-w-xl">
            One finished piece of work, free, before you pay anything. {SWAP_LINE}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={TRIAL.href} className="hl-btn">
              {TRIAL.label}
            </a>
            <a href="/pricing/#builder" className="sp-btn2">
              Build your own
            </a>
          </div>
        </Reveal>
      </section>
      <HomeMotion />
    </>
  );
}
