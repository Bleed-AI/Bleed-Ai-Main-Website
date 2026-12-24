import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import { jakarta } from "@/app/blog/_paper/font";
import SiteFooterPaper from "@/components/SiteFooterPaper";
import "@/app/home-light.css";
import "@/app/paper.css";

/** The /shortlisted page frame: this branch's header, Taha's paper footer (new file, this page only), the reveal observer. */
export default function GeoShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${jakarta.variable} bai-jakarta pp`}>
      <div className="bai bai-light"><Navigation light /></div>
      <main id="main">{children}</main>
      <SiteFooterPaper fact="For B2B companies it runs outbound, LinkedIn, AI search, citations, branding and more, month to month." />
    </div>
  );
}
