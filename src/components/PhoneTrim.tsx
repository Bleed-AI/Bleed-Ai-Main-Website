"use client";

import { useEffect } from "react";
import "./phone-sub.css";

/**
 * Phone-only short sub text (Sophiya 2026-12-25). Desktop keeps the full text.
 * For each rule: on a phone-width screen, a paragraph over `max` words is cut down to its first sentence that fits
 * (or its first clause), and hidden when nothing fits. Words are only ever removed, never added. The full text is kept in
 * data-full and restored on a wide screen. Every change is pushed to window.__phoneTrimLog for the review table.
 */
export type TrimRule = { sel: string; max: number; clause?: boolean }; // clause: a hero line may fall back to its first clause

declare global {
  interface Window {
    __phoneTrimLog?: { sel: string; section: string; full: string; phone: string }[];
  }
}

const wc = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function shorten(text: string, max: number, allowClause: boolean): string | null {
  const t = text.replace(/\s+/g, " ").trim();
  if (wc(t) <= max) return t;
  const sentences = t.match(/[^.!?]+[.!?]+(?=\s|$)/g) || [t];
  const first = sentences[0].trim();
  if (wc(first) <= max) return wc(first) >= 4 ? first : null; // a fragment under 4 words says nothing: hide instead
  if (!allowClause) return null;
  const clause = first.split(/[,;:]\s|\s[-–—]\s/)[0].replace(/[,;:]$/, "");
  if (wc(clause) >= 7 && wc(clause) <= max && clause !== first && !/^(when|if|after|before|once|as|while)\b/i.test(clause)) return clause.replace(/[.!?]*$/, "") + ".";
  return null;
}

export default function PhoneTrim({ rules }: { rules: TrimRule[] }) {
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const apply = () => {
      const log: NonNullable<Window["__phoneTrimLog"]> = [];
      for (const { sel, max, clause } of rules) {
        document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
          if (el.dataset.ptDone === undefined && el.dataset.full === undefined) el.dataset.full = el.innerHTML;
          const full = el.dataset.full ?? el.innerHTML;
          if (!mq.matches) {
            if (el.dataset.ptDone !== undefined) {
              el.innerHTML = full;
              el.classList.remove("pt-hide");
              delete el.dataset.ptDone;
            }
            return;
          }
          if (el.dataset.ptDone !== undefined) return;
          const text = (el.textContent || "").replace(/\s+/g, " ").trim();
          if (wc(text) <= max) return;
          const short = shorten(text, max, !!clause);
          const section =
            (el.closest("section,header,.walk,.lcx") || el.parentElement)?.querySelector("h1,h2")?.textContent?.replace(/\s+/g, " ").trim() || "";
          const plain = el.children.length === 0;
          if (short && plain) el.textContent = short;
          else el.classList.add("pt-hide");
          el.dataset.ptDone = "1";
          log.push({ sel, section, full: text, phone: short && plain ? short : "(hidden)" });
        });
      }
      if (log.length) window.__phoneTrimLog = [...(window.__phoneTrimLog || []), ...log];
    };
    apply();
    const t = window.setTimeout(apply, 1200);
    mq.addEventListener("change", apply);
    return () => {
      window.clearTimeout(t);
      mq.removeEventListener("change", apply);
    };
  }, [rules]);
  return null;
}
