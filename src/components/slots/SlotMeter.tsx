import { unitLabel } from "@/lib/slots";

/**
 * How many services a ready-made plan holds, as boxes. No price: what a plan costs is printed on /pricing/ only
 * (30 Dec 2026, the free 4th service is retired). Public word: "service", never "slot".
 */
export default function SlotMeter({ count, compact = false }: { count: number; compact?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className={`rounded-md border border-[#B1130F]/50 bg-[#B1130F]/20 ${compact ? "h-5 w-7" : "h-7 w-10"}`} />
        ))}
      </div>
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
        <span className="font-display text-2xl font-bold text-white">One plan</span>
        <span className="text-[13px] text-[#9099b8]">{unitLabel(count)}, month to month</span>
      </div>
    </div>
  );
}
