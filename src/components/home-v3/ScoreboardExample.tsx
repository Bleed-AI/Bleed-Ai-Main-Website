/**
 * Example of the monthly AI search check (the scoreboard, Taha 11 Dec: "the AI search check as scoreboard").
 * Invented client Northwind Audit (the same one as the other examples), invented questions and results, shown inside
 * the tab panel, which carries the label "Example client (invented): Northwind Audit". It shows the SHAPE of the report a client gets, not a result we claim.
 */
const ASSISTANTS = ["ChatGPT", "Claude", "Perplexity"] as const;
const ROWS: { q: string; named: boolean[] }[] = [
  { q: "Who audits freight invoices?", named: [true, true, false] },
  { q: "Best freight audit firm for a mid-size shipper", named: [true, false, true] },
  { q: "How do I recover carrier overcharges?", named: [true, false, false] },
  { q: "Freight audit firm or an in-house team?", named: [false, false, false] },
];

const SYS_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

export default function ScoreboardExample() {
  const total = ROWS.length * ASSISTANTS.length;
  const named = ROWS.reduce((n, r) => n + r.named.filter(Boolean).length, 0);
  return (
    <div className="w-full min-w-0 max-w-[480px] overflow-hidden rounded-2xl bg-white text-[#1b1b22] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]" style={{ fontFamily: SYS_FONT }}>
      <div className="flex items-baseline justify-between border-b border-black/[0.07] px-5 pb-3 pt-4">
        <div>
          <div className="text-[15px] font-semibold">AI search check</div>
          <div className="text-[12.5px] text-[#6b6b78]">Northwind Audit, month 2</div>
        </div>
        <div className="text-right">
          <span className="text-[22px] font-semibold tabular-nums">{named}</span>
          <span className="text-[13px] text-[#6b6b78] tabular-nums"> of {total} named</span>
        </div>
      </div>
      <table className="w-full text-[13px]">
        <thead>
          <tr className="text-left text-[11.5px] text-[#6b6b78]">
            <th className="px-5 py-2 font-medium">Buyer question</th>
            {ASSISTANTS.map((a) => (
              <th key={a} className="px-2 py-2 text-center font-medium">
                {a}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map((r) => (
            <tr key={r.q} className="border-t border-black/[0.06]">
              <td className="px-5 py-2.5 leading-snug">{r.q}</td>
              {r.named.map((n, i) => (
                <td key={ASSISTANTS[i]} className="px-2 py-2.5 text-center">
                  {n ? (
                    <span className="inline-block rounded-full bg-[#e7f6ee] px-2 py-[2px] text-[11.5px] font-semibold text-[#137a46]">Named</span>
                  ) : (
                    <span className="text-[11.5px] text-[#9a9aa6]">Not yet</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="border-t border-black/[0.06] px-5 py-3 text-[12.5px] text-[#4a4a55]">Next month: one article for the in-house question.</div>
    </div>
  );
}
