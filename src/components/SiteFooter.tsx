import Image from "next/image";

/**
 * Medium footer, shared by the homepage (light paper) and every other page (dark). Left: ink or white logo lockup and the
 * AI Agency Radar badge (local copy, their condition: stays, linked to our profile). Right: four short link columns. Then a
 * thin divider and the legal row. No description text (Sophiya 2026-12-22).
 */
const COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Services",
    links: [
      { label: "Get recommended by ChatGPT", href: "/shortlisted/" },
      { label: "LinkedIn Authority", href: "/linkedin-authority/" },
      { label: "Outbound", href: "/outbound/" },
      { label: "Inbound Engine", href: "/inbound-engine/" },
    ],
  },
  {
    title: "Start here",
    links: [
      { label: "First build free", href: "/free-build/" },
      { label: "Pricing", href: "/pricing/" },
      { label: "Results", href: "/#results-section" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about/" },
      { label: "Blog", href: "/blog/" },
      { label: "Clutch", href: "https://clutch.co/profile/bleed-ai", external: true },
      { label: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai", external: true },
    ],
  },
];

// paper-allow: the OLD dark site footer (dark prop). Only the paper (light) path is themed.
const OLD_FOOT = {
  ink: "text-white", // paper-allow: old dark site
  grey: "text-white/65", // paper-allow: old dark site
  shell: "relative bg-[var(--bg-secondary)] text-white", // paper-allow: old dark site
  rule: "border-white/15", // paper-allow: old dark site
};

export default function SiteFooter({ dark = false }: { dark?: boolean }) {
  const ink = dark ? OLD_FOOT.ink : "text-[color:var(--p-ink)]";
  const grey = dark ? OLD_FOOT.grey : "text-[color:var(--p-sub)]";
  const hover = "transition-colors duration-150 hover:text-[color:var(--p-red-text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--p-red-text)]";
  return (
    <footer className={dark ? OLD_FOOT.shell : "border-t border-[var(--p-paper-line2)] bg-[var(--p-paper)] text-[color:var(--p-ink)]"}>
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-8 lg:pb-10 lg:pt-[72px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:justify-between lg:gap-12">
          <div className="flex flex-col items-start gap-7">
            <Image
              src={dark ? "/images/bleed-ai-logo.svg" : "/images/bleed-ai-logo-ink.svg"}
              alt="BleedAI"
              width={140}
              height={48}
              className={`h-10 w-auto ${dark ? "" : "p-logo-light"}`}
            />
            {!dark && (
              <Image src="/images/bleed-ai-logo.svg" alt="" aria-hidden="true" width={140} height={48} className="p-logo-dark h-10 w-auto" />
            )}
            <a href="https://aiagencyradar.com/agency/bleedai/" target="_blank" rel="noopener" className="inline-block transition-opacity hover:opacity-90">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dark ? "/images/ai-agency-radar-badge-dark.svg" : "/images/ai-agency-radar-badge-light.svg"}
                alt="Ranked #13 in AI Sales Agencies, AI Agency Radar 2026"
                width={340}
                height={102}
                className={`h-auto w-[260px] lg:w-[340px] ${dark ? "" : "p-logo-light"}`}
                loading="eager"
              />
              {!dark && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src="/images/ai-agency-radar-badge-dark.svg" alt="" aria-hidden="true" width={340} height={102} className="p-logo-dark h-auto w-[260px] lg:w-[340px]" loading="eager" />
              )}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-3 lg:flex-1 lg:max-w-[640px] lg:justify-items-start lg:gap-x-12">
            {COLS.map((c) => (
              <div key={c.title}>
                <h4 className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${grey}`}>{c.title}</h4>
                <ul className="mt-3 flex flex-col gap-0.5 lg:gap-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`inline-flex min-h-[44px] items-center text-[15px] lg:min-h-0 ${ink} ${hover}`}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className={`mt-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-0 border-t pt-4 text-[13px] ${grey} ${dark ? OLD_FOOT.rule : "border-[var(--p-hair)]"}`}>
          <div className="flex flex-wrap items-center gap-x-6">
            <span className="py-3">&copy; Bleed AI 2021 to 2026.</span>
            <a href="/privacy-policy/" className={`inline-flex min-h-[44px] items-center lg:min-h-0 ${hover}`}>Privacy Policy</a>
            <a href="/terms/" className={`inline-flex min-h-[44px] items-center lg:min-h-0 ${hover}`}>Terms</a>
          </div>
          <a
            href="https://pk.linkedin.com/company/bleedai"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={`-mr-3 inline-flex h-11 w-11 items-center justify-center ${ink} ${hover}`}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M8 10.5V16M8 7.8v.1M12 16v-5.5M12 12.8c0-1.4 1-2.3 2.3-2.3S16.5 11.3 16.5 13V16" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
