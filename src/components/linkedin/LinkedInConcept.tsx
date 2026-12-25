"use client";

import { useEffect, useRef } from "react";
import { LCX_HTML } from "./gen/lcx-html";
import { LCX_JS } from "./gen/lcx-js";
import "./gen/lcx.css";
import PhoneTrim, { type TrimRule } from "@/components/PhoneTrim";

const RULES: TrimRule[] = [
  { sel: ".lx-hero .wrap p.lead", max: 15 },
  { sel: ".lx-hero .wrap p.hint", max: 12 },
  { sel: ".lx-sec .head > p", max: 12 },
  { sel: ".ways .intro > p", max: 12 },
  { sel: ".svc-t > p", max: 10 },
];

/**
 * The approved /linkedin-authority landing concept (campaign-master landing-concepts/linkedin), ported as is:
 * its markup, its scoped styles (.lcx) and its motion script. Generated, so the page stays identical to the concept.
 * The HTML is static in the export (SEO), the script only adds the motion.
 */
export default function LinkedInConcept() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.run === "1") return;
    el.dataset.run = "1";
    try {
      new Function(LCX_JS)();
    } catch (e) {
      console.error("linkedin concept script failed", e);
    }
  }, []);
  return (
    <>
      <div ref={ref} className="lcx" dangerouslySetInnerHTML={{ __html: LCX_HTML }} suppressHydrationWarning />
      <PhoneTrim rules={RULES} />
    </>
  );
}
