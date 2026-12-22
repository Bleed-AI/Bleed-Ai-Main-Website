import SiteFooter from "./SiteFooter";

// Shared dark footer for every page except the homepage (which uses FooterCompact, same layout on paper).
// What BleedAI is, in words, is not shown in the footer any more (Sophiya 2026-12-22); lib/brand.ts still feeds meta and structured data.
export default function Footer() {
  return <SiteFooter dark />;
}
