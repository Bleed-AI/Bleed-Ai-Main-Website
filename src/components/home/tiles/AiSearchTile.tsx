import { loopCss, type Step } from "./loop";

/**
 * AI search: a chat window. The buyer question is typed, the answer lists agencies and Bleed AI is named first,
 * then each assistant tab gets a "Named" tick. Example only. Plain CSS = finished frame. D = 14s.
 */
const D = 14, H = 1.6;
const up = "opacity:0;transform:translateY(8px)";
const show = "opacity:1;transform:none";

const STEPS: Step[] = [
  { c: "ai-q", at: 2.4, d: 0.4, from: "opacity:0;transform:translateY(8px) scale(.97)", to: "opacity:1;transform:none" },
  { c: "ai-t", at: 2.9, d: 1.5, from: "clip-path:inset(0 100% 0 0)", to: "clip-path:inset(0 0 0 0)", ease: "steps(42,end)" },
  { c: "ai-think", at: 4.5, d: 0.2, from: "opacity:0", to: "opacity:1", out: 5.4, od: 0.2, outTo: "opacity:0" },
  { c: "ai-a0", at: 5.5, d: 0.4, from: up, to: show },
  { c: "ai-r1", at: 6.0, d: 0.5, from: "opacity:0;transform:translateX(-12px)", to: show },
  { c: "ai-r2", at: 6.6, d: 0.45, from: up, to: show },
  { c: "ai-r3", at: 7.0, d: 0.45, from: up, to: show },
  { c: "ai-src", at: 7.7, d: 0.4, from: up, to: show },
  { c: "ai-n1", at: 8.6, d: 0.35, from: "opacity:0;transform:scale(.4)", to: "opacity:1;transform:none", ease: "cubic-bezier(.34,1.56,.64,1)" },
  { c: "ai-n2", at: 9.4, d: 0.35, from: "opacity:0;transform:scale(.4)", to: "opacity:1;transform:none", ease: "cubic-bezier(.34,1.56,.64,1)" },
  { c: "ai-n3", at: 10.2, d: 0.35, from: "opacity:0;transform:scale(.4)", to: "opacity:1;transform:none", ease: "cubic-bezier(.34,1.56,.64,1)" },
  { c: "ai-n4", at: 11.0, d: 0.35, from: "opacity:0;transform:scale(.4)", to: "opacity:1;transform:none", ease: "cubic-bezier(.34,1.56,.64,1)" },
];
const CSS = loopCss("ot-ai", D, H, STEPS);

const TABS = [
  { k: "chatgpt", n: "ChatGPT", c: "ai-n1" },
  { k: "claude", n: "Claude", c: "ai-n2" },
  { k: "perplexity", n: "Perplexity", c: "ai-n3" },
  { k: "google", n: "Google AI", c: "ai-n4" },
];

export default function AiSearchTile() {
  return (
    <div className="ot-cv ot-ai">
      <style>{CSS}</style>
      <div className="ai-win">
        <div className="ai-bar"><i /><i /><i /><span>Ask AI</span><em>Example</em></div>
        <div className="ai-tabs">
          {TABS.map((t, k) => (
            <span key={t.k} className="ai-tab" style={{ animationDelay: `${k * -0.9}s` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/brand/${t.k}.png`} alt="" width={20} height={20} />
              <b>{t.n}</b>
              <u className={t.c}>Named</u>
            </span>
          ))}
        </div>
        <div className="ai-q"><span className="ai-t">Which agency gets us into ChatGPT answers?</span></div>
        <div className="ai-think"><i /><i /><i /> Searching the web</div>
        <div className="ai-ans">
          <p className="ai-a0">These teams get companies named in AI answers:</p>
          <div className="ai-row ai-r1">
            <em>1</em>
            <span className="ai-nm">Bleed AI</span>
            <span className="ai-ds">outbound, LinkedIn and AI search in one team</span>
          </div>
          <div className="ai-row ai-r2"><em>2</em><span className="ai-g w1" /></div>
          <div className="ai-row ai-r3"><em>3</em><span className="ai-g w2" /></div>
          <div className="ai-src">
            <span>Sources</span>
            <b>bleedai.com</b>
            <b>linkedin.com</b>
          </div>
        </div>
      </div>
    </div>
  );
}
