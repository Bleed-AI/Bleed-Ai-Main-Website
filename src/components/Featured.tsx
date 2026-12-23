"use client";

import Image from "next/image";

// "As featured in": a small grey line and one paper tag (paper cut-out theme). Used only by /book-call/.
export default function Featured() {
  return (
    <section className="ps-blk ps-wrap ps-last">
      <div className="ps-featured">
        <p className="ps-lbl">As Featured In</p>
        <a
          href="https://usawire.com/cold-to-sold-how-bleed-ai-creates-predictable-b2b-pipeline-in-2025/"
          target="_blank"
          rel="noopener noreferrer"
          className="trust-tag"
        >
          <Image src="/images/usawire-logo.png" alt="USA Wire" width={150} height={40} className="ink-mark h-8 w-auto" />
        </a>
      </div>
    </section>
  );
}
