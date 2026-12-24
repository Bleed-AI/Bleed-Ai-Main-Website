"use client";

import { useEffect, useRef } from "react";
import "./articles.css";

/**
 * Homepage tile: "Articles and website". A blog index with several of our real articles; one is clicked open so you
 * see how detailed it is (headline, intro, a chart, section heads, body), while a small Google panel shows that
 * article's search position climbing from #9 to #2.
 * The markup is the FINISHED frame (article open, rank #2). Motion starts only after mount, only with reduced
 * motion off, and only while the tile is on screen.
 * Titles, banners and the 100 / 50 / 32 chart are from src/content/blog (how-many-follow-up-emails).
 */
const POSTS = [
  { title: "Two Thirds of Cold Email Replies Come From Nobody", img: "what-people-reply-to-cold-emails", min: "8 min read" },
  { title: "How Many Follow-Ups? The Second Email Is Worth Half the First", img: "how-many-follow-up-emails", min: "9 min read", open: true },
  { title: "Does ChatGPT Read Your Website? Check the Firewall Too", img: "does-chatgpt-read-your-website", min: "7 min read" },
  { title: "Two Words Knocked Pipedrive Out of ChatGPT's Answer", img: "how-small-companies-get-recommended-by-chatgpt", min: "8 min read" },
];

export default function ArticlesTile() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let armed = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !armed) {
          armed = true;
          el.setAttribute("data-play", "1");
        }
        el.setAttribute("data-on", e.isIntersecting ? "1" : "0");
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="ot-ar" role="img" aria-label="Our detailed articles on a website. One is opened and read, and its Google search position climbs from number 9 to number 2.">
      <div className="ot-ar-stage" aria-hidden="true">
        <div className="ot-ar-win">
          <div className="ot-ar-bar">
            <i /><i /><i />
            <span className="ot-ar-url">bleedai.com/blog</span>
            <span className="ot-ar-prog" />
          </div>

          <div className="ot-ar-body">
            <div className="ot-ar-index">
              <div className="ot-ar-ih">Blog <small>Cold email and AI search, with the numbers</small></div>
              {POSTS.map((p) => (
                <div key={p.img} className={`ot-ar-row${p.open ? " ot-ar-pickrow" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/blog/${p.img}.png`} alt="" width={160} height={90} loading="lazy" />
                  <span><b>{p.title}</b><small>{p.min}</small></span>
                </div>
              ))}
            </div>

            <div className="ot-ar-post">
              <div className="ot-ar-crumb">Blog <span>/</span> Cold email</div>
              <div className="ot-ar-cols">
                <div className="ot-ar-txt">
                  <h4>How Many Follow-Ups? The Second Email Is Worth Half the First</h4>
                  <div className="ot-ar-by"><u>BA</u>Bleed AI research<span>9 min read</span></div>
                  <p className="ot-ar-lede">Two. If you have a long list of people you haven&apos;t written to yet, one at most.</p>
                  <p className="ot-ar-p1">We counted instead. We took the 31 campaigns we&apos;ve run since mid August where a good share of people got a first, a second and a third email.</p>
                </div>
                <figure className="ot-ar-fig">
                  <figcaption>What each email is worth</figcaption>
                  <div className="ot-ar-bars">
                    <span><i style={{ width: "78%", background: "#C4161C" }} /><b>100</b></span>
                    <span><i style={{ width: "39%" }} /><b>50</b></span>
                    <span><i style={{ width: "25%" }} /><b>32</b></span>
                  </div>
                  <div className="ot-ar-bl"><span>First</span><span>Second</span><span>Third</span></div>
                </figure>
              </div>
              <h5>The sum that decides it</h5>
              <p className="ot-ar-p2">Suppose you can send 3,000 emails this month. Write to 3,000 new people once each, or to 1,000 people three times. You get 61.</p>
              <h5 className="ot-ar-h2">Wait three days</h5>
              <p className="ot-ar-p3">Of 330 yeses, 84% arrived within a day and 95% within three days.</p>
            </div>
          </div>
        </div>

        <div className="ot-ar-cursor"><svg viewBox="0 0 16 22" width="16" height="22"><path d="M1 1v17l4.5-4 3 7 3-1.3-3-6.8H14z" fill="#0E0E10" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" /></svg></div>

        <div className="ot-ar-serp">
          <div className="ot-ar-sh">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/home-tiles/google.png" alt="" width={16} height={16} />
            <span className="ot-ar-q">how many follow up emails should you send</span>
          </div>
          <div className="ot-ar-res">
            <div className="ot-ar-rank">
              <small>Position</small>
              <span className="ot-ar-win2"><span className="ot-ar-strip">
                {[9, 8, 6, 5, 4, 3, 2].map((n) => (
                  <i key={n}><b>#{n}</b></i>
                ))}
              </span></span>
              <em>&#9650; 7</em>
            </div>
            <div className="ot-ar-hit">
              <span className="ot-ar-site"><u>B</u>bleedai.com <span>&rsaquo; blog &rsaquo; how-many-follow-up-emails</span></span>
              <b>How Many Follow-Ups? The Second Email Is Worth Half the First</b>
                          </div>
          </div>
          <svg className="ot-ar-chart" viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 24H100M0 14H100M0 4H100" stroke="#ECE8DE" strokeWidth=".6" fill="none" />
            <polyline className="ot-ar-line" pathLength={1} points="3,3 19,7 35,11 51,15 67,18 83,21 97,24" fill="none" stroke="#C4161C" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" transform="translate(0,26) scale(1,-1)" />
          </svg>
        </div>
        <div className="ot-ar-veil" />
      </div>
    </div>
  );
}
