"use client";

import Image from "next/image";

/**
 * Compact paper footer for the redesign preview homepage (K-FOOTER.md spec, 2026-12-22). Three rows: brand + blurb + badge,
 * the eight main links, then legal and find-us. Ink and grey on paper, red on hover. The blurb is the first nine words of the
 * brand defining sentence (no price). The AI Agency Radar badge stays, linked to our profile (their condition).
 */
const MAIN = [
  { label: "Get recommended by ChatGPT", href: "/shortlisted/" },
  { label: "LinkedIn Authority", href: "/linkedin-authority/" },
  { label: "Outbound", href: "/outbound/" },
  { label: "Inbound Engine", href: "/inbound-engine/" },
  { label: "First build free", href: "/free-build/" },
  { label: "Pricing", href: "/pricing/" },
  { label: "Results", href: "/#results-section" },
  { label: "Blog", href: "/blog/" },
];
const FIND = [
  { label: "Clutch", href: "https://clutch.co/profile/bleed-ai" },
  { label: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai" },
  { label: "LinkedIn", href: "https://pk.linkedin.com/company/bleedai" },
];
const LEGAL = [
  { label: "About", href: "/about/" },
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms", href: "/terms/" },
];
const link = "transition-colors duration-150 hover:text-[#C4161C] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C4161C]";

export default function FooterCompact() {
  return (
    <footer className="border-t-2 border-[#0E0E10] bg-[#F4F1EA] text-[#0E0E10]">
      <div className="mx-auto max-w-[1120px] px-4 pb-5 pt-6 md:px-6 md:pt-7">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
            <Image src="/images/bleed-ai-logo.svg" alt="BleedAI" width={96} height={24} className="h-[22px] w-auto self-start brightness-0 md:h-6" />
            <p className="max-w-[28ch] text-[14px] leading-snug md:max-w-none">BleedAI is the last marketing team you&apos;ll ever hire.</p>
          </div>
          <a href="https://aiagencyradar.com/agency/bleedai/" target="_blank" rel="noopener" className="inline-block self-start transition-opacity hover:opacity-90">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://aiagencyradar.com/badge/v/wide-light/bleedai.svg" alt="Ranked AI Sales Agencies on AI Agency Radar 2026" width={187} height={56} className="h-12 w-auto md:h-14" loading="eager" />
          </a>
        </div>

        <nav aria-label="Footer" className="mt-5 grid grid-cols-2 gap-x-6 text-[13px] font-medium md:flex md:flex-wrap md:gap-x-6 md:gap-y-1">
          {MAIN.map((l) => (
            <a key={l.href} href={l.href} className={`py-[7px] md:py-1 ${link}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className="mt-3 flex flex-col gap-2 border-t border-[#0E0E10]/15 pt-3 text-[12px] text-[#5B5B66] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>&copy; 2026 Bleed AI</span>
            {LEGAL.map((l) => (
              <a key={l.href} href={l.href} className={`py-1 ${link}`}>
                {l.label}
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {FIND.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={`py-1 ${link}`}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
