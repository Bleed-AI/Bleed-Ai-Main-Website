import { Plus_Jakarta_Sans } from "next/font/google";

// One face for the paper subpages (blog, industries, who-ai-names, legal): same setup as the homepage.
export const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });
