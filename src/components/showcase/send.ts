// The last step posts to the form address of today's free build form, with the same fields (components/free-build/FreeBuildForm.tsx).
// Only bleedai.com sends. On a preview or a local host nothing leaves the page, and the page says so.
import { buildById, type BuildId } from "@/lib/free-build";
import { isLive } from "./engine";

const WEBHOOK = "https://bleedai.app.n8n.cloud/webhook/bleedai-trial";
export interface Send { name: string; email: string; website: string; build: BuildId; want?: string; note: string[]; page: string }

export function payload(s: Send) {
  const want = s.want || buildById(s.build).want;
  return {
    route: "free_build", mode: "free_build",
    name: s.name.trim(), email: s.email.trim(), website: s.website.trim(),
    build_wanted: want, note: s.note.filter(Boolean).join("\n").slice(0, 1200),
    selectionLabel: `Free build: ${want}`, source: `bleedai.com${s.page}`,
  };
}
/** "sent" | "preview" (nothing left the page) | "failed" */
export async function sendBuild(s: Send): Promise<"sent" | "preview" | "failed"> {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return "failed";
  if (!isLive()) { await new Promise((r) => setTimeout(r, 500)); return "preview"; }
  try {
    const r = await fetch(WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload(s)), signal: AbortSignal.timeout(15000) });
    return r.ok ? "sent" : "failed";
  } catch { return "failed"; }
}
export const mailOk = (e: string) => /^\S+@\S+\.\S+$/.test(e.trim());
