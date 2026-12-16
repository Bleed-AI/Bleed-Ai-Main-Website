import { DEFINING_SENTENCE } from "@/lib/brand";

// Footer, rebuilt 2026-12-16 (campaign-master Notion 438ddcc6) for the service-company site. Shared by every page,
// light or dark, so it carries its own colours (ink background) and never reads the .svc tokens.
// Cut on purpose: the "$495 a month per service" fact line (direction call V6: no per-service price printed), the
// "Pricing" and "2 free weeks" links, the all-caps headings and the pulsing "accepting clients" dot.
// The defining sentence (lib/brand.ts, Taha's wording, T1) stays, as the only child of its <p>.

const COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Work with us",
    links: [
      { label: "Get your first build free", href: "/free-build/" },
      { label: "Services", href: "/services/" },
      { label: "Healthtech", href: "/healthtech/" },
      { label: "Outbound on its own", href: "/outbound/" },
    ],
  },
  {
    title: "About us",
    links: [
      { label: "Team", href: "/team/" },
      { label: "How we work", href: "/#how" },
      { label: "Blog", href: "/blog/" },
      { label: "About", href: "/about/" },
    ],
  },
  {
    title: "Find us on",
    links: [
      { label: "LinkedIn", href: "https://www.linkedin.com/company/bleedai", external: true },
      { label: "Clutch", href: "https://clutch.co/profile/bleed-ai", external: true },
      { label: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai", external: true },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#15120f] text-white" style={{ fontFamily: "'General Sans', system-ui, sans-serif" }}>
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr] lg:gap-16">
          <div>
            <a href="/" className="flex min-h-[44px] items-center gap-2.5 text-white no-underline" aria-label="BleedAI home">
              <img src="/favicon.png?v=2" alt="" width={30} height={30} className="h-[30px] w-[30px]" />
              <span className="text-[22px] font-semibold leading-none" style={{ fontFamily: "'Clash Display', 'General Sans', sans-serif" }}>
                BleedAI
              </span>
            </a>
            <p className="mb-0 mt-5 max-w-[440px] text-[16px] leading-relaxed text-white/75">{DEFINING_SENTENCE}</p>
            <a
              href="/free-build/"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#b1130f] px-6 py-3.5 text-[15px] font-semibold text-white no-underline transition-colors hover:bg-[#8e0f0c]"
            >
              Get your first build free <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {COLS.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <p className="m-0 text-[14px] font-medium text-white/55">{c.title}</p>
                <ul className="m-0 mt-4 list-none space-y-1 p-0">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-flex min-h-[40px] items-center text-[15px] text-white/85 no-underline transition-colors hover:text-white"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[14px] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0">&copy; 2026 Bleed AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy-policy/" className="text-white/70 no-underline hover:text-white">Privacy</a>
            <a href="/terms/" className="text-white/70 no-underline hover:text-white">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
