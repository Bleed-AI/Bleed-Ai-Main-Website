import { SLOTS, slotHref } from "@/lib/slots";
import { Sketch } from "./Pen";
import Ph from "./Ph";
import TileAnim from "./TileAnim";
import TileDots from "./TileDots";
import TileStage, { type FloatLogo } from "./tiles/TileStage";
import LinkedInTile from "./tiles/LinkedInTile";
import AiSearchTile from "./tiles/AiSearchTile";
import RepliesTile from "./tiles/RepliesTile";
import VideoTile from "./tiles/VideoTile";
import ArticlesTile from "./tiles/ArticlesTile";
import EmailTile from "./tiles/EmailTile";

/** Real full-colour brand marks that float next to each tile (no internal tools). */
const B = "/images/brand/", L = "/images/home-tiles/logos/";
const LOGOS: Record<string, FloatLogo[]> = {
  outbound: [{ src: L + "gmail.png", t: -14, r: -12 }, { src: L + "outlook.svg", l: -14, t: "40%" }, { src: L + "gcal.svg", b: 22, l: -12, size: 30 }],
  linkedin: [{ src: B + "linkedin.png", t: -14, r: -12 }, { src: L + "gcal.svg", l: -14, t: "46%", size: 30 }, { src: L + "svgl-youtube.svg", b: -10, r: 22, size: 30 }],
  articles: [{ src: B + "google.png", t: -14, r: -12 }, { src: B + "chatgpt.png", l: -14, t: "44%" }, { src: B + "perplexity.png", b: -10, r: 20, size: 30 }],
  aisearch: [{ src: B + "chatgpt.png", t: -14, l: -12 }, { src: B + "claude.png", t: -16, r: 18, size: 30 }, { src: B + "perplexity.png", r: -14, t: "48%" }, { src: B + "gemini.svg", l: -14, b: 18, size: 30 }, { src: B + "google.png", b: -10, r: 30, size: 28 }],
  video: [{ src: L + "svgl-youtube.svg", t: -14, r: -12 }, { src: B + "linkedin.png", l: -14, t: "42%", size: 30 }, { src: L + "meet.svg", b: -10, r: 20, size: 30 }],
  replies: [{ src: L + "gmail.png", t: -14, r: -12 }, { src: L + "outlook.svg", l: -14, t: "38%" }, { src: L + "meet.svg", b: -10, r: 24, size: 30 }, { src: L + "gcal.svg", b: 26, l: -12, size: 28 }],
};
function Body({ kind }: { kind: (typeof TILES)[number]["kind"] }) {
  switch (kind) {
    case "linkedin": return <LinkedInTile />;
    case "aisearch": return <AiSearchTile />;
    case "replies": return <RepliesTile />;
    case "video": return <VideoTile />;
    case "articles": return <ArticlesTile />;
    case "outbound": return <EmailTile />;
    default: return <TileAnim kind={kind} />;
  }
}

/**
 * "One team for all your needs": six paper cards, each holding ONE real piece of our own work (cropped from real
 * screens: a real client reply thread, a real LinkedIn carousel, a real article page, the ChatGPT check cover, a
 * real video thumbnail, a real campaign dashboard). A red pen mark on each points at the part that matters.
 * No icons, no invented screens. The one-liners are the "what arrives each month" wording from lib/slots.ts.
 * `mark` positions are percentages of the picture box (circle: left, top, width, height).
 */
type Mark = { kind: "circle" | "underline" | "arrow"; l: number; t: number; w: number; h: number };
const TILES: { kind: "outbound" | "linkedin" | "articles" | "aisearch" | "video" | "replies"; name: string; img: string; alt: string; line: string; short: string; phoneHide?: boolean; href: string; mark: Mark; rot: number }[] = [
  {
    kind: "outbound", name: "Outbound email",
    img: "/images/home/tile-outbound.webp",
    alt: "A real campaign dashboard from a client campaign",
    line: "2,000 emails to about 1,000 buyers a month, every reply handled.", short: "2,000 emails to about 1,000 buyers a month.",
    href: slotHref("email-campaign"),
    mark: { kind: "circle", l: 42, t: 30, w: 30, h: 22 },
    rot: -0.8,
  },
  {
    kind: "linkedin", name: "LinkedIn",
    img: "/images/home/tile-linkedin.webp",
    alt: "A LinkedIn carousel slide we made",
    line: "8 researched posts a month, each with an image, carousel or GIF.", short: "8 researched posts a month.",
    href: slotHref("linkedin-posts"),
    mark: { kind: "underline", l: 6, t: 26, w: 52, h: 6 },
    rot: 0.7,
  },
  {
    kind: "articles", name: "Articles",
    img: "/images/home/tile-articles.webp",
    alt: "An article page we wrote and built",
    line: "2 in-depth, interactive articles a month, with keyword research.", short: "2 in-depth articles a month.",
    href: slotHref("articles"),
    mark: { kind: "underline", l: 12, t: 27, w: 76, h: 6 },
    rot: -0.5,
  },
  {
    kind: "aisearch", name: "AI search",
    img: "/images/home/tile-aisearch.webp",
    alt: "The ChatGPT check: who does the AI name?",
    line: "20 buyer questions a month checked across ChatGPT, Claude, Perplexity and Google AI.", short: "20 buyer questions a month, checked across AI tools.",
    href: slotHref("ai-search"),
    mark: { kind: "circle", l: 22, t: 66, w: 56, h: 22 },
    rot: 1,
  },
  {
    kind: "video", name: "Video",
    img: "/images/home/tile-video.webp",
    alt: "A video we produced",
    line: "One 10 to 12 minute video a month, about 10 minutes of your time.", short: "One 10 to 12 minute video a month.",
    href: slotHref("video"),
    mark: { kind: "circle", l: 18, t: 32, w: 66, h: 24 },
    rot: -1.2,
  },
  {
    kind: "replies", name: "Reply handling",
    img: "/images/home/tile-replies.webp",
    alt: "A real reply thread with a prospect, names removed",
    line: "Every reply handled, so a warm buyer gets an answer.", short: "Every reply handled.",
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
          <p className="mt-4 text-[17px] text-[#5B5B66]"><Ph full={<>Stop hiring a different team for every channel.<br />We run all of it, and you only deal with us.</>} short="We run all of it, and you only deal with us." /></p>
        </div>
        <div id="home-tiles" data-tiles="a" className="mt-14 tiles-grid grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {TILES.map((t, k) => (
            <a key={t.name} href={t.href} className={"tile rv" + (t.phoneHide ? " ph-hide" : "")} style={{ "--d": `${(k % 3) * 80}ms`, "--rot": `${t.rot}deg` } as React.CSSProperties}>
              <Sketch v={k} className="sk-fill" />
              <h3>{t.name}</h3>
              <TileStage logos={LOGOS[t.kind]}>
                <Body kind={t.kind} />
              </TileStage>
              <p><Ph full={t.line} short={t.short} /></p>
            </a>
          ))}
        </div>
        <TileDots count={TILES.length} target="home-tiles" />
        <p className="rv mt-10 text-center text-[16px] text-[#5B5B66]">
          {SLOTS.length} services. One monthly plan.<span className="ph-full"> Move the work any month.</span>{" "}
          <a href="/services/" className="hl-link font-semibold text-[#0E0E10]">
            See every service
          </a>
        </p>
      </div>
    </section>
  );
}
