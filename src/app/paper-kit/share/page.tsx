import { generateMetadata as meta } from "@/lib/seo";
import "@/app/home-light.css";
import "@/app/paper.css";
export const metadata = meta({ title: "Share picture", description: "Working page.", path: "/paper-kit/share/", noindex: true });
// Drawn at 1200 x 630 and saved as public/images/og-image.jpg
export default function P() {
  return (
    <main className="bai-jakarta pp-tone-paper" style={{ width: 1200, height: 630, position: "relative", overflow: "hidden" }}>
      <style>{`.penn-dock{display:none}`}</style>
      <div style={{ position: "absolute", left: 70, top: 66, width: 1060, height: 498, background: "#fff", borderRadius: "5px 9px 6px 8px", boxShadow: "9px 11px 0 -1px #FBF9F5, 9px 11px 0 0 rgba(40,32,20,.13), 0 22px 44px rgba(40,32,20,.18)", rotate: "-.5deg" }} />
      <span className="pp-tape" style={{ top: 50, width: 150, height: 36, marginLeft: -75 }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/bleed-ai-logo-ink.svg" alt="" style={{ position: "absolute", left: 122, top: 112, height: 58 }} />
      <p style={{ position: "absolute", left: 122, top: 212, fontSize: 82, lineHeight: 1.17, fontWeight: 600, letterSpacing: "-.03em", color: "#0E0E10" }}>The last <span className="pp-strip">marketing</span><br />team you&apos;ll ever hire.</p>
      <svg viewBox="0 0 800 20" style={{ position: "absolute", left: 122, top: 408, width: 806, height: 20, overflow: "visible" }}><path d="M4 12C140 5 320 4 470 7 600 9 700 11 796 5" fill="none" stroke="#C4161C" strokeWidth="8" strokeLinecap="round" /></svg>
      <p style={{ position: "absolute", left: 124, top: 462, fontSize: 27, fontWeight: 500, color: "#55555F" }}>Be the name buyers and AI assistants bring up.</p>
      <div style={{ position: "absolute", left: 918, top: 404, width: 330, filter: "drop-shadow(-8px 18px 12px rgba(40,32,20,.28))" }}>
        <svg viewBox="0 0 560 578" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", fill: "#19191B" }}><path d="M334 572L556 494L1500 1590L1130 1590Z" /></svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/paper/hand.webp" alt="" style={{ position: "relative", display: "block", width: "100%" }} />
      </div>
    </main>
  );
}
