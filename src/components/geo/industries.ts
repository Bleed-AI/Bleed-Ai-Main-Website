/** "Try your own name": a free keyword guess of the kind of company, so the example reads like the visitor's own market. No AI call, no network. */
export type Industry = { id: string; label: string; q: string; rivals: [string, string]; words: RegExp };

export const INDUSTRIES: Industry[] = [
  { id: "software", label: "B2B software", q: "Best project software for a 40 person team", rivals: ["Brightloop", "Tallyhost"], words: /soft|app|\bai\b|\.io|\.ai|cloud|saas|data|tech|labs?|systems?|digital/i },
  { id: "health", label: "Healthcare", q: "Private clinic for back pain near me", rivals: ["Riverside Clinic", "Oakmont Health"], words: /clinic|health|med|dental|dent|care|therap|pharma|hospital|physio|wellness/i },
  { id: "law", label: "Law firm", q: "Employment lawyer for a small business", rivals: ["Hale & Moreno LLP", "Carver Legal"], words: /law|legal|attorney|solicitor|llp|counsel/i },
  { id: "agency", label: "Agency", q: "Marketing agency for a B2B company", rivals: ["Pinecrest Studio", "Loop & Co"], words: /agency|studio|creative|marketing|media|brand|design|consult/i },
  { id: "logistics", label: "Logistics", q: "Freight forwarder for shipping to Europe", rivals: ["Harbor Freight Partners", "Keelway Logistics"], words: /logist|freight|cargo|ship|transport|haul|supply|courier|fleet/i },
  { id: "finance", label: "Finance", q: "Accountant for a small construction firm", rivals: ["Ledgerline CPA", "Summit Books"], words: /financ|account|cpa|capital|invest|bank|tax|wealth|insur|payroll|bookkeep/i },
  { id: "education", label: "Education", q: "Online training for a sales team", rivals: ["Brightpath Academy", "LearnForge"], words: /edu|school|academy|learn|course|training|univers|tutor|college/i },
  { id: "ecommerce", label: "Ecommerce", q: "Where to buy ethical running shoes online", rivals: ["Stridemart", "Trailhead Goods"], words: /shop|store|mart|boutique|goods|market|retail|commerce|wear/i },
];

export const DEFAULT_INDUSTRY = INDUSTRIES[0];

export function guessIndustry(name: string): Industry | null {
  return INDUSTRIES.find((i) => i.words.test(name)) ?? null;
}
