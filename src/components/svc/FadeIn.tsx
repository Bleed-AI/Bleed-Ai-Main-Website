"use client";

import { useEffect } from "react";

/** Adds "in" to every .fade element once it enters the screen. One observer for the page. */
export default function FadeIn() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".svc .fade"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
