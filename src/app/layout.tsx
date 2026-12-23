import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import StartModal from "@/components/start/StartModal";
import { generateMetadata, organizationSchema, viewport as defaultViewport } from "@/lib/seo";
import { BRAND_DESCRIPTION } from "@/lib/brand";
import "./globals.css";

export const viewport: Viewport = defaultViewport;

// The homepage description is the defining sentence plus the fact sentence (lib/brand.ts), defining sentence first
// so a cut-off snippet still keeps it. Pages with their own generateMetadata override this.
export const metadata: Metadata = generateMetadata({
  title: "BleedAI | The Last Marketing Team You'll Ever Hire",
  description: BRAND_DESCRIPTION,
  path: "/",
  keywords: [
    "AI outbound marketing",
    "lead generation",
    "outbound campaigns",
    "B2B marketing",
    "email campaigns",
    "sales automation",
    "AI marketing",
    "done-for-you marketing team",
    "AI search visibility",
    "LinkedIn posts"
  ],
});

// One face for the whole site, served from our own domain (no outside font request, no layout jump).
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: "variable" });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <head>
        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-EV5EF53JYP"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-EV5EF53JYP');
            `
          }}
        />

        {/* RB2B Visitor Tracking */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(key) {if (window.reb2b) return;window.reb2b = {loaded: true};var s = document.createElement("script");s.async = true;s.src = "https://b2bjsstore.s3.us-west-2.amazonaws.com/b/" + key + "/" + key + ".js.gz";document.getElementsByTagName("script")[0].parentNode.insertBefore(s, document.getElementsByTagName("script")[0]);}("4N210H5LZL6Z");`
          }}
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon.png?v=2" />
        <link rel="shortcut icon" href="/favicon.png?v=2" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
      </head>
      <body className="bg-white text-[#0E0E10] antialiased" suppressHydrationWarning>
        <ThemeProvider>
          {children}
          <StartModal />
          {/* PopupNotifications retired 2026-10-30: it sold the Sprint with "Limited Spots" (slot model rules). */}
        </ThemeProvider>
      </body>
    </html>
  );
}
