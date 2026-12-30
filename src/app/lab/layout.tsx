import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Special_Gothic_Condensed_One } from "next/font/google";
import { LOOK } from "@/components/lab/look/script";
import "../home-light.css";
import "../paper.css";
import "@/components/home/home-taha.css";
import "@/components/lab/lab.css";
import "@/components/lab/look/look.css";

/** Previews for Sophiya and Taha. Never linked from the site, never in the sitemap, not for search engines. */
export const metadata: Metadata = { title: "Homepage options", robots: { index: false, follow: false } };
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700", "800"] });
const look = Special_Gothic_Condensed_One({ subsets: ["latin"], variable: "--font-look", display: "swap", weight: "400", preload: false });
export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${jakarta.variable} ${look.variable} bai-jakarta`}><script dangerouslySetInnerHTML={{ __html: LOOK }} />{children}</div>;
}
