"use client";

import type { ReactNode } from "react";
import SlotChip from "@/components/slots/SlotChip";
import { SWAP_LINE } from "@/lib/slots";

/**
 * Services a client can swap in on /linkedin-authority/, as chips with the swap line.
 * Own copy of the outbound kit's SwapIns so the visitor words stay "service" (round 2, 2026-10-30).
 */
export default function SwapInServices({ ids, note }: { ids: string[]; note?: ReactNode }) {
  return (
    <div className="ps-sheet mt-12 p-6 sm:p-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="ps-h3">Swap in any time</h3>
        <span className="ps-body !text-[14px]">{SWAP_LINE}</span>
      </div>
      <p className="ps-body mt-2 max-w-2xl">
        Each service is a full service on its own. If one isn&apos;t pulling its weight, swap it for one of these next month, or for anything else on the menu.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        {ids.map((id) => (
          <SlotChip key={id} id={id} />
        ))}
      </div>
      {note && <div className="ps-body mt-5 border-t border-[color:var(--border)] pt-4">{note}</div>}
    </div>
  );
}
