import type { Metadata } from 'next';
import { generateMetadata } from '@/lib/seo';

export const metadata: Metadata = generateMetadata({
  title: "Book a Free Strategy Call",
  description: "Book a free call to plan your marketing: AI search, LinkedIn, your website and outbound. Start with the services you need, or get your first build free.",
  path: "/book-call",
  keywords: [
    "book call",
    "free strategy call",
    "marketing team",
    "First build free",
    "outbound consultation",
    "schedule meeting",
    "free consultation"
  ],
});

import PaperShell from "@/components/paper-sub/PaperShell";
import { BookedFrame, BookedSlip, BookedText } from "@/components/plan-builder/booked";
import TrustStrip from "@/components/home/TrustStrip";

// One-action page (STYLE-GUIDE-PAPER 7.3, SUBPAGES-24DEC/PRINCIPLES.md): one line, the calendar, a little proof.
export default function BookCall() {
  return (
    <PaperShell>
      <section className="ps-hero ps-wrap">
        <div className="ps-center" style={{ maxWidth: 960 }}>
          <h1 className="ps-h1 mb-6">
            <BookedText plain="Book your free strategy call" booked="Pick a time. Taha has your plan." />
          </h1>
          <p className="ps-lead ps-center"><BookedText plain="We look at where your buyers find you, then pick what to run first." booked="Your strategy call, 15 minutes. What we would keep, change or leave out, and what happens in week one." /></p>
          <BookedSlip className="mx-auto mt-6 grid max-w-[620px] gap-1 rounded-md bg-[#F4F1EA] px-5 py-4 text-left text-[15px] leading-snug text-[#0E0E10] [&_b]:text-[18px]" />
        </div>

        <div className="ps-cal mt-12" style={{ maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
          <BookedFrame
            src="https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial?embed_domain=bleedai.com&embed_type=Inline&text_color=000000&primary_color=b1130f&hide_gdpr_banner=1"
            title="Schedule a call"
            className="w-full"
          />
        </div>
      </section>

      <div className="ps-blk ps-last">
        <TrustStrip />
      </div>
    </PaperShell>
  );
}
