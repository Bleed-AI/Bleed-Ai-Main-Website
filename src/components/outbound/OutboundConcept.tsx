"use client";

import { useEffect } from "react";
import "./outbound-concept.css";
import { OUTBOUND_HTML } from "./outbound-concept.html";
import { initOutbound } from "./outbound-concept-motion";
import PhoneTrim, { type TrimRule } from "@/components/PhoneTrim";

const RULES: TrimRule[] = [
  { sel: ".ob-hero p.lead", max: 15 },
  { sel: ".ob-hero p.hint", max: 12 },
  { sel: ".ob .head p", max: 12 },
  { sel: ".ob-step .txt > p:not(.ob-out)", max: 10 },
];

// The approved Outbound concept (hero, walk, sending setup, before/after, proof, quotes, FAQ, CTA).
// Markup is static (SEO sees it); the motion script attaches after mount and cleans up on leave.
export default function OutboundConcept() {
  useEffect(() => initOutbound(), []);
  return (
    <>
      <div className="ob" dangerouslySetInnerHTML={{ __html: OUTBOUND_HTML }} />
      <PhoneTrim rules={RULES} />
    </>
  );
}
