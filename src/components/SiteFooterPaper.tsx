import Image from "next/image";
import { DEFINING_SENTENCE, FACT_SENTENCE } from "@/lib/brand";
import { TornEdge } from "@/components/paper/Pieces";

/**
 * The one footer, a torn sheet of paper, for every page.
 * The two sentences that say what BleedAI is are back on every page (lib/brand.ts says why: AI assistants quote the
 * words they meet most often), small and quiet under the logo. The AI Agency Radar badge stays and links to our profile,
 * which is their condition for using it.
 */
const COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "What we do",
    links: [
      { label: "AI search", href: "/shortlisted/" },
      { label: "LinkedIn Authority", href: "/linkedin-authority/" },
      { label: "Outbound", href: "/outbound/" },
      { label: "Inbound Engine", href: "/inbound-engine/" },
      { label: "All services", href: "/services/" },
    ],
  },
  {
    title: "Start here",
    links: [
      { label: "First build free", href: "/free-build/" },
      { label: "Book a call", href: "/book-call/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Results", href: "/#results-section" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Articles", href: "/blog/" },
      { label: "Clutch", href: "https://clutch.co/profile/bleed-ai", external: true },
      { label: "Upwork", href: "https://www.upwork.com/freelancers/~01205b53aeda887582", external: true },
      { label: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai", external: true },
      { label: "LinkedIn", href: "https://pk.linkedin.com/company/bleedai", external: true },
    ],
  },
];

// `dark` is accepted so older pages keep compiling; there is only the paper footer now.
export default function SiteFooter({ fact = FACT_SENTENCE }: { dark?: boolean; fact?: string } = {}) {
  return (
    <footer className="pp-foot">
      <TornEdge tone="paper" seed={9} />
      <div className="pp-in pb-8 pt-14 lg:pb-10 lg:pt-[76px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,400px)_1fr] lg:gap-20">
          <div>
            <a href="/" aria-label="BleedAI, home" className="inline-block">
              <Image src="/images/bleed-ai-logo-ink.svg" alt="BleedAI" width={140} height={48} className="h-10 w-auto" />
            </a>
            <p className="mt-5 text-[15px] leading-[1.6] text-[#45423B]">{DEFINING_SENTENCE}</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#6A6558]">{fact}</p>
            <a href="https://aiagencyradar.com/agency/bleedai/" target="_blank" rel="noopener" className="mt-7 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/ai-agency-radar-badge-light.svg" alt="Ranked AI Sales Agencies on AI Agency Radar 2026" width={340} height={102} className="h-auto w-[250px]" loading="lazy" />
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {COLS.map((c) => (
              <div key={c.title}>
                <h2>{c.title}</h2>
                <ul className="mt-2">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="pp-foot-legal mt-12 flex flex-wrap items-center gap-x-6 border-t border-[#D9D3C5] pt-4 text-[14px] text-[#6A6558]">
          <span className="w-full py-2 sm:w-auto">&copy; BleedAI 2021 to 2026</span>
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/terms/">Terms</a>
        </div>
      </div>
    </footer>
  );
}
