import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { generateMetadata } from "@/lib/seo";
import { PaperShell, TextLink } from "@/components/paper";
import Calendar from "@/components/book/Calendar";
import { BookedSlip, BookedText } from "@/components/plan-builder/booked";
import TrustStrip from "@/components/home/TrustStrip";
import { freeBuildHref } from "@/lib/free-build";
import "@/components/book/book.css";

export const metadata: Metadata = generateMetadata({
  title: "Book 15 minutes with the founder",
  description: "15 minutes with Taha, founder of BleedAI. He shows you what we found about your company, asks what your website can't tell us, and says what we'd run first. Plans start at $2,500 a month. No pitch deck.",
  path: "/book-call",
  keywords: ["book a call BleedAI", "talk to Taha Anwar", "B2B marketing call"],
});

// One-action page: who you meet, what the 15 minutes hold, the calendar. The minutes are the call as Taha runs it
// (campaign-master .claude/skills/trial-call/SKILL.md, "The call 1 card"). The calendar is the same one as before.
// Its address still ends in "2-week-free-trial"; only somebody in Calendly can rename it.
const CAL = "https://calendly.com/bleedai/bleedai-start-your-services-or-a-2-week-free-trial?embed_domain=bleedai.com&embed_type=Inline&text_color=0e0e10&primary_color=c4161c&hide_gdpr_banner=1&hide_event_type_details=1";
// mine = the words for somebody who arrives from the pricing page with a plan ({plan} = "Growth, $4,600 a month")
const MINUTES: { from: number; to: number; title: string; body: string; mine?: [string, string] }[] = [
  { from: 0, to: 3, title: "What we found", body: "Two or three things about your company, on screen." },
  { from: 3, to: 9, title: "What your site can't tell us", body: "Five questions at most. Where your last customers came from is usually the first." },
  { from: 9, to: 13, title: "What we'd run first", body: "Plans start at $2,500 a month. You hear what that would buy for you.", mine: ["Your plan", "{plan}. What we'd keep, change or leave out."] },
  { from: 13, to: 15, title: "What you get next", body: "The first piece we'd make for you, free.", mine: ["What happens in week one", "Who does what, and what you see first."] },
];

export default function BookCall() {
  return (
    <PaperShell>
      <div className="pp-in bk" style={{ paddingTop: "clamp(34px, 4.6vw, 64px)" }}>
        <div className="bk-l">
          <h1 className="pp-h1"><BookedText plain="15 minutes with Taha." booked="Pick a time. Taha has your plan." /></h1>
          <p className="pp-sub mt-4"><BookedText plain="A strategy call with the founder, not a salesperson. No pitch deck." booked="A 15 minute strategy call with the founder, not a salesperson. No pitch deck." /></p>
          <BookedSlip className="bk-slip" />
          <ul className="bk-short"><li>What we found about your company</li><li><BookedText plain="What we'd run first, from $2,500 a month" booked="What we'd keep, change or leave out of your plan" /></li><li><BookedText plain="What we'd make for you, free" booked="What happens in week one" /></li></ul>
          <ol className="bk-tape">
            {MINUTES.map((m, i) => (
              <li key={m.from} className="rv" style={{ "--len": m.to - m.from, "--d": `${i * 90}ms` } as CSSProperties}>
                <span className="bk-min">{m.from}<i>min</i></span>
                <div><h2>{m.mine ? <BookedText plain={m.title} booked={m.mine[0]} /> : m.title}</h2><p>{m.mine ? <BookedText plain={m.body} booked={m.mine[1]} /> : m.body}</p></div>
              </li>
            ))}
            <li className="bk-mark" aria-hidden="true" />
            <li className="bk-end"><span className="bk-min">15<i>min</i></span><div><p>Not a fit? You&apos;ll hear that too.</p></div></li>
          </ol>
        </div>
        <div className="bk-r">
          <div className="bk-who">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/taha-headshot.jpg" alt="Taha Anwar" width={72} height={72} />
            <p><b>Taha Anwar</b><span>Taught AI to more than a million students, then built BleedAI.</span></p>
          </div>
          <Calendar src={CAL} />
          <p className="pp-small mt-4">Rather see our work first? <TextLink href={freeBuildHref()}>Get your first build free</TextLink></p>
        </div>
      </div>
      <div style={{ padding: "clamp(56px, 7vw, 88px) 0 72px" }}><TrustStrip /></div>
    </PaperShell>
  );
}
