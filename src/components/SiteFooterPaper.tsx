import Image from "next/image";
import { DEFINING_SENTENCE, FACT_SENTENCE } from "@/lib/brand";
import { FREE_BUILD, SERVICES } from "@/lib/offer";
import { TornEdge } from "@/components/paper/Pieces";
import Logo2 from "@/components/lab/look/Logo2";
import "@/app/paper.css";

/**
 * The one footer, a torn sheet of paper, for every page.
 * The two sentences that say what BleedAI is are back on every page (lib/brand.ts says why: AI assistants quote the
 * words they meet most often), small and quiet under the logo. The AI Agency Radar badge stays and links to our profile,
 * which is their condition for using it.
 */
const COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  { title: "What we do", links: SERVICES.map((x) => ({ label: x.name, href: x.href })) },
  {
    title: "Start here",
    links: [
      { label: FREE_BUILD.short, href: FREE_BUILD.href },
      { label: "Book a strategy call", href: "/book-call/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "About", href: "/about/" },
    ],
  },
  {
    title: "Read and use",
    links: [
      { label: "Articles", href: "/blog/" },
      { label: "Who AI names", href: "/who-ai-names/managed-it-providers/" },
      { label: "Email calculator", href: "/free-tools/cold-email-roi-calculator/" },
    ],
  },
  {
    title: "Elsewhere",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/bleedai", external: true },
      { label: "Clutch", href: "https://clutch.co/profile/bleed-ai", external: true },
      { label: "Upwork", href: "https://www.upwork.com/freelancers/~01205b53aeda887582", external: true },
      { label: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai", external: true },
    ],
  },
];

// `dark` is accepted so older pages keep compiling; there is only the paper footer now.
export default function SiteFooter({ fact = FACT_SENTENCE, plain = false }: { dark?: boolean; fact?: string; /** the homepage: straight edge, no badge */ plain?: boolean } = {}) {
  return (
    <footer className="pp-foot">
      {!plain && <TornEdge tone="paper" seed={9} />}
      <div className="pp-in pb-8 pt-14 lg:pb-10 lg:pt-[76px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,360px)_1fr] lg:gap-16">
          <div>
            <a href="/" aria-label="BleedAI, home" className="inline-block">
              <Image src="/images/bleed-ai-logo-ink.svg" alt="BleedAI" width={140} height={48} className="look1-only h-10 w-auto" /><Logo2 h={32} />
            </a>
            <p className="mt-5 text-[15px] leading-[1.6] text-[#45423B]">{DEFINING_SENTENCE}</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-[#6A6558]">{fact}</p>
            {!plain && <a href="https://aiagencyradar.com/agency/bleedai/" target="_blank" rel="noopener" className="mt-7 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/ai-agency-radar-badge-light.svg" alt="Ranked AI Sales Agencies on AI Agency Radar 2026" width={340} height={102} className="h-auto w-[250px]" loading="lazy" />
            </a>}
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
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
          <span className="w-full py-2 text-[13.5px] sm:ml-auto sm:w-auto">Other companies&apos; names and logos are theirs. None of them endorses us.</span>
        </div>
      </div>
    </footer>
  );
}
