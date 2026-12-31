// The free build showcase: what the engine answers. The shape is shared with campaign-master
// clients/bleedai/strategy/sprint-2027-01/night/02-showcase-engine.md. Every field inside `data` may be missing: the screen copes.
import type { BuildId } from "@/lib/free-build";

export type RunState = "running" | "done" | "unreadable" | "not_served" | "limit";
export type StepKey = "company" | "question" | "named" | "build" | "skeleton";
export type StepState = "waiting" | "working" | "done" | "skipped";
export type Kind = Exclude<BuildId, "any">;

export interface Quote { text: string; url?: string }
export interface CompanyData { sells?: string; buyers?: string; quotes?: Quote[]; pages_read?: number; thin?: boolean }
export interface QuestionData { asker?: string; question?: string; others?: string[] }
export interface Assistant { name: string; names?: string[]; you?: boolean; failed?: boolean; /** what it said: all of it when `whole`, else the first words */ answer?: string; whole?: boolean; sources?: string[]; /** a company with a name like theirs was named; it may be them, so it is not counted */ like?: string }
export interface NamedData { date?: string; question?: string; asked?: string[]; assistants?: Assistant[]; tally?: { name: string; by: number; who?: string[] }[]; you?: { named: boolean; by: number } }
export interface Part { h: string; says?: string }
export interface SkeletonData {
  outbound?: { buyers?: { who: string; why?: string }[]; email?: { subject?: string; body: string } };
  article?: { title: string; opening?: string; sections?: Part[] };
  linkedin?: { lines: string[]; ask?: string; visual?: string };
  inbound?: { kind?: "calculator" | "landing-page"; title: string; asks?: string[]; gives?: string };
  ai?: { questions?: string[]; gap?: string; title?: string; opening?: string; sections?: Part[] };
}
export interface Step<D = unknown> { key: StepKey; state: StepState; headline?: string; lines?: string[]; data?: D }
export interface Run {
  id: string; host: string; company?: string; state: RunState;
  limit?: "hour" | "day"; steps: Step[]; pick?: { build: BuildId; reason?: string }; cost_usd?: number;
}
export const dataOf = <D,>(run: Run | null, key: StepKey): { state: StepState; headline?: string; lines?: string[]; data: D } => {
  const s = run?.steps?.find((x) => x.key === key);
  return { state: s?.state ?? "waiting", headline: s?.headline, lines: s?.lines, data: (s?.data ?? {}) as D };
};
