import { Plus_Jakarta_Sans } from "next/font/google";
import Navigation from "@/components/Navigation";
import HomeMotion from "@/components/home/HomeMotion";
import FooterCompact from "@/components/FooterCompact";
import "@/app/home-light.css";
import "./paper-sub.css";

// Shared shell for the subpages restyled to the paper cut-out theme (STYLE-GUIDE-PAPER.md section 7.1 step 4):
// one face (Plus Jakarta Sans), light nav, white page, paper footer. Page words, forms and metadata stay in each page.
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export default function PaperShell({ children, nav = true }: { children: React.ReactNode; nav?: boolean }) {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light ps relative overflow-x-clip">
        {nav && <Navigation light />}
        {children}
        <HomeMotion />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
