/** A number whose digits roll like a counter. The drawn digits are hidden from a screen reader; the sentence around it says the number. */
export default function Roll({ value, prefix = "" }: { value: number; prefix?: string }) {
  const chars = [...value.toLocaleString("en-US")];
  return (
    <span className="ro" aria-hidden="true">
      {prefix && <span>{prefix}</span>}
      {chars.map((c, i) => {
        const key = chars.length - i;   // counted from the right, so a digit keeps its place when the number grows
        return /\d/.test(c)
          ? <span key={key} className="ro-d"><span className="ro-s" style={{ translate: `0 ${Number(c) * -10}%` }}>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <i key={n}>{n}</i>)}</span></span>
          : <span key={key}>{c}</span>;
      })}
    </span>
  );
}
