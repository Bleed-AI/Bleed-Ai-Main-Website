"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { DEFINING_SENTENCE, FACT_SENTENCE } from "@/lib/brand";

const footerLinks = {
  company: [
    { label: "Get recommended by ChatGPT", href: "/shortlisted/" },
    { label: "LinkedIn Authority", href: "/linkedin-authority/" },
    { label: "Outbound", href: "/outbound/" },
    { label: "Inbound Engine", href: "/inbound-engine/" },
    { label: "Pricing", href: "/pricing/" },
    { label: "Your first build free", href: "/free-build/" },
    { label: "Results", href: "/#results-section" },
    { label: "Blog", href: "/blog/" },
  ] as { label: string; href: string; external?: boolean }[],
  platforms: [
    { label: "Clutch", href: "https://clutch.co/profile/bleed-ai" },
    { label: "TechReviewer", href: "https://techreviewer.co/companies/bleed-ai" },
    { label: "LinkedIn", href: "https://pk.linkedin.com/company/bleedai" },
  ],
};

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://pk.linkedin.com/company/bleedai",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z"/>
      </svg>
    ),
  },
];

export default function Footer() {
  const pathname = usePathname();
  const isShortlisted = pathname?.startsWith("/shortlisted") ?? false;
  return (
    <footer className="bg-[var(--bg-secondary)] relative overflow-hidden">
      {/* Top Border Accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#B1130F]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="lg:col-span-6">
              <Image
                src="/images/bleed-ai-logo.svg"
                alt="BleedAI"
                width={140}
                height={40}
                className="h-10 w-auto mb-6"
              />
              {/* What BleedAI is, in the same two sentences on every page (lib/brand.ts). Each sentence is the only
                  child of its <p> so it sits in the HTML as one unbroken piece of text. */}
              {isShortlisted ? (
                <p className="text-white/75 leading-relaxed max-w-sm mb-8">When your buyers ask ChatGPT who to hire, be on the list.</p>
              ) : (
                <div className="max-w-md mb-8">
                  <p className="text-white/75 leading-relaxed">{DEFINING_SENTENCE}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{FACT_SENTENCE}</p>
                </div>
              )}

              {/* Social Links */}
              <div className="flex items-center gap-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full border border-[var(--border-color)] flex items-center justify-center text-white/70 hover:border-[#B1130F] hover:text-[#B1130F] hover:bg-[#B1130F]/5 transition-all duration-300 hover:scale-105"
                    aria-label={link.label}
                  >
                    {link.icon}
                  </a>
                ))}
              </div>

              {/* AI Agency Radar listing badge (Taha OK 2026-11-16). Their condition: the badge stays on the site,
                  linked to our profile, or the listing is taken down. Their SVG updates itself when the ranking changes. */}
              <a
                href="https://aiagencyradar.com/agency/bleedai/"
                target="_blank"
                rel="noopener"
                className="inline-block mt-8 hover:opacity-90 transition-opacity duration-300"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://aiagencyradar.com/badge/v/wide-dark/bleedai.svg"
                  alt="Ranked AI Sales Agencies on AI Agency Radar 2026"
                  width={340}
                  height={102}
                  className="w-72 sm:w-[340px] h-auto"
                  loading="lazy"
                />
              </a>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-8">
                {/* Company */}
                <div>
                  <h4 className="font-display font-semibold text-[var(--text-primary)] mb-5 text-sm uppercase tracking-wider">
                    Quick Links
                  </h4>
                  <ul className="space-y-3">
                    {footerLinks.company.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="text-white/70 hover:text-[#B1130F] transition-colors duration-300 text-sm"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Platforms */}
                <div>
                  <h4 className="font-display font-semibold text-[var(--text-primary)] mb-5 text-sm uppercase tracking-wider">
                    Find Us On
                  </h4>
                  <ul className="space-y-3">
                    {footerLinks.platforms.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white/70 hover:text-[#B1130F] transition-colors duration-300 text-sm inline-flex items-center gap-1"
                        >
                          {link.label}
                          <svg className="w-3 h-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[var(--border-color)]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-white/70">
              &copy; {new Date().getFullYear()} Bleed AI. All rights reserved.
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-white/70">
              <a
                href="/about/"
                className="hover:text-[#B1130F] transition-colors duration-300"
              >
                About
              </a>
              <a
                href="/privacy-policy/"
                className="hover:text-[#B1130F] transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <a
                href="/terms/"
                className="hover:text-[#B1130F] transition-colors duration-300"
              >
                Terms &amp; Conditions
              </a>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                Accepting new clients
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
