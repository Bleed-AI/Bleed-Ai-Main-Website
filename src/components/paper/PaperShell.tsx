import type { ReactNode } from "react";
import PaperNavigation from "./PaperNavigation";
import PaperFooter from "./PaperFooter";
import Motion from "./Motion";
import "@/app/home-light.css";
import "@/app/paper.css";
import "./paper-phone.css";

/** The new pricing page sits in this: skip link, header, main, footer, and the one reveal observer. */
export default function PaperShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="bai-jakarta pp">
      <a href="#main" className="pp-skip">Skip to content</a>
      <div className="bai bai-light">
        <PaperNavigation />
      </div>
      <main id="main" className={`bai bai-light relative overflow-x-clip ${className}`}>{children}</main>
      <PaperFooter />
      <Motion />
    </div>
  );
}
