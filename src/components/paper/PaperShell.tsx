import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";
import SiteFooter from "@/components/SiteFooter";
import HomeMotion from "@/components/home/HomeMotion";
import { jakarta } from "@/app/blog/_paper/font";
import "@/app/home-light.css";
import "@/app/paper.css";

/** Every page sits in this: skip link, header, main, footer, and the one reveal observer. */
export default function PaperShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`${jakarta.variable} bai-jakarta pp`}>
      <a href="#main" className="pp-skip">Skip to content</a>
      <div className="bai bai-light">
        <Navigation light />
      </div>
      <main id="main" className={`bai bai-light relative overflow-x-clip ${className}`}>{children}</main>
      <SiteFooter />
      <HomeMotion />
    </div>
  );
}
