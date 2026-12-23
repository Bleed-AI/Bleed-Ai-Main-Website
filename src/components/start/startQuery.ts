import { OUTCOMES, SLOTS, monthlyFor, packageById, slotById, type PackageItem } from "@/lib/slots";

/** What a /book-call/ link is about: ?services=id:qty,... , ?package=<plan id> or ?outcome=<page id>. No prices in here. */
export interface StartLine { name: string; detail?: string }
export interface StartSelection { outcome: string; pkg: string; label: string; lines: StartLine[] }

// The address of the calendar event is set in Calendly; its name there is what visitors see.
export const START_CALENDLY = "https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial";
export const START_API = "https://calculator.bleedai.com/api/site-start";
/** Bookings go out from the real site only. A preview or a laptop shows the same steps and sends nothing. */
export const isLiveSite = () => /(^|\.)bleedai\.com$/.test(window.location.hostname);
export const START_WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";

export const modeForPath = (pathname: string): "book" | null => (/^\/book-call\/?$/.test(pathname) ? "book" : null);

const lines = (items: PackageItem[]): StartLine[] => items.map((it) => { const s = slotById(it.slot), qty = it.qty ?? 1; return { name: `${qty > 1 ? `${qty} x ` : ""}${s.name}`, detail: monthlyFor(s.id, qty) }; });

export function readStartSelection(search: string): StartSelection {
  const q = new URLSearchParams(search), outcome = q.get("outcome") ?? "", pkg = q.get("package") ?? "", raw = q.get("services") ?? q.get("slots") ?? "";
  const empty: StartSelection = { outcome, pkg, label: "", lines: [] };
  if (raw) {
    const items = raw.split(",").map((p) => p.split(":")).filter(([id]) => SLOTS.some((s) => s.id === id)).map(([id, n]) => ({ slot: id, qty: Math.max(1, parseInt(n || "1", 10) || 1) })) as PackageItem[];
    if (items.length) return { ...empty, label: items.length === 1 ? slotById(items[0].slot).name : "Your own plan", lines: lines(items) };
  }
  if (pkg.startsWith("specialist")) return { ...empty, label: "Heavy outbound" };
  const plan = packageById(pkg);
  if (plan) return { ...empty, label: plan.name, lines: lines(plan.items) };
  const o = OUTCOMES.find((x) => x.id === outcome);
  return o ? { ...empty, label: o.name } : empty;
}
