"use client";

import { useRef, useState } from "react";
import { SERVICE_MONTHS } from "@/lib/site-copy";

/** Months 1, 2, 3 for the five services a plan is built from. Tabs are real buttons with arrow-key support. */
export default function MonthsTabs() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const s = SERVICE_MONTHS[i];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : SERVICE_MONTHS.length - 1)) % SERVICE_MONTHS.length;
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Services" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0" onKeyDown={onKey}>
        {SERVICE_MONTHS.map((x, k) => (
          <button
            key={x.id}
            ref={(el) => {
              tabs.current[k] = el;
            }}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={k === i}
            aria-controls={`panel-${x.id}`}
            tabIndex={k === i ? 0 : -1}
            onClick={() => setI(k)}
            className={`shrink-0 rounded-full px-5 py-3 text-[15px] font-semibold transition-colors ${
              k === i ? "bg-[var(--ink)] text-white" : "bg-white text-[var(--ink2)] hover:text-[var(--ink)]"
            }`}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${s.id}`} aria-labelledby={`tab-${s.id}`} className="mt-8">
        <p className="m-0 text-[18px] font-medium text-[var(--ink)]">{s.oneLine}</p>
        <ol className="m-0 mt-6 grid list-none gap-4 p-0 md:grid-cols-3">
          {s.months.map((m, k) => (
            <li key={m.label} className="card relative p-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="display text-[34px] leading-none text-[var(--red)]">{k + 1}</span>
                <span className="text-[15px] font-semibold text-[var(--ink)]">{m.label}</span>
              </div>
              <p className="m-0 text-[16px] leading-relaxed">{m.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-dashed border-[#d6d0c6] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 text-[15px] text-[var(--ink2)]">
            <span className="font-semibold text-[var(--ink)]">What we don&apos;t promise: </span>
            {s.notPromised}
          </p>
          <a href={`/services/${s.slot}/`} className="quiet shrink-0 text-[15px]">
            More on {s.name}
          </a>
        </div>
      </div>
    </div>
  );
}
