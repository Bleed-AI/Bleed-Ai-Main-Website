import { packagesFor, pricingHref, type OutcomeId } from "@/lib/slots";
import BuildYourOwnCard from "./BuildYourOwnCard";
import PackageCard from "./PackageCard";

/**
 * The plan grid for one package (outcome): its plans, then Build your own. The Outbound Specialist card is gone with the old
 * prices (30 Dec 2026): more volume is a goal on /pricing/ now.
 */
export default function OutcomePackages({
  outcome,
  animate = false,
  showTrial = true,
}: {
  outcome: OutcomeId;
  animate?: boolean;
  /** false on /outbound/ only, while outbound is waitlist only (ruling #32 2026-11-30). */
  showTrial?: boolean;
}) {
  const pkgs = packagesFor(outcome);
  const cards = pkgs.length + 1;
  const cols = cards >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : cards === 2 ? "mx-auto max-w-4xl md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  const rise = (i: number) => (animate ? { className: "pr-rise", style: { animationDelay: `${i * 80}ms` } } : { className: "" });
  return (
    <div className={`grid gap-6 pt-3 ${cols}`}>
      {pkgs.map((p, i) => (
        <div key={p.id} {...rise(i)}>
          <PackageCard id={p.id} name={p.name} pitch={p.pitch} items={p.items} featured={p.featured} trialOutcome={outcome} showTrial={showTrial} />
        </div>
      ))}
      <div {...rise(cards - 1)}>
        <BuildYourOwnCard href={pricingHref(outcome)} />
      </div>
    </div>
  );
}
