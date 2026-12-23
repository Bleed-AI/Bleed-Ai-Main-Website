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
import TrustStrip from "@/components/home/TrustStrip";

// One-action page (STYLE-GUIDE-PAPER 7.3, SUBPAGES-24DEC/PRINCIPLES.md): one line, the calendar, a little proof.
export default function BookCall() {
  return (
    <PaperShell>
      <section className="ps-hero ps-wrap">
        <div className="ps-center" style={{ maxWidth: 960 }}>
          <h1 className="ps-h1 mb-6">
            Book Your <span className="ps-swap">Free Strategy Call</span>
          </h1>
          <p className="ps-lead ps-center">We look at where your buyers find you, then pick what to run first.</p>
        </div>

        <div className="ps-cal mt-12" style={{ maxWidth: 760, marginLeft: "auto", marginRight: "auto" }}>
          <iframe
            src="https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial?embed_domain=bleedai.com&embed_type=Inline&text_color=000000&primary_color=b1130f&hide_gdpr_banner=1"
            width="100%"
            height="700"
            frameBorder="0"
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
