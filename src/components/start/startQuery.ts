import { SLOTS, slotById, type PackageItem } from "@/lib/slots";
import { SERVICES } from "@/lib/offer";

/**
 * What the visitor picked, read from a /book-call/ link (the start popup). Links may carry ?services=id:qty,... or
 * ?outcome=<page>. Every button keeps working as a plain link if the popup never loads.
 * 2026-12-30: package names and the price a service are gone from here (they belonged to the offer before the plan from $2,500).
 */
export interface StartLine {
  name: string;
  detail?: string;
}

export interface StartSelection {
  outcome: string;
  pkg: string;
  label: string;
  lines: StartLine[];
}

export const START_CALENDLY = "https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial";
export const START_API = "https://calculator.bleedai.com/api/site-start";
export const START_WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";

/** /trial/ forwards to the free build page, a plain link, never the old self-serve trial start. */
export const isBookCall = (pathname: string) => /^\/book-call\/?$/.test(pathname);

const OUTCOME_NAME: Record<string, string> = { shortlisted: "AI visibility", "linkedin-authority": "Authority", "inbound-engine": "Inbound" };

export function readStartSelection(search: string): StartSelection {
  const q = new URLSearchParams(search);
  const outcome = q.get("outcome") ?? "";
  const pkg = q.get("package") ?? "";
  const empty: StartSelection = { outcome, pkg, label: "", lines: [] };

  const items: PackageItem[] = (q.get("services") ?? q.get("slots") ?? "")
    .split(",")
    .map((p) => p.split(":"))
    .filter(([id]) => SLOTS.some((s) => s.id === id))
    .map(([id, qty]) => ({ slot: id, qty: Math.max(1, parseInt(qty || "1", 10) || 1) }));
  if (items.length) {
    return { ...empty, label: items.length === 1 ? slotById(items[0].slot).name : "Your picks", lines: items.map((it) => ({ name: slotById(it.slot).name })) };
  }
  const label = OUTCOME_NAME[outcome] ?? SERVICES.find((s) => s.id === outcome)?.name ?? "";
  return { ...empty, label };
}
