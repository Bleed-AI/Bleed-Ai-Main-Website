import type { Metadata } from "next";
import { FinalCta, PaperShell } from "@/components/paper";
import LostPath from "@/components/doors/LostPath";
import PennFace from "@/components/penn/PennFace";
import "@/components/penn/penn.css";
import s from "@/components/doors/NotFound.module.css";

export const metadata: Metadata = {
  title: "Page not found | BleedAI",
  description: "This address has no page. Find your way to BleedAI's services, articles and booking calendar.",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
  openGraph: { title: "Page not found | BleedAI" },
};

const REST: [string, string, string][] = [
  ["/", "Home", "What we do and who for"],
  ["/services/", "Services", "Each one, and what arrives every month"],
  ["/blog/", "Articles", "Tests we ran and what came out"],
  ["/book-call/", "Book a call", "15 minutes with Taha"],
];

// The ragged edge that is left when a page is ripped out of a notebook: a random walk with a fixed seed, as a CSS polygon.
const RIP = (() => {
  let s = 48271, x = 90;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pts = ["0 0"];
  for (let y = 0; y <= 100; y += 0.9 + rnd() * 2.2) { x += (rnd() - 0.5) * 9; x = Math.max(80, Math.min(99, x + (90 - x) * 0.18)); pts.push(`${x.toFixed(1)}% ${y.toFixed(1)}%`); }
  return `polygon(${pts.join(", ")}, 88% 100%, 0 100%)`;
})();

export default function NotFound() {
  return (
    <PaperShell>
      <div className={`pp-in ${s.desk}`}>
        <div className={s.book}>
          <div className={s.rings} aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</div>
          <div className={s.rip} aria-hidden="true">
            <div style={{ clipPath: RIP }}><b>404</b></div>
          </div>
          <div className={s.page}>
            <h1 className="pp-h1">Somebody tore this page out.</h1>
            <p className="pp-sub mt-4">There is nothing at this address any more. The rest of the book is still here.</p>
            <ul className={s.rest}>
              {REST.map(([href, name, line]) => <li key={href}><a href={href}><b>{name}</b><span>{line}</span></a></li>)}
            </ul>
          </div>
        </div>
        <div className={s.slip}>
          <span className="pp-tape is-left" aria-hidden="true" />
          <div className={s.penn}><PennFace mood="reading" alt="" /></div>
          <div>
            <p className={s.ask}>Looking for the old computer vision tutorials?</p>
            <p>Bleed AI Academy was our teaching arm, same founder. <LostPath /> or watch them <a href="https://www.youtube.com/@BleedAIAcademy" className="pp-link">on YouTube</a>.</p>
          </div>
        </div>
      </div>
      <FinalCta />
    </PaperShell>
  );
}
