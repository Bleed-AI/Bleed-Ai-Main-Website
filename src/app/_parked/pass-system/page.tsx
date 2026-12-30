import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { generateMetadata as buildMeta } from "@/lib/seo";
import Navigation from "@/components/Navigation";
import PassSystem from "@/components/PassSystem";
import FooterCompact from "@/components/FooterCompact";
import FinalAsk from "@/components/home/FinalAsk";
import HomeMotion from "@/components/home/HomeMotion";
import "@/app/home-light.css";
import "@/components/shortlisted/paper-sub.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap", weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = buildMeta({
  title: "The Pass System",
  description: "One email is easy to ignore. Four doors in 30 days is not. We work your target accounts in passes, each with a new door and a better reason, so the person who signs actually sees you.",
  path: "/pass-system",
  // noindex during the rebuild review; switched on at go-live.
  noindex: true,
});

const detail = [
  { day: "Day 0", title: "Warm on LinkedIn", goal: "Get on their radar", door: "LinkedIn", send: "A warm connection and a note that fits them", reply: "A connection accept, or any reply" },
  { day: "Day 3", title: "The give", goal: "Give before we ask", door: "Email", send: "Something genuinely useful, no pitch", reply: "A response, or a click that shows interest" },
  { day: "Day 12", title: "Inside the team", goal: "Get inside the account", door: "Email + LinkedIn", send: "A second person, a new angle", reply: "A forward, or a yes to talk" },
  { day: "Day 20", title: "Every door", goal: "Use every door we have", door: "Direct mail + warm phone", send: "A physical card, then a warm call", reply: "A meeting booked" },
];

const forks = [
  { label: "Yes", next: "We book the meeting and hand it to you." },
  { label: "Yes, then quiet", next: "The AI chases politely until they re-engage or clearly pass." },
  { label: "Not now", next: "We park them and come back when the timing fits." },
  { label: "Remove me", next: "We stop at once and suppress them everywhere." },
];

export default function PassSystemPage() {
  return (
    <div className={`${jakarta.variable} bai-jakarta`}>
      <main className="bai bai-light paper-sub relative overflow-x-clip">
        <Navigation light />

        {/* This page describes the retired pass model; outbound now lives at /outbound/ (2026-10-30). */}
        <div className="px-5 pt-20 sm:px-8 sm:pt-[88px]">
          <a href="/outbound/" className="ps-banner mx-auto flex max-w-3xl flex-col items-start gap-1 px-5 py-3.5 text-[15px] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span>Our outbound service has a new home, with a plan you can change any month.</span>
            <span className="flex-shrink-0 font-semibold ps-banner-go">See Outbound &rarr;</span>
          </a>
        </div>

        <PassSystem />

        {/* Each pass in detail */}
        <section className="ps-sec snap px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="ps-h2 text-center mb-10">Four passes, four reasons to be seen.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {detail.map((d) => (
                <div key={d.day} className="ps-card p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="ps-day-tag">{d.day}</span>
                    <span className="font-semibold text-[18px]">{d.title}</span>
                  </div>
                  <dl className="flex flex-col gap-2.5 text-[15px]">
                    <div className="flex gap-3"><dt className="w-24 flex-shrink-0 ps-dt">Goal</dt><dd>{d.goal}</dd></div>
                    <div className="flex gap-3"><dt className="w-24 flex-shrink-0 ps-dt">Door</dt><dd>{d.door}</dd></div>
                    <div className="flex gap-3"><dt className="w-24 flex-shrink-0 ps-dt">We send</dt><dd>{d.send}</dd></div>
                    <div className="flex gap-3"><dt className="w-24 flex-shrink-0 ps-dt">Counts as</dt><dd>{d.reply}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The four branches */}
        <section className="ps-sec snap px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="ps-h2 text-center mb-3">A reply can go four ways.</h2>
            <p className="ps-sub text-center mb-10 max-w-xl mx-auto">
              Every response changes the path. Here is what each one means and what happens next.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {forks.map((f) => (
                <div key={f.label} className="ps-card p-6">
                  <span className="ps-chip mb-4">{f.label}</span>
                  <p className="text-[15px] leading-relaxed ps-sub">{f.next}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="snap"><FinalAsk /></div>
        <HomeMotion />
      </main>
      <div className="bai">
        <FooterCompact />
      </div>
    </div>
  );
}
