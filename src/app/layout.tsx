import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import NavigationProgress from "@/components/NavigationProgress";
import CursorGlow from "@/components/CursorGlow";
import StartModal from "@/components/start/StartModal";
import { generateMetadata, organizationSchema, viewport as defaultViewport } from "@/lib/seo";
import { BRAND_DESCRIPTION } from "@/lib/brand";
import { TAKE_TYPED_TEXT } from "@/lib/free-build";
import "./globals.css";
import './look-site.css';
import { LOOK } from '@/components/lab/look/script';
import "./phone.css";
import "./phone-global.css";

export const viewport: Viewport = defaultViewport;

// The homepage description is the defining sentence plus the fact sentence (lib/brand.ts), defining sentence first
// so a cut-off snippet still keeps it. Pages with their own generateMetadata override this.
export const metadata: Metadata = generateMetadata({
  title: "BleedAI | The Last Marketing Team You'll Ever Hire",
  description: BRAND_DESCRIPTION,
  path: "/",
  keywords: [
    "done-for-you marketing team",
    "B2B marketing",
    "B2B outbound",
    "inbound marketing",
    "LinkedIn authority",
    "AI visibility",
    "get recommended by ChatGPT"
  ],
});

// Script to set theme before hydration to prevent flash
const themeScript = `
  (function() {
    const theme = localStorage.getItem('bleedai-theme') || 'dark';
    document.documentElement.classList.add(theme);
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: LOOK }} />
        {/* Before analytics: text a visitor typed on another page never stays in the address (src/lib/free-build.ts). */}
        <script dangerouslySetInnerHTML={{ __html: TAKE_TYPED_TEXT }} />

        {/* Google Analytics, only on bleedai.com: previews, the options board and a developer's machine are never counted */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (/(^|\\.)bleedai\\.com$/.test(location.hostname)) { var ga = document.createElement('script'); ga.async = true; ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-EV5EF53JYP'; document.head.appendChild(ga); }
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
            __html: `!function(key) {if (window.reb2b || !/(^|\\.)bleedai\\.com$/.test(location.hostname)) return;window.reb2b = {loaded: true};var s = document.createElement("script");s.async = true;s.src = "https://b2bjsstore.s3.us-west-2.amazonaws.com/b/" + key + "/" + key + ".js.gz";document.getElementsByTagName("script")[0].parentNode.insertBefore(s, document.getElementsByTagName("script")[0]);}("4N210H5LZL6Z");`
          }}
        />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />

        {/* Clash Display (display face) from the Fontshare API, the delivery the ITF Free Font License names. */}
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&display=swap" />

        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
        {/* The fonts of older pages come after the first paint; the pages of 2027 bring their own. */}
        <script dangerouslySetInnerHTML={{ __html: `addEventListener("load",function(){if(document.querySelector(".rb"))return;var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800;900&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500;600&display=swap";document.head.appendChild(l)})` }} />
        <link rel="icon" type="image/png" sizes="64x64" href="/favicon-64.png?v=3" />
        <link rel="shortcut icon" href="/favicon-64.png?v=3" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2" />
      </head>
      <body className="antialiased bg-white dark:bg-[#050508] text-black dark:text-white transition-colors" suppressHydrationWarning>
        <ThemeProvider>
          {/* Site-wide fixed glow layer + cursor glow (uniform bg across every page) */}
          <div className="bai-bg" aria-hidden="true">
            <div className="bai-orb1" />
            <div className="bai-orb2" />
            <div className="bai-orb3" />
          </div>
          <CursorGlow />
          {/* The black loading screen (Preloader) is off since 2026-12-30: it covered every page for a full second, and for good without JavaScript. */}
          <NavigationProgress />
          {children}
          <StartModal />
          {/* PopupNotifications retired 2026-10-30: it sold the Sprint with "Limited Spots" (slot model rules). */}
        </ThemeProvider>
      </body>
    </html>
  );
}
