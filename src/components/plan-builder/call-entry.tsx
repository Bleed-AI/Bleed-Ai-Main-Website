import { createRoot } from "react-dom/client";
import PlanBuilder from "./PlanBuilder";
import { BASE, money } from "./math";

/** The call page (services.bleedai.com): the same builder, without the website around it. Built by scripts/build-call-page.mjs. */
const q = new URLSearchParams(location.search), company = (q.get("company") || "").slice(0, 80), call = q.get("call") === "1";
function App() {
  return (
    <div className="pp call">
      <header className="call-top">
        <a href="https://bleedai.com/" target="_blank" rel="noopener"><img src="/plan/logo.svg" alt="Bleed AI" width={117} height={40} /></a>
        {call && <h1 className="call-h">{company ? `A plan for ${company}` : "Your plan"}</h1>}
        {call && <a className="pp-link" href={`/deck/${company ? `?company=${encodeURIComponent(company)}` : ""}`} target="_blank" rel="noopener">Open the deck</a>}
      </header>
      <main>
        {!call && <h1 className="pp-h1">Plans start at {money(BASE)} a month.</h1>}
        {!call && <p className="pp-sub">You decide what the work goes into{company ? `, ${company}` : ""}.</p>}
        <PlanBuilder site="https://bleedai.com" />
      </main>
    </div>
  );
}
document.title = `${company ? `${company}: ` : ""}your plan, Bleed AI`;
createRoot(document.getElementById("app")!).render(<App />);
