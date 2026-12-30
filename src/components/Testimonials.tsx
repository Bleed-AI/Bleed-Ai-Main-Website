"use client";

import { useState } from "react";
import Reveal from "@/components/Reveal";
import { useMounted } from "@/components/useMounted";

/**
 * Proof rule (2026-12-30): a line in quotation marks beside a video is a line the person says or wrote, with a row in
 * campaign-master clients/bleedai/PROOF-AND-CREDIBILITY.md. Where we hold none, `about` says what the video is, without quotes.
 * Taken out that day: "Over 100 opportunities in December alone..." (Taha says it in the video, not Martijn), "Night and day
 * difference" (not in Alberto's video), "From a 40% spam rate to near-zero" (no source), Capital Live Scan, "sold out, 150
 * attendees" (may be the year before us), the YouTube cover pictures ("100+ opportunities generated in 2 weeks!"), and the five stars on chat messages that never had stars.
 */
const videos: { videoId: string; photo: string; name: string; role: string; quote?: string; about?: string }[] = [
  {
    videoId: "ze3G9OwQcUg",
    photo: "/images/outbound/client-martijn.webp",
    name: "Martijn Versteeg",
    role: "Group Effort",
    quote: "I think communication and speed is super relevant and those are really good with Bleed.",
  },
  {
    videoId: "8sIZ_i7SsRk",
    photo: "/images/outbound/client-alberto.webp",
    name: "Alberto Castiel",
    role: "Minute Call",
    about: "One minute on the advice he got from us, in his own words.",
  },
  {
    videoId: "zYmFS6kOFsY",
    photo: "/images/outbound/client-ahmad.webp",
    name: "Ahmad Jabbir",
    role: "TEDx Speaker & Coach",
    quote: "Clear step-by-step guidance, practical tips, and real hands-on help. My spam rate dropped and I finally started seeing results.",
  },
];

type Wall = {
  pre: string;
  hl: string;
  post: string;
  name: string;
  co: string;
  av: { type: "logo" | "photo" | "initials" | "none"; val: string };
};

const wall: Wall[] = [
  { pre: "Great job, Taha! We can ", hl: "scale easily", post: " with this campaign. You're always great to work with.", name: "Jayanthi Raja", co: "Rebus AI", av: { type: "logo", val: "/images/co-rebusai.png" } },
  { pre: "Great job on the emails boss. I have a ", hl: "letter of intent coming from a big player!", post: "", name: "John Speights", co: "JAMS Media", av: { type: "initials", val: "JS" } },
  { pre: "Love to hear it, thank you again. ", hl: "First leads starting to come in", post: " after the rebuild.", name: "Hunter Owens", co: "Umbrella", av: { type: "photo", val: "/hunter-owens.jpg" } },
  { pre: "Whatever you think is best. ", hl: "I will pay the next invoice", post: " to start on the new campaign.", name: "Jay", co: "More Conversions", av: { type: "logo", val: "/images/co-moreconversions.png" } },
  { pre: "", hl: "1st confirmed ticket sale through you!", post: "", name: "Martijn Versteeg", co: "Group Effort", av: { type: "initials", val: "MV" } },
  { pre: "", hl: "I just paid the invoice", post: ", Taha. Excited to get started with you.", name: "Peter", co: "SupporterHub", av: { type: "initials", val: "P" } },
  { pre: "", hl: "Excited about the stats!", post: " Now it's about converting them to paid users.", name: "Jayanthi Raja", co: "Rebus AI", av: { type: "logo", val: "/images/co-rebusai.png" } },
  { pre: "", hl: "Exciting!", post: " Thank you for the update.", name: "Michael Leum", co: "FindHealthcareUSA", av: { type: "none", val: "" } },
];

function TestiCard({ v, delay }: { v: (typeof videos)[0]; delay: number }) {
  const [playing, setPlaying] = useState(false);
  return (
    <Reveal className="testi-card" delay={delay}>
      <div className="testi-thumb" onClick={() => setPlaying(true)}>
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${v.videoId}?autoplay=1&rel=0`}
            title={`${v.name} testimonial`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0, zIndex: 2 }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="testi-photo"
              src={v.photo}
              alt={v.name}
              style={{ objectPosition: "center 22%" }}
              loading="lazy"
            />
            <div className="testi-thumb-shade" />
            <div className="testi-play" style={{ position: "absolute" }}>
              <svg width="16" height="16" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
            </div>
            <div className="testi-thumb-name">{v.name}</div>
          </>
        )}
      </div>
      <div className="testi-body">
        <div className="testi-quote">{v.quote ? <>&ldquo;{v.quote}&rdquo;</> : v.about}</div>
        <div className="testi-name">{v.name}</div>
        <div className="testi-role">{v.role}</div>
      </div>
    </Reveal>
  );
}

function Avatar({ av, name }: { av: Wall["av"]; name: string }) {
  if (av.type === "none") return null;
  if (av.type === "initials") return <span className="wall-av-initials">{av.val}</span>;
  const cls = av.type === "photo" ? "wall-av wall-av-photo" : "wall-av";
  const altText = av.type === "photo" ? `${name} photo` : `${name} company logo`;
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={cls} src={av.val} alt={altText} />;
}

export default function Testimonials({ compact = false }: { compact?: boolean } = {}) {
  const mounted = useMounted();
  // Homepage (compact): six cards, one per person.
  const WALL6 = ["Martijn Versteeg", "Jayanthi Raja", "John Speights", "Hunter Owens", "Jay", "Peter"];
  const list = compact ? wall.filter((w, i, a) => WALL6.includes(w.name) && a.findIndex((x) => x.name === w.name) === i) : wall;
  return (
    <section id="testimonials">
      <div className="sec">
        <div className="sec-inner">
          {!compact && (
            <>
              <Reveal className="sec-label">What Clients Say</Reveal>
              <Reveal as="h2" className="sec-h2">
                <em>Hear it directly from them.</em>
              </Reveal>
              <Reveal as="p" className="sec-sub" delay={80}>
                Three videos, and messages clients sent us.
              </Reveal>
            </>
          )}

          <div className="testi-grid">
            {videos.map((v, i) => (
              <TestiCard key={i} v={v} delay={i * 90} />
            ))}
          </div>

          <Reveal className="wall-label">More from clients</Reveal>
          <Reveal className="wall-marquee">
            <div className="wall-track">
              {[...list, ...(mounted ? list : [])].map((w, i) => (
                <div className="wall-card" key={i} aria-hidden={i >= list.length}>
                  <div>
                    <div className="wall-quote">
                      &ldquo;{w.pre}
                      <span className={/^[,.!?]/.test(w.post) ? "hl hl-tight" : "hl"}>{w.hl}</span>
                      {w.post}&rdquo;
                    </div>
                  </div>
                  <div className="wall-who">
                    <Avatar av={w.av} name={w.name} />
                    <div>
                      <div className="wall-name">{w.name}</div>
                      <div className="wall-co">{w.co}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
