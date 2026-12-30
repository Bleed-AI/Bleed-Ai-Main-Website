import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../home-light.css";
import "../paper.css";
import "@/components/home/home-taha.css";
import "@/components/lab/lab.css";

/** Previews for Sophiya and Taha. Never linked from the site, never in the sitemap, not for search engines. */
export const metadata: Metadata = { title: "Homepage options", robots: { index: false, follow: false } };
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700", "800"] });
export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${jakarta.variable} bai-jakarta`}>{children}</div>;
}
