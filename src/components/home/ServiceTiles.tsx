import { SLOTS, slotHref } from "@/lib/slots";
import { PenArrow, PenCircle, PenUnderline, Sketch } from "./Pen";

/**
 * "One team for all your needs": six paper cards, each holding ONE real piece of our own work (cropped from real
 * screens: a real client reply thread, a real LinkedIn carousel, a real article page, the ChatGPT check cover, a
 * real video thumbnail, a real campaign dashboard). A red pen mark on each points at the part that matters.
 * No icons, no invented screens. The one-liners are the "what arrives each month" wording from lib/slots.ts.
 * `mark` positions are percentages of the picture box (circle: left, top, width, height).
 */
type Mark = { kind: "circle" | "underline" | "arrow"; l: number; t: number; w: number; h: number };
const TILES: { name: string; img: string; alt: string; line: string; href: string; mark: Mark; rot: number }[] = [
  {
    name: "Outbound email",
    img: "/images/home/tile-outbound.webp",
    alt: "A real campaign dashboard from a client campaign",
    line: "1,500 emails to about 750 buyers a month, every reply handled.",
    href: slotHref("email-campaign"),
    mark: { kind: "circle", l: 42, t: 30, w: 30, h: 22 },
    rot: -0.8,
  },
  {
    name: "LinkedIn",
    img: "/images/home/tile-linkedin.webp",
    alt: "A LinkedIn carousel slide we made",
    line: "8 researched posts a month, each with an image, carousel or GIF.",
    href: slotHref("linkedin-posts"),
    mark: { kind: "underline", l: 6, t: 26, w: 52, h: 6 },
    rot: 0.7,
  },
  {
    name: "Articles and website",
    img: "/images/home/tile-articles.webp",
    alt: "An article page we wrote and built",
    line: "2 in-depth, interactive articles a month, with keyword research.",
    href: slotHref("articles"),
    mark: { kind: "underline", l: 12, t: 27, w: 76, h: 6 },
    rot: -0.5,
  },
  {
    name: "AI search",
    img: "/images/home/tile-aisearch.webp",
    alt: "The ChatGPT check: who does the AI name?",
    line: "20 buyer questions a month checked across ChatGPT, Claude, Perplexity and Google AI.",
    href: slotHref("ai-search"),
    mark: { kind: "circle", l: 22, t: 66, w: 56, h: 22 },
    rot: 1,
  },
  {
    name: "Video",
    img: "/images/home/tile-video.webp",
    alt: "A video we produced",
    line: "One 10 to 12 minute video a month, about 10 minutes of your time.",
    href: slotHref("video"),
    mark: { kind: "circle", l: 18, t: 32, w: 66, h: 24 },
    rot: -1.2,
  },
  {
    name: "Reply handling",
    img: "/images/home/tile-replies.webp",
    alt: "A real reply thread with a prospect, names removed",
    line: "Every reply answered, so a warm buyer never waits.",
    href: "/outbound/",
    mark: { kind: "arrow", l: 56, t: 58, w: 38, h: 20 },
    rot: 0.6,
  },
];

export default function ServiceTiles() {
  return (
    <section id="services" className="bg-white py-[72px] lg:py-[120px]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rv mx-auto max-w-[680px] text-center">
          <h2 className="text-[30px] font-semibold leading-[36px] tracking-[-0.02em] text-[#0E0E10] lg:text-[40px] lg:leading-[48px]">One team for all your needs.</h2>
          <p className="mt-4 text-[17px] text-[#5B5B66]">Outbound, LinkedIn, articles, AI search, video and replies, all run by the same people.</p>
        </div>
        <div className="mt-14 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((t, k) => (
            <a key={t.name} href={t.href} className="tile rv" style={{ "--d": `${(k % 3) * 80}ms`, "--rot": `${t.rot}deg` } as React.CSSProperties}>
              <Sketch v={k} className="sk-fill" />
              <h3>{t.name}</h3>
              <div className="shot">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={t.img} alt={t.alt} loading="lazy" width={900} height={675} />
                <span className="mark" style={{ left: `${t.mark.l}%`, top: `${t.mark.t}%`, width: `${t.mark.w}%`, height: `${t.mark.h}%` }} aria-hidden="true">
                  {t.mark.kind === "circle" && <PenCircle delay={300} />}
                  {t.mark.kind === "underline" && <PenUnderline delay={300} />}
                  {t.mark.kind === "arrow" && <PenArrow className="red" delay={300} />}
                </span>
              </div>
              <p>{t.line}</p>
            </a>
          ))}
        </div>
        <p className="rv mt-12 text-center text-[16px] text-[#5B5B66]">
          {SLOTS.length} services in all. Swap any month.{" "}
          <a href="/services/" className="hl-link font-semibold text-[#0E0E10]">
            See every service
          </a>
        </p>
      </div>
    </section>
  );
}
