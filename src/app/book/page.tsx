"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

// Redirect only: nothing to read here. White page (the paper theme's table) so a dark flash never shows before /book-call/ loads.
export default function BookRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/book-call");
  }, [router]);

  return (
    <div className="bai bai-light" style={{ minHeight: "100vh", background: "var(--surface-elevated, #fff)" }}>
      <meta httpEquiv="refresh" content="0; url=/book-call" />
    </div>
  );
}
