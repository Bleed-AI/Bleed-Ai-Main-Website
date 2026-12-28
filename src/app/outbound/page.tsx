import type { Metadata } from "next";
import { generateMetadata as buildMeta } from "@/lib/seo";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import FooterCompact from "@/components/FooterCompact";
import "../home-light.css";
import OutboundConcept from "@/components/outbound/OutboundConcept";
import { outcomeById } from "@/lib/slots";

// Outbound = the approved landing concept (2026-12-24, branch port-outbound). Markup + motion live in
// src/components/outbound/outbound-concept*. No pricing here: the CTA goes to /pricing/. The waitlist button keeps
// the real link /trial/?outcome=outbound (outbound is waitlist only until its live switch is on, Taha ruling #32).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

const outcome = outcomeById("outbound");

export const metadata: Metadata = buildMeta({
  title: `${outcome.name}: ${outcome.title}`,
  description:
    "Meetings with buyers you picked. We find the companies showing the right signals, reach the people who decide by email and LinkedIn, and handle every reply.",
  path: "/outbound",
  noindex: false,
});

// Must match the visible FAQ in outbound-concept.html.ts word for word.
const faqs = [
  {
    q: "Do you send from my domain?",
    a: "No. We send from separate domains we set up and warm ourselves, so your main domain stays clean.",
  },
  {
    q: "Who handles the replies?",
    a: "We do. Every reply is answered in minutes, in your voice, and you choose whether replies wait for your yes or go out on their own. When a buyer is interested, you get the conversation and the meeting.",
  },
  {
    q: "How fast is the first send?",
    a: "Outbound email is opening in small groups. Every campaign sends from its own warmed inboxes, and those take a few weeks to get ready, so we open a few at a time. Join the list and we tell you when your inboxes are ready.",
  },
  {
    q: "What if a market does not bite?",
    a: "We move the work. A new market, a new angle, or a different service altogether, like LinkedIn posts or articles, from the start of the next month. No new contract, no starting over.",
  },
  {
    q: "Is there a contract?",
    a: "No. It is month to month on a card subscription. Move the work at the start of any month, at the same price.",
  },
];

export default function OutboundPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light relative overflow-x-clip">
        <Navigation light />
        <OutboundConcept />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </div>
  );
}
