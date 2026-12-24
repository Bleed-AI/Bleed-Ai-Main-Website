/* eslint-disable react/no-unescaped-entities, @next/next/no-img-element */
"use client";

// "Judge the work yourself" v2 (Bleed AI, 2026-12-24). Same three tabs as before (LinkedIn, article, monthly report).
//  - LinkedIn: 2 real posts by Taha Anwar (stored copy and counts) + 3 made-up posts tagged Example. Counts tick up,
//    comments slide in, one post gets a repost, one turns into a DM thread. Cards are not clickable.
//  - Articles: 3 real articles from the Bleed AI blog in a magazine layout, more cards fading out behind them.
//  - Monthly report: unchanged (ReportDemo).
// Self contained: default export, no props. Animation is CSS + IntersectionObserver, paused off screen,
// final state under prefers-reduced-motion. The only "Example" tag sits on the made-up LinkedIn posts.

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import SlotChip from "@/components/slots/SlotChip";
import ReportDemo from "@/components/shortlisted/ReportDemo";
import { WorkTabs } from "@/components/shortlisted/PaperBits";
import { SYS_FONT } from "@/components/shortlisted/BrowserFrame";

/* ---------- small hooks ---------- */

function useReduced(): boolean {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mq) return;
    setR(mq.matches);
    const on = (e: MediaQueryListEvent) => setR(e.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return r;
}

/** True while the element is on screen (flips back to false when it leaves, so loops can pause). */
function useOnScreen(ref: RefObject<Element | null>, threshold = 0.35): boolean {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setOn(true);
      return;
    }
    const obs = new IntersectionObserver((es) => es.forEach((e) => setOn(e.isIntersecting)), { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return on;
}

/** Ticks 0 -> target once, the first time `go` is true. Reduced motion jumps to the target. */
function useTick(target: number, go: boolean, reduce: boolean): number {
  const [v, setV] = useState(reduce ? target : 0);
  const done = useRef(false);
  useEffect(() => {
    if (reduce) {
      setV(target);
      done.current = true;
      return;
    }
    if (!go || done.current) return;
    done.current = true;
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const x = Math.min((t - t0) / 1500, 1);
      setV(Math.round(target * (1 - Math.pow(1 - x, 3))));
      if (x < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [go, target, reduce]);
  return v;
}

/** Steps 0..max while on screen, one step per delay; stops (keeps its place) when off screen. */
function useSteps(max: number, on: boolean, reduce: boolean, delays: number[]): number {
  const [s, setS] = useState(reduce ? max : 0);
  useEffect(() => {
    if (reduce) {
      setS(max);
      return;
    }
    if (!on || s >= max) return;
    const id = window.setTimeout(() => setS((x) => Math.min(max, x + 1)), delays[s] ?? 1400);
    return () => window.clearTimeout(id);
  }, [on, s, max, reduce, delays]);
  return s;
}

/* ---------- LinkedIn cards ---------- */

type Cmt = { name: string; role: string; text: string; example?: boolean; photo?: boolean };
type Mode = "comments" | "repost" | "dm" | "none";
type Post = {
  id: string;
  name: string;
  headline: string;
  initials: string;
  color: string;
  photo?: string;
  time: string;
  lines: string[];
  more?: boolean;
  reactions: number;
  comments: number;
  reposts?: number;
  example?: boolean;
  mode: Mode;
  cmts?: Cmt[];
  dmFrom?: string;
  dm?: { me: boolean; text: string }[];
  repostedBy?: string;
};

const POSTS: Record<string, Post> = {
  upwork: {
    id: "upwork",
    name: "Taha Anwar",
    headline: "Founder at Bleed AI | Cold email and AI search for B2B",
    initials: "TA",
    color: "#14213d",
    photo: "/images/taha-anwar-640.webp",
    time: "2d",
    lines: [
      "I'm sad to say it: Upwork is dead for my company.",
      "It made us $400K+.",
      "We still hold a 100% Job Success score there.",
      "My own profile has 108 jobs and 6.7K hours on it.",
      "So I've got nothing against Upwork.",
      "Until May this year, almost every client we had came from there. Since June, almost none.",
    ],
    more: true,
    reactions: 49,
    comments: 25,
    mode: "comments",
    cmts: [
      { name: "Founder, myoProcess", role: "", text: "Surprisingly my story! Banned to $222K/mo, you can do it man", photo: false },
      { name: "Data and AI architect", role: "", text: "Really interesting shift. With a 100% JSS and $400K+ earned, a sudden cliff in June is surprising. What do you attribute the slowdown to.", photo: false },
    ],
  },
  hours: {
    id: "hours",
    name: "Taha Anwar",
    headline: "Founder at Bleed AI | Cold email and AI search for B2B",
    initials: "TA",
    color: "#14213d",
    photo: "/images/taha-anwar-640.webp",
    time: "6mo",
    lines: [
      "I've probably spent more hours with Claude this year than I have with most of my friends, and I'm only half joking when I say that.",
      "Most of those hours go into building.",
      "New workflows, new little skills and tools, new angles to try for a campaign.",
      "What I like is that I can have a crazy new idea at midnight, build a rough version of it with Claude over the next hour or so, and have something real to test the next morning.",
    ],
    more: true,
    reactions: 4,
    comments: 4,
    reposts: 0,
    mode: "none",
  },
  daniel: {
    id: "daniel",
    name: "Daniel Okafor",
    headline: "Head of Revenue Operations at Ledgerline",
    initials: "DO",
    color: "#5b6b8c",
    time: "1d",
    lines: [
      "We looked at 40 demo requests we lost last quarter.",
      "In 31 of them the buyer had already compared us with two other vendors before ever filling in the form.",
      "Three things they checked first: pricing page, one case study, and who else is on the customer list.",
      "If those three are thin, the demo never happens.",
    ],
    more: true,
    reactions: 312,
    comments: 41,
    reposts: 12,
    example: true,
    mode: "dm",
    cmts: [{ name: "Elena Ruiz", role: "Operations Lead", text: "The customer list point is so true. It is the first tab we open.", example: true }],
    dmFrom: "Elena Ruiz",
    dm: [
      { me: false, text: "Loved the post. Do you share the checklist you use for the case study page?" },
      { me: true, text: "Happy to. Sending it over now. What are you comparing us against?" },
      { me: false, text: "Two vendors. Can we do 15 minutes on Thursday?" },
    ],
  },
  priya: {
    id: "priya",
    name: "Priya Raman",
    headline: "Founder, Harbor Analytics | Freight data for brokers",
    initials: "PR",
    color: "#2f7d6d",
    time: "3d",
    lines: [
      "A freight broker told me last week: \"I don't need more leads. I need the right 20 shippers to know my name.\"",
      "We stopped chasing volume that day.",
      "Now every post, every article and every reply is aimed at one list of 20 accounts.",
      "Fewer clicks. Better calls.",
    ],
    more: false,
    reactions: 187,
    comments: 22,
    reposts: 14,
    example: true,
    mode: "repost",
    repostedBy: "Tom Whitfield, VP Sales at Crateway",
  },
  marcus: {
    id: "marcus",
    name: "Marcus Lindqvist",
    headline: "Fractional CFO for B2B SaaS founders",
    initials: "ML",
    color: "#8b5e3c",
    time: "5d",
    lines: [
      "Founders ask me when to hire a head of sales.",
      "My rule: when two people besides you can close a deal the same way you do.",
      "Before that you are hiring a hope, not a role.",
    ],
    more: false,
    reactions: 96,
    comments: 17,
    reposts: 3,
    example: true,
    mode: "comments",
    cmts: [
      { name: "Sana Qureshi", role: "COO, SaaS startup", text: "Two people closing the same way is a good bar. We hired at one and regretted it.", example: true },
      { name: "James Carver", role: "Founder, DevTools", text: "Saving this for our next board meeting.", example: true },
    ],
  },
};

function ExTag() {
  return (
    <span className="jw-ex" style={{ fontFamily: SYS_FONT }}>
      Example
    </span>
  );
}

function Reactions() {
  const dot = (bg: string, z: number, d: string) => (
    <span className="relative flex h-[17px] w-[17px] items-center justify-center rounded-full ring-2 ring-white" style={{ background: bg, zIndex: z }}>
      <svg width="9" height="9" viewBox="0 0 24 24" fill="#fff">
        <path d={d} />
      </svg>
    </span>
  );
  return (
    <span className="flex -space-x-1" aria-hidden="true">
      {dot("#378fe9", 3, "M2 21h3V9H2v12zm20-11a2 2 0 00-2-2h-6.3l1-4.6v-.3a1.5 1.5 0 00-.4-1L13.2 1 7.6 6.6A2 2 0 007 8v11a2 2 0 002 2h9a2 2 0 001.8-1.2l3-7a2 2 0 00.2-.8v-2z")}
      {dot("#44a35a", 2, "M9 3l1.5 4.5L15 9l-4.5 1.5L9 15l-1.5-4.5L3 9l4.5-1.5zM17 12l1 3 3 1-3 1-1 3-1-3-3-1 3-1z")}
      {dot("#df704d", 1, "M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.3 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.7 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z")}
    </span>
  );
}

function Act({ d, label }: { d: string; label: string }) {
  return (
    <span className="flex flex-1 items-center justify-center gap-1.5 py-2.5 text-[13px] font-semibold" style={{ color: "#666" }}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={d} />
      </svg>
      <span className="hidden min-[400px]:inline">{label}</span>
    </span>
  );
}

function Avatar({ p, size = 48 }: { p: { initials: string; color: string; photo?: string }; size?: number }) {
  return p.photo ? (
    <img src={p.photo} alt="" width={size} height={size} className="flex-none rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="flex flex-none items-center justify-center rounded-full font-semibold text-white" style={{ width: size, height: size, background: p.color, fontSize: size * 0.31 }}>
      {p.initials}
    </span>
  );
}

function Reveal({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div className={`jw-reveal ${open ? "is-open" : ""}`}>
      <div className="jw-reveal-in">{children}</div>
    </div>
  );
}

function CommentRow({ c }: { c: Cmt }) {
  return (
    <div className="flex gap-2 px-4 pb-2.5">
      <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#d9dde3]" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="#8b94a3">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
        </svg>
      </span>
      <div className="min-w-0 flex-1 rounded-lg rounded-tl-none bg-[#f2f2f2] px-3 py-2">
        <div className="flex items-center gap-2">
          <span className="truncate text-[12.5px] font-semibold text-[#191919]">{c.name}</span>
          {c.example && <ExTag />}
        </div>
        {c.role && <div className="text-[12px] leading-snug text-[#666]">{c.role}</div>}
        <p className="mt-1 text-[13.5px] leading-[1.4] text-[#191919]">{c.text}</p>
      </div>
    </div>
  );
}

function PostCard({ p }: { p: Post }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const on = useOnScreen(ref, 0.4);
  const reduce = useReduced();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (on) setSeen(true);
  }, [on]);
  const r = useTick(p.reactions, seen, reduce);
  const c = useTick(p.comments, seen, reduce);
  const base = p.reposts ?? 0;
  // steps: 1 = first extra (comment / repost banner), 2 = second comment / dm opens, 3.. = dm bubbles
  const max = p.mode === "dm" ? 5 : p.mode === "comments" ? (p.cmts?.length ?? 0) : p.mode === "repost" ? 1 : 0;
  const delays = useRef([2200, 1800, 1500, 1500, 1500]).current;
  const step = useSteps(max, on && seen, reduce, delays);
  const reposts = p.mode === "repost" ? base - 1 + (step >= 1 ? 1 : 0) : base;
  const showRepostLine = p.reposts !== undefined || p.mode === "repost";

  return (
    <div ref={ref} className="jw-card pp-mock overflow-hidden bg-white text-[#191919]" style={{ fontFamily: SYS_FONT }}>
      {p.mode === "repost" && (
        <Reveal open={step >= 1}>
          <div className="flex items-center gap-2 border-b border-[#e8e8e8] px-4 py-2 text-[12px] text-[#666]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#378fe9" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3" />
            </svg>
            <b className="font-semibold text-[#191919]">{p.repostedBy}</b> reposted this
          </div>
        </Reveal>
      )}
      <div className="flex items-start gap-2.5 px-4 pt-3">
        <Avatar p={p} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[14px] font-semibold leading-tight text-[#191919]">
            <span className="truncate">{p.name}</span>
            {p.example && <ExTag />}
          </div>
          <div className="text-[12px] leading-snug text-[#666]" style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {p.headline}
          </div>
          <div className="flex items-center gap-1 text-[12px] text-[#666]">
            {p.time} ·
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#666" aria-hidden="true">
              <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 2c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8.2 8.2 0 010-4h3.4a16.5 16.5 0 000 4H4.3zm5.4 0a14.7 14.7 0 010-4h4.6a14.7 14.7 0 010 4H9.7zm6.6 0a16.5 16.5 0 000-4h3.4a8.2 8.2 0 010 4h-3.4z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="px-4 pb-3 pt-2 text-[14px] leading-[1.45] text-[#191919]">
        {p.lines.map((l, i) => (
          <p key={i} className={i > 0 ? "mt-2" : ""}>
            {l}
            {p.more && i === p.lines.length - 1 && (
              <>
                <span className="text-[#666]"> ...</span>
                <span className="ml-1 text-[#666]">see more</span>
              </>
            )}
          </p>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 py-2 text-[12px] text-[#666]">
        <span className="flex items-center gap-1.5">
          <Reactions />
          <span className="tabular-nums">{r}</span>
        </span>
        <span className="whitespace-nowrap tabular-nums">
          {c} comments{showRepostLine ? ` · ${reposts} reposts` : ""}
        </span>
      </div>

      <div className="mx-3 flex border-t border-[#e8e8e8]">
        <Act label="Like" d="M7 10v11H4a1 1 0 01-1-1v-9a1 1 0 011-1h3zm0 0l4-8a2.6 2.6 0 014 2.6L14 9h5.6a2 2 0 012 2.3l-1.3 7.6A2.5 2.5 0 0117.8 21H7" />
        <Act label="Comment" d="M21 12a8 8 0 01-11.6 7.1L4 20l1.1-4.6A8 8 0 1121 12z" />
        <Act label="Repost" d="M17 2l4 4-4 4M3 11V9a3 3 0 013-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 01-3 3H3" />
        <Act label="Send" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
      </div>

      {p.mode === "comments" &&
        p.cmts?.map((cm, i) => (
          <Reveal key={i} open={step >= i + 1}>
            <div className={i === 0 ? "border-t border-[#eee] pt-3" : ""}>
              <CommentRow c={cm} />
            </div>
          </Reveal>
        ))}

      {p.mode === "dm" && (
        <>
          <Reveal open={step >= 1}>
            <div className="border-t border-[#eee] pt-3">{p.cmts?.map((cm, i) => <CommentRow key={i} c={cm} />)}</div>
          </Reveal>
          <Reveal open={step >= 2}>
            <div className="jw-dm">
              <div className="jw-dm-head">
                <span className="jw-dm-arrow" aria-hidden="true">↓</span> This converts into a conversation
                <ExTag />
              </div>
              <div className="jw-dm-box">
                <div className="jw-dm-top">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#d9dde3]" aria-hidden="true">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#8b94a3">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
                    </svg>
                  </span>
                  <b>{p.dmFrom}</b>
                  <span className="jw-dm-sub">Messaging</span>
                </div>
                {p.dm?.map((m, i) => (
                  <Reveal key={i} open={step >= 3 + i}>
                    <div className={`jw-bub ${m.me ? "me" : ""}`}>{m.text}</div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        </>
      )}
    </div>
  );
}

function LinkedInTab() {
  const col1 = [POSTS.upwork, POSTS.daniel, POSTS.hours];
  const col2 = [POSTS.priya, POSTS.marcus];
  return (
    <div className="jw-wrap">
      <div className="jw-legend">
        <span className="jw-legend-real">Real</span> Taha Anwar's own posts, with the counts we have on file.
        <ExTag /> Made-up posts, to show the range.
      </div>
      <div className="jw-feed" style={{ pointerEvents: "none" }}>
        <div className="jw-col">{col1.map((p) => <PostCard key={p.id} p={p} />)}</div>
        <div className="jw-col jw-col2">{col2.map((p) => <PostCard key={p.id} p={p} />)}</div>
      </div>
    </div>
  );
}

/* ---------- Articles ---------- */

type Art = { slug: string; title: string; blurb: string; date: string; read: string };
const ART: Art[] = [
  {
    slug: "how-small-companies-get-recommended-by-chatgpt",
    title: "Two Words Knocked Pipedrive Out of ChatGPT's Answer",
    blurb: "We asked ChatGPT for a CRM 100 times. In general: HubSpot and Pipedrive, always. With a trade named, a specialist came first in 51 of 60.",
    date: "Dec 23, 2026",
    read: "7 min read",
  },
  {
    slug: "what-sources-does-chatgpt-use",
    title: "ChatGPT Pulls Up 36 Pages and Shows You 3",
    blurb: "ChatGPT's search pulled up 36 pages per answer and linked to 3. Reddit came up in 171 of 180 answers and was linked in none.",
    date: "Dec 23, 2026",
    read: "5 min read",
  },
  {
    slug: "ai-search-citation-study-2026",
    title: "Who Does AI Name? We Asked ChatGPT and Three Others Which Agency to Hire, 400 Times",
    blurb: "20 questions a small company asks before it hires outside help, put to ChatGPT, Claude, Perplexity and Google from November to December 2026.",
    date: "Nov 23, 2026",
    read: "8 min read",
  },
];
const MORE: Art[] = [
  { slug: "does-chatgpt-read-your-website", title: "Does ChatGPT Read Your Website? Check the Firewall Too", blurb: "", date: "Dec 23, 2026", read: "15 min read" },
  { slug: "chatgpt-same-question-different-answers", title: "Ask ChatGPT Once and You've Learned Nothing", blurb: "", date: "Dec 23, 2026", read: "15 min read" },
  { slug: "what-people-reply-to-cold-emails", title: "Two Thirds of Cold Email Replies Come From Nobody", blurb: "", date: "Dec 23, 2026", read: "13 min read" },
  { slug: "does-chatgpt-recommend-your-company", title: "Does ChatGPT Recommend Your Company? How to Check, and How to Fix It", blurb: "", date: "Oct 31, 2026", read: "9 min read" },
  { slug: "how-many-follow-up-emails", title: "How Many Follow-Ups? The Second Email Is Worth Half the First", blurb: "", date: "Dec 23, 2026", read: "5 min read" },
  { slug: "does-a-longer-cold-email-get-more-replies", title: "We Tested Short Cold Emails Against Long Ones 24 Times. Nobody Won.", blurb: "", date: "Dec 23, 2026", read: "6 min read" },
];

const img = (s: string) => `/images/blog/${s}.png`;

function Byline({ a, light }: { a: Art; light?: boolean }) {
  return (
    <div className={`jw-by ${light ? "light" : ""}`}>
      <img src="/images/taha-anwar-640.webp" alt="" width={24} height={24} />
      <span>Taha Anwar</span>
      <i>·</i>
      <span>{a.date}</span>
      <i>·</i>
      <span>{a.read}</span>
    </div>
  );
}

function ArticlesTab() {
  const ref = useRef<HTMLDivElement | null>(null);
  const on = useOnScreen(ref, 0.15);
  const reduce = useReduced();
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (on) setSeen(true);
  }, [on]);
  const go = seen || reduce;
  const [f, s1, s2] = ART;
  return (
    <div ref={ref} className={`jw-mag ${go ? "go" : ""}`} style={{ pointerEvents: "none" }}>
      <div className="jw-mast">
        <span className="jw-mast-name">The Bleed AI blog</span>
        <span className="jw-mast-sub">Studies from our own data</span>
      </div>
      <div className="jw-mag-grid">
        <article className="jw-feat jw-in" style={{ ["--d" as string]: "0ms" }}>
          <div className="jw-cover" style={{ backgroundImage: `url(${img(f.slug)})` }} />
          <div className="jw-feat-body">
            <span className="jw-kicker">New study</span>
            <h3>{f.title}</h3>
            <p>{f.blurb}</p>
            <Byline a={f} />
          </div>
        </article>
        {[s1, s2].map((a, i) => (
          <article key={a.slug} className="jw-side jw-in" style={{ ["--d" as string]: `${140 + i * 120}ms` }}>
            <div className="jw-cover" style={{ backgroundImage: `url(${img(a.slug)})` }} />
            <div className="jw-side-body">
              <span className="jw-kicker">{i === 0 ? "Data" : "Research"}</span>
              <h4>{a.title}</h4>
              <p>{a.blurb}</p>
              <Byline a={a} />
            </div>
          </article>
        ))}
      </div>
      <div className="jw-fade" aria-hidden="true">
        {MORE.map((a, i) => (
          <article key={a.slug} className="jw-ghost jw-in" style={{ ["--d" as string]: `${420 + i * 80}ms` }}>
            <div className="jw-cover" style={{ backgroundImage: `url(${img(a.slug)})` }} />
            <h5>{a.title}</h5>
            <div className="jw-ghost-meta">{a.date} · {a.read}</div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- Report tab (unchanged content) ---------- */

function Sample({ label, note, chip, children }: { label: string; note: string; chip: string; children: ReactNode }) {
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-3">
      <div className="flex items-center justify-between gap-2">
        <span className="pp-cap">{label}</span>
      </div>
      {children}
      <div className="pp-cap-row">
        <span>From your</span> <SlotChip id={chip} size="sm" /> <span>{note}</span>
      </div>
    </div>
  );
}

/* ---------- the section ---------- */

const BG_LOGOS: { src: string; alt: string; style: React.CSSProperties }[] = [
  { src: "/images/brand/linkedin.png", alt: "", style: { left: "3%", top: "12%", width: 64 } },
  { src: "/images/brand/chatgpt.png", alt: "", style: { right: "4%", top: "9%", width: 72 } },
  { src: "/images/brand/claude.png", alt: "", style: { left: "6%", top: "58%", width: 58 } },
  { src: "/images/brand/google.png", alt: "", style: { right: "6%", top: "55%", width: 60 } },
];

export default function JudgeWorkV2() {
  const ref = useRef<HTMLElement | null>(null);
  const on = useOnScreen(ref, 0.02);
  return (
    <section ref={ref} className={`jw-sec pp-sec snap ${on ? "is-on" : ""}`}>
      <style>{CSS}</style>
      <div className="jw-bg" aria-hidden="true">
        {BG_LOGOS.map((l, i) => (
          <img key={l.src} src={l.src} alt={l.alt} style={{ ...l.style, animationDelay: `${-i * 2.3}s` }} />
        ))}
      </div>
      <div className="pp-in" style={{ position: "relative" }}>
        <h2 className="pp-h2 rv text-center">Judge the work yourself.</h2>
        <p className="pp-lead rv pp-w text-center">Written in your voice, approved by you before anything goes live.</p>
        <div className="rv mt-8">
          <WorkTabs
            tabs={[
              {
                id: "post",
                label: "LinkedIn posts",
                node: (
                  <div className="mx-auto flex max-w-5xl flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pp-cap">LinkedIn posts</span>
                    </div>
                    <LinkedInTab />
                    <div className="pp-cap-row">
                      <span>From your</span> <SlotChip id="linkedin-posts" size="sm" /> <span>service, 8 a month.</span>
                    </div>
                  </div>
                ),
              },
              {
                id: "article",
                label: "Articles",
                node: (
                  <div className="mx-auto flex max-w-5xl flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="pp-cap">Articles on your site</span>
                    </div>
                    <ArticlesTab />
                    <div className="pp-cap-row">
                      <span>From your</span> <SlotChip id="articles" size="sm" />{" "}
                      <span>service. Every article gets custom images, an interactive piece and a GIF.</span>
                    </div>
                  </div>
                ),
              },
              {
                id: "report",
                label: "The monthly report",
                node: (
                  <Sample label="The monthly report" chip="ai-search" note="service. Every month you see who gets named.">
                    <ReportDemo />
                  </Sample>
                ),
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

const CSS = `
.jw-sec{position:relative;overflow-x:clip}
.jw-bg{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}
.jw-bg img{position:absolute;height:auto;opacity:.16;animation:jw-float 14s ease-in-out infinite;animation-play-state:paused}
.jw-sec.is-on .jw-bg img{animation-play-state:running}
@keyframes jw-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.jw-wrap{display:flex;flex-direction:column;gap:14px}
.jw-legend{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:13px;color:var(--sub,#55555d)}
.jw-legend-real{font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:var(--ink,#0e0e10);border-radius:3px;padding:2px 6px}
.jw-ex{display:inline-flex;flex:none;align-items:center;white-space:nowrap;font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#6b6b73;border:1px solid #c9c9d0;background:#fff;border-radius:4px;padding:1px 6px}
.jw-feed{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
.jw-col{display:flex;flex-direction:column;gap:18px;min-width:0}
.jw-col2{margin-top:56px}
@media(max-width:820px){.jw-feed{grid-template-columns:1fr}.jw-col2{margin-top:0}}
.jw-card{border-radius:10px;box-shadow:0 0 0 1px rgba(0,0,0,.1),0 18px 40px -22px rgba(14,14,16,.45)}
.jw-reveal{display:grid;grid-template-rows:0fr;opacity:0;transform:translateY(8px);transition:grid-template-rows .5s cubic-bezier(.2,.7,.2,1),opacity .45s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.jw-reveal.is-open{grid-template-rows:1fr;opacity:1;transform:none}
.jw-reveal-in{overflow:hidden;min-height:0}
.jw-dm{padding:4px 12px 12px}
.jw-dm-head{display:flex;flex-wrap:wrap;align-items:center;gap:8px;font-size:12px;font-weight:700;color:#b1130f;padding:6px 4px}
.jw-dm-arrow{font-size:14px}
.jw-dm-box{border:1px solid #dcdcdc;border-radius:8px;background:#fff;padding:8px 10px;box-shadow:0 8px 20px -14px rgba(0,0,0,.4)}
.jw-dm-top{display:flex;align-items:center;gap:8px;font-size:12.5px;color:#191919;padding-bottom:8px;border-bottom:1px solid #eee;margin-bottom:8px}
.jw-dm-sub{margin-left:auto;font-size:11px;color:#666}
.jw-bub{max-width:86%;background:#f2f2f2;color:#191919;font-size:13px;line-height:1.4;border-radius:12px 12px 12px 3px;padding:7px 10px;margin:0 0 6px}
.jw-bub.me{margin-left:auto;background:#0a66c2;color:#fff;border-radius:12px 12px 3px 12px}
/* magazine */
.jw-mag{position:relative;border-radius:10px;background:var(--card2,#fff);padding:18px 18px 0;box-shadow:0 0 0 1px rgba(14,14,16,.1),0 22px 50px -28px rgba(14,14,16,.5);overflow:hidden}
.jw-mast{display:flex;align-items:baseline;justify-content:space-between;gap:12px;border-bottom:2px solid var(--ink,#0e0e10);padding-bottom:10px;margin-bottom:16px}
.jw-mast-name{font-size:20px;font-weight:700;letter-spacing:-.02em;color:var(--ink,#0e0e10)}
.jw-mast-sub{font-size:12px;color:var(--sub,#55555d);text-transform:uppercase;letter-spacing:.08em}
.jw-mag-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.jw-feat{grid-column:1 / -1;display:grid;grid-template-columns:1.35fr 1fr;gap:24px;align-items:center;min-width:0;padding-bottom:20px;border-bottom:1px solid rgba(14,14,16,.12)}
.jw-side{display:flex;flex-direction:column;min-width:0}
.jw-cover{aspect-ratio:16/9;background-size:cover;background-position:center;background-color:#e7e4dc;border-radius:6px;box-shadow:0 0 0 1px rgba(14,14,16,.08)}
.jw-feat-body{display:flex;flex-direction:column;gap:10px}
.jw-side-body{padding-top:10px;display:flex;flex-direction:column;gap:6px}
.jw-kicker{font-size:11px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#b1130f}
.jw-feat h3{margin:0;font-size:clamp(22px,2.6vw,32px);line-height:1.12;font-weight:700;letter-spacing:-.02em;color:var(--ink,#0e0e10)}
.jw-side h4{margin:0;font-size:clamp(16px,1.7vw,19px);line-height:1.2;font-weight:700;letter-spacing:-.01em;color:var(--ink,#0e0e10)}
.jw-feat p,.jw-side p{margin:0;color:var(--sub,#55555d);font-size:14px;line-height:1.5}
.jw-side p{font-size:13px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.jw-by{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12px;color:var(--sub,#55555d);margin-top:2px}
.jw-by img{width:24px;height:24px;border-radius:50%;object-fit:cover}
.jw-by i{font-style:normal;opacity:.5}
.jw-fade{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:14px;margin:22px -6px 0;padding:0 6px;height:150px;overflow:hidden;filter:blur(5px);opacity:.7;-webkit-mask-image:linear-gradient(to bottom,#000 0%,transparent 92%);mask-image:linear-gradient(to bottom,#000 0%,transparent 92%)}
.jw-ghost h5{margin:8px 0 0;font-size:13px;line-height:1.25;font-weight:700;color:var(--ink,#0e0e10)}
.jw-ghost-meta{font-size:11px;color:var(--sub,#55555d);margin-top:4px}
@media(max-width:820px){
 .jw-mag{padding:14px 14px 0}
 .jw-mag-grid{grid-template-columns:1fr}
 .jw-feat{grid-template-columns:1fr;gap:12px}
 .jw-fade{grid-template-columns:repeat(3,minmax(0,1fr));height:130px}
 .jw-fade .jw-ghost:nth-child(n+4){display:none}
 .jw-mast-sub{display:none}
}
.jw-in{opacity:0;transform:translateY(14px);transition:opacity .6s ease var(--d,0ms),transform .6s cubic-bezier(.2,.7,.2,1) var(--d,0ms)}
.jw-mag.go .jw-in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){
 .jw-in,.jw-reveal{transition:none}
 .jw-in{opacity:1;transform:none}
 .jw-reveal{grid-template-rows:1fr;opacity:1;transform:none}
 .jw-bg img{animation:none}
}
`;
