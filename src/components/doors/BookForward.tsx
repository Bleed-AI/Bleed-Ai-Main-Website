"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Sends /book/ on to the booking page. The meta refresh does the same without JavaScript. */
export default function BookForward() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/book-call");
  }, [router]);
  return <meta httpEquiv="refresh" content="0; url=/book-call" />;
}
