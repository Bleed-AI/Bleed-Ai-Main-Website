import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import "../home-light.css";
import "@/components/outbound/paper-sub.css";
import TrustStrip from "@/components/home/TrustStrip";
import HomeMotion from "@/components/home/HomeMotion";
import PackageSpotlight from "@/components/slots/PackageSpotlight";
import { RoiBand } from "@/components/home/HomeFinalCta";
import InboxExample from "@/components/outbound/InboxExample";
import CostCalcBand from "@/components/outbound/CostCalcBand";
import OutboundQuotes from "@/components/outbound/OutboundQuotes";
import OutboundProof from "@/components/outbound/OutboundProof";
import { OutcomeHero, PageCta, PageFaq, SectionHead } from "@/components/outbound/OutcomeKit";
import { outcomeById, PRICE_LINE } from "@/lib/slots";

// Paper cut-out theme + homepage upgrade (2026-12-24, branch paper-sub-outbound): shorter page, moving flow, one package card. SEO surface, prices and facts unchanged.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

const OUTCOME = "outbound" as const;
const outcome = outcomeById(OUTCOME);
// Outbound is waitlist only until its live switch is on (Taha ruling #32, 2026-11-30): no free weeks promised here.
// The button still goes to the start form (/trial/?outcome=outbound, sent to app.bleedai.com/start), where outbound is the waitlist.
const OUTBOUND_LIST = "Join the outbound list";

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Meetings with buyers you picked. We find the companies showing the right signals, reach the people who decide by email and LinkedIn, and handle every reply.",
  path: "/outbound",
  noindex: false,
});

const faqs = [
  {
    q: "Do you send from my domain?",
    a: "No. We send from separate domains we set up and warm ourselves, so your main domain stays clean.",
  },
  {
    q: "Who handles the replies?",
    a: "We do. Every reply is answered in minutes, in your voice, and a person checks what goes out until you trust it. When a buyer is interested, you get the conversation and the meeting.",
  },
  {
    q: "How fast is the first send?",
    a: "Outbound email is opening in small groups. Every campaign sends from its own warmed inboxes, and those take a few weeks to get ready, so we open a few at a time. Join the list and we tell you when your inboxes are ready.",
  },
  {
    q: "What if a market does not bite?",
    a: "We swap the service. A new market, a new angle, or a different service altogether, like LinkedIn posts or articles, from the start of the next month. No new contract, no starting over.",
  },
  {
    q: "Is there a contract?",
    a: "No. It is month to month on a card subscription. Add, drop or swap services at the start of any month.",
  },
];

export default function OutboundPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />

        <OutcomeHero
          outcome={OUTCOME}
          title={
            <>
              Book meetings with <span className="hd-em">buyers you picked.</span>
            </>
          }
          sub="We find the companies showing the signals your best customers showed, reach the people who decide by email and LinkedIn, and handle every reply until a call is on your calendar."
          buttonLabel={OUTBOUND_LIST}
          hint="Every campaign sends from its own warmed inboxes, and those take a few weeks to get ready, so we open a few at a time."
        />
        <TrustStrip />

        {/* The actual work: the email goes out, the buyer replies, we answer, the meeting lands */}
        <section className="ps-sec">
          <SectionHead
            title={
              <>
                One email. <span className="hd-em">One meeting.</span>
              </>
            }
            sub="When a buyer replies, we answer within minutes and book the call. You just show up."
          />
          <div className="ps-wrap" style={{ maxWidth: 860 }}>
            <InboxExample />
          </div>
        </section>

        <OutboundProof />
        <OutboundQuotes />

        <section id="packages" className="ps-sec scroll-mt-24">
          <div className="ps-wrap">
            <SectionHead
              title={
                <>
                  Start with a test. <span className="hd-em">Keep what works.</span>
                </>
              }
              sub={`Test one market on four services, with email and LinkedIn on the same buyers, where the fourth is free. ${PRICE_LINE}.`}
            />
            <PackageSpotlight outcome={OUTCOME} showTrial={false} />
          </div>
        </section>

        <section className="ps-sec !px-0">
          <RoiBand />
          <CostCalcBand />
        </section>

        <PageFaq items={faqs} />

        <PageCta
          outcome={OUTCOME}
          title={
            <>
              Outbound email is opening in <span className="hd-em">small groups.</span>
            </>
          }
          sub="Join the list and we tell you when your inboxes are ready."
          buttonLabel={OUTBOUND_LIST}
          footnote={false}
        />
        <HomeMotion />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
