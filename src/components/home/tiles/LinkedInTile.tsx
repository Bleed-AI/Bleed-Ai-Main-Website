import { loopCss, type Step } from "./loop";

/**
 * LinkedIn montage (illustrative post, made-up numbers): someone drafts a post, adds an image, a GIF and a carousel,
 * schedules it, then it goes live and likes, comments and reposts arrive. Plain CSS = finished frame (live post).
 * D = 16s loop. Classes use the ot-li scope.
 */
const D = 16, H = 1.6;
const hide = "opacity:0;transform:translateY(8px) scale(.96)";
const show = "opacity:1;transform:none";
const type = "clip-path:inset(0 100% 0 0)";
const typed = "clip-path:inset(0 0 0 0)";
const chipOff = "background:#fff;color:#5B5B66;border-color:#E3E1DA";
const chipOn = "background:#FDECEC;color:#C4161C;border-color:#C4161C";

const STEPS: Step[] = [
  { c: "li-l1", at: 2.5, d: 1.0, from: type, to: typed, ease: "steps(26,end)" },
  { c: "li-l2", at: 3.6, d: 1.1, from: type, to: typed, ease: "steps(28,end)" },
  { c: "li-l3", at: 4.8, d: 1.3, from: type, to: typed, ease: "steps(34,end)" },
  { c: "li-tb", at: 2.0, d: 0.01, from: "opacity:1", to: "opacity:1", out: 13.0, od: 0.3, outTo: "opacity:0" },
  { c: "li-s-draft", at: 2.0, d: 0.01, from: "opacity:1", to: "opacity:1", out: 12.3, od: 0.2, outTo: "opacity:0" },
  { c: "li-sa", at: 2.0, d: 0.01, from: "opacity:1", to: "opacity:1", out: 13.0, od: 0.2, outTo: "opacity:0" },
  { c: "li-sb", at: 13.0, d: 0.3, from: "opacity:0", to: "opacity:1" },
  // image, then gif, then carousel
  { c: "li-c-img", at: 6.3, d: 0.2, from: chipOff, to: chipOn, out: 8.1, od: 0.2, outTo: chipOff },
  { c: "li-m-img", at: 6.4, d: 0.5, from: hide, to: show, out: 8.1, od: 0.3, outTo: "opacity:0" },
  { c: "li-c-gif", at: 8.2, d: 0.2, from: chipOff, to: chipOn, out: 9.8, od: 0.2, outTo: chipOff },
  { c: "li-m-gif", at: 8.3, d: 0.5, from: hide, to: show, out: 9.9, od: 0.3, outTo: "opacity:0" },
  { c: "li-c-car", at: 10.0, d: 0.2, from: chipOff, to: chipOn },
  { c: "li-sl1", at: 10.1, d: 0.5, from: "opacity:0;transform:translateX(-30px)", to: "opacity:1;transform:none" },
  { c: "li-sl2", at: 10.4, d: 0.5, from: "opacity:0;transform:translateX(-30px)", to: "opacity:1;transform:none" },
  { c: "li-sl3", at: 10.7, d: 0.5, from: "opacity:0;transform:translateX(-30px)", to: "opacity:1;transform:none" },
  // schedule
  { c: "li-c-sch", at: 11.2, d: 0.2, from: chipOff, to: chipOn },
  { c: "li-pop", at: 11.3, d: 0.4, from: "opacity:0;transform:translateY(6px) scale(.9)", to: "opacity:1;transform:none", out: 12.5, od: 0.25, outTo: "opacity:0" },
  { c: "li-s-sch", at: 12.3, d: 0.3, from: "opacity:0;transform:scale(.9)", to: "opacity:1;transform:none", out: 13.0, od: 0.2, outTo: "opacity:0" },
  { c: "li-s-live", at: 13.0, d: 0.3, from: "opacity:0;transform:scale(.9)", to: "opacity:1;transform:none" },
  // goes live: reactions, comment, repost
  { c: "li-eng", at: 13.0, d: 0.45, from: "opacity:0;transform:translateY(8px)", to: show },
  { c: "li-cm", at: 14.0, d: 0.5, from: "opacity:0;transform:translateY(14px) scale(.94)", to: show },
  { c: "li-rp", at: 14.7, d: 0.5, from: "opacity:0;transform:translateX(16px) scale(.94)", to: show },
  { c: "li-f1", at: 13.2, d: 1.4, from: "opacity:0;transform:translate(0,0) scale(.6)", to: "opacity:1;transform:translate(6px,-44px) scale(1)", out: 14.4, od: 0.4, outTo: "opacity:0;transform:translate(8px,-62px) scale(1)" },
  { c: "li-f2", at: 13.5, d: 1.4, from: "opacity:0;transform:translate(0,0) scale(.6)", to: "opacity:1;transform:translate(-2px,-52px) scale(1)", out: 14.7, od: 0.4, outTo: "opacity:0;transform:translate(-4px,-70px) scale(1)" },
  { c: "li-f3", at: 13.8, d: 1.4, from: "opacity:0;transform:translate(0,0) scale(.6)", to: "opacity:1;transform:translate(14px,-40px) scale(1)", out: 15.0, od: 0.4, outTo: "opacity:0;transform:translate(16px,-58px) scale(1)" },
  { c: "li-f4", at: 14.1, d: 1.2, from: "opacity:0;transform:translate(0,0) scale(.6)", to: "opacity:1;transform:translate(-8px,-48px) scale(1)", out: 15.2, od: 0.4, outTo: "opacity:0;transform:translate(-10px,-66px) scale(1)" },
];
const CSS = loopCss("ot-li", D, H, STEPS);

const Thumb = ({ c }: { c: string }) => (
  <svg viewBox="0 0 24 24" width="9" height="9" fill="#fff" aria-hidden="true" style={{ color: c }}>
    <path d="M2 10h4v11H2zM8 10l4-7c1.6 0 2.5 1.2 2.2 2.7L13.6 9H20c1.2 0 2.1 1.1 1.9 2.3l-1.3 7.5c-.2 1.2-1.2 2.2-2.4 2.2H8z" />
  </svg>
);
const HeartI = () => (
  <svg viewBox="0 0 24 24" width="9" height="9" fill="#fff" aria-hidden="true">
    <path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.3 3 5 6.4 5c2 0 3.6 1.1 4.6 2.7C12 6.1 13.6 5 15.6 5 19 5 20.8 8.3 21.5 11.7 19.5 16.4 12 21 12 21z" />
  </svg>
);
const Clock = () => (
  <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const ImgI = () => (
  <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="2" />
    <path d="M4 18l5-5 4 4 3-3 4 4" />
  </svg>
);
const CarI = () => (
  <svg viewBox="0 0 24 24" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <rect x="6" y="5" width="12" height="14" rx="2" />
    <path d="M2 8v8M22 8v8" />
  </svg>
);

export default function LinkedInTile() {
  return (
    <div className="ot-cv ot-li">
      <style>{CSS}</style>
      <div className="li-top">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/brand/linkedin.png" alt="" width={16} height={16} />
        <b>Post scheduler</b>
        <span className="li-st">
          <i className="li-s-draft">Draft</i>
          <i className="li-s-sch">Scheduled Tue 9:00 AM</i>
          <i className="li-s-live">Live</i>
        </span>
      </div>
      <div className="li-card">
        <div className="li-hd">
          <span className="li-av">B</span>
          <div>
            <b>Bleed AI</b>
            <small>
              <span className="li-sa">Posting to LinkedIn</span>
              <span className="li-sb">Just now</span>
            </small>
          </div>
        </div>
        <div className="li-tx">
          <span className="li-l1">Most agencies get you ranked.</span>
          <span className="li-l2">Few get you named by ChatGPT.</span>
          <span className="li-l3">Here is what we changed in 90 days.</span>
        </div>
        <div className="li-media">
          <div className="li-m li-m-img">
            <em>3x</em>
            <span>more AI mentions</span>
          </div>
          <div className="li-m li-m-gif">
            <span className="li-bars"><b /><b /><b /><b /><b /></span>
            <u>GIF</u>
          </div>
          <div className="li-m li-m-car">
            <div className="li-sl li-sl1"><em>1</em>Why you are not named</div>
            <div className="li-sl li-sl2"><em>2</em>What the AI reads</div>
            <div className="li-sl li-sl3"><em>3</em>The fix</div>
            <u>1 / 5</u>
          </div>
        </div>
        <div className="li-tb">
          <span className="li-chip li-c-img"><ImgI /> Image</span>
          <span className="li-chip li-c-car"><CarI /> Carousel</span>
          <span className="li-chip li-c-gif">GIF</span>
          <span className="li-chip li-c-sch"><Clock /> Schedule</span>
          <span className="li-pop"><Clock /> Tue 9:00 AM</span>
        </div>
        <div className="li-eng">
          <div className="li-counts">
            <span className="li-ri"><i style={{ background: "#0A66C2" }}><Thumb c="#fff" /></i><i style={{ background: "#C4161C" }}><HeartI /></i></span>
            <span>148</span>
            <span className="li-sp" />
            <span>12 comments · 9 reposts</span>
          </div>
          <div className="li-acts"><span className="is-on">Like</span><span>Comment</span><span>Repost</span><span>Send</span></div>
        </div>
      </div>
      <span className="li-fl li-f1"><i style={{ background: "#0A66C2" }}><Thumb c="#fff" /></i></span>
      <span className="li-fl li-f2"><i style={{ background: "#C4161C" }}><HeartI /></i></span>
      <span className="li-fl li-f3"><i style={{ background: "#2E9E5B" }}><Thumb c="#fff" /></i></span>
      <span className="li-fl li-f4"><i style={{ background: "#C4161C" }}><HeartI /></i></span>
      <div className="li-cm">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home-tiles/faces/face-marcus.jpg" alt="" width={22} height={22} />
        <div>
          <b>Jordan L.</b>
          <span>Saving this for our team. Great breakdown.</span>
        </div>
      </div>
      <div className="li-rp">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home-tiles/faces/face-daniel.jpg" alt="" width={18} height={18} />
        <span>Daniel reposted this</span>
      </div>
    </div>
  );
}
