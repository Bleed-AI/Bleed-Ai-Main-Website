"use client";

import { useRef, useState } from "react";
import { FREE_EVERY, freeSlots, money, PRICE_LINE, priceFor, SLOT_PRICE, slotById, slotHref, unitLabel } from "@/lib/slots";

/** Paper version of SlotChip (slots/SlotChip.tsx stays as it is for the other pages). Same words, same tooltip. */
export function PaperChip({ id, qty = 1, size = "md" }: { id: string; qty?: number; size?: "sm" | "md" }) {
  const s = slotById(id);
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);
  const wrap = useRef<HTMLSpanElement | null>(null);
  const show = () => {
    const r = wrap.current?.getBoundingClientRect();
    if (r) setAlignRight(r.left + 276 > window.innerWidth);
    setOpen(true);
  };
  return (
    <span ref={wrap} className="relative inline-block" onMouseEnter={show} onMouseLeave={() => setOpen(false)} onFocus={show} onBlur={() => setOpen(false)}>
      <a href={slotHref(id)} className="sp-tag" style={{ minHeight: size === "sm" ? 36 : 40 }}>
        {qty > 1 ? `${qty} x ` : ""}
        {s.name}
        {s.status === "soon" && <span className="sp-tag sp-tag-soon">Soon</span>}
      </a>
      {open && (
        <span role="tooltip" className="sp-tip" style={alignRight ? { right: 0 } : { left: 0 }}>
          <b>{s.title}</b>
          <span style={{ display: "block", marginBottom: 6 }}>{s.monthly}</span>
          {s.tooltip}
        </span>
      )}
    </span>
  );
}

/** Paper version of SlotMeter: red paper boxes, every 4th one white and marked Free. */
export function PaperMeter({ count }: { count: number }) {
  const boxes = Array.from({ length: count }, (_, i) => (i + 1) % FREE_EVERY === 0);
  const free = freeSlots(count);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2" aria-label={`${unitLabel(count)}, ${free} free`}>
        {boxes.map((isFree, i) => (
          <span key={i} className={`sp-box ${isFree ? "sp-free" : ""}`}>
            {isFree ? "Free" : "."}
          </span>
        ))}
      </div>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="text-[32px] font-semibold leading-none tracking-[-0.02em] text-[color:var(--ink)]">{money(priceFor(count))}</span>
        <span className="sp-small">a month</span>
        <span className="sp-small">
          {unitLabel(count)} at {money(SLOT_PRICE)}
          {free > 0 ? `, ${free} free` : ""}
        </span>
      </div>
      <span className="sp-small">{PRICE_LINE}</span>
    </div>
  );
}
