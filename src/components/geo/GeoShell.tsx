import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import SiteFooterPaper from "@/components/SiteFooterPaper";
import HomeMotion from "@/components/home/HomeMotion";
import { jakarta } from "@/app/blog/_paper/font";
import "@/app/home-light.css";
import "@/app/paper.css";
import "./geo.css";

/** The /shortlisted page frame: this branch's header, Taha's paper footer (new file, this page only), the reveal observer. */
export default function GeoShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${jakarta.variable} bai-jakarta pp`}>
      <a href="#main" className="pp-skip">Skip to content</a>
      <Navigation light />
      <main id="main" className="bai bai-light relative overflow-x-clip">{children}</main>
      <SiteFooterPaper />
      <HomeMotion />
    </div>
  );
}
