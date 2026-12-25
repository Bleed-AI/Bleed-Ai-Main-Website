"use client";

// The approved /shortlisted page (geo-live-artifact, Sophiya 2026-12-24), ported as-is: the markup is server-rendered so
// search engines read every heading and the FAQ, and the artifact's own script then runs for the motion.
// Generated pieces live in liveData.ts and live.css (built by the port script from the artifact; do not hand-edit them).

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LIVE_HTML, LIVE_JS } from "./liveData";
import "./live.css";
import PhoneTrim, { type TrimRule } from "@/components/PhoneTrim";

const RULES: TrimRule[] = [
  { sel: ".gl .hero .in > p", max: 15 },
  { sel: ".gl .head p.sub", max: 12 },
];

export default function GeoLive() {
  useEffect(() => {
    const w = window as unknown as { gsap?: typeof gsap; ScrollTrigger?: typeof ScrollTrigger };
    gsap.registerPlugin(ScrollTrigger);
    w.gsap = gsap;
    w.ScrollTrigger = ScrollTrigger;
    try {
      new Function(LIVE_JS)();
    } catch (e) {
      console.error("shortlisted script failed", e);
    }
    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Caveat:wght@600;700&family=Source+Serif+4:wght@400;500&display=swap" />
      <div className="gl" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: LIVE_HTML }} />
      <PhoneTrim rules={RULES} />
    </>
  );
}
