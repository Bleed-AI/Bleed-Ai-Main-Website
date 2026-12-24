"use client";

import { useEffect, useRef } from "react";
import { LCX_HTML } from "./gen/lcx-html";
import { LCX_JS } from "./gen/lcx-js";
import "./gen/lcx.css";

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
  return <div ref={ref} className="lcx" dangerouslySetInnerHTML={{ __html: LCX_HTML }} suppressHydrationWarning />;
}
