"use client";

import { useEffect } from "react";
import "./outbound-concept.css";
import { OUTBOUND_HTML } from "./outbound-concept.html";
import { initOutbound } from "./outbound-concept-motion";

// The approved Outbound concept (hero, walk, sending setup, before/after, proof, quotes, FAQ, CTA).
// Markup is static (SEO sees it); the motion script attaches after mount and cleans up on leave.
export default function OutboundConcept() {
  useEffect(() => initOutbound(), []);
  return <div className="ob" dangerouslySetInnerHTML={{ __html: OUTBOUND_HTML }} />;
}
