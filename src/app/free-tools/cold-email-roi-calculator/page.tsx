import { FinalCta, PaperShell, Section, SectionHead, Strip, TextLink } from "@/components/paper";
import RoiCalculator from "@/components/RoiCalculator";
import { generateMetadata as genMeta } from "@/lib/seo";
import s from "./roi.module.css";

export const metadata = genMeta({
  title: "Cold Email ROI Calculator | Free Tool",
  description:
    "Project pipeline, revenue, ROI, and cost per meeting from your cold email campaigns. Set your lead volume, deal size, and funnel rates, live results.",
  path: "/free-tools/cold-email-roi-calculator",
  keywords: [
    "cold email ROI calculator",
    "cold email revenue calculator",
    "outbound ROI",
    "pipeline calculator",
    "cost per meeting",
  ],
});

const LEFT_OUT: [string, string][] = [
  ["The first weeks bring nothing.", "New inboxes have to warm up for about two weeks before they send. After that your own sales cycle runs as long as it always does."],
  ["Replies come in clumps.", "At 9 interested replies a month, one month can bring 5 and the next one 14. Judge it over three months."],
  ["It counts a customer's whole value at once.", "If somebody pays you monthly, that money arrives over the time they stay."],
];

export default function ColdEmailRoiCalculatorPage() {
  return (
    <PaperShell>
      <header className={`pp-in ${s.top}`}>
        <h1 className="pp-h1">Feed it cold emails.{" "}<br />Watch <Strip>revenue</Strip> come out.</h1>
        <p className="pp-sub mt-5">Move the sliders and the strip prints your sum. Nothing you type is sent to us.</p>
      </header>
      <div className={`pp-in ${s.calc}`}><RoiCalculator /></div>

      <Section id="left-out">
        <div className={s.left}>
          <div>
            <SectionHead title="What the sum leaves out." />
            <p className="mt-6 text-[17px] leading-[1.6]"><TextLink href="/outbound/">See how we run outbound</TextLink></p>
          </div>
          <dl className={s.list}>
            {LEFT_OUT.map(([t, b]) => <div key={t} className="rv"><dt>{t}</dt><dd>{b}</dd></div>)}
          </dl>
        </div>
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
