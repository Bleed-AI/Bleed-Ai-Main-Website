import "./hero.css";
/** Ratings as one quiet line. 5.0 is Clutch, 5 reviews; 4.9 is Taha's own Upwork profile, never "Bleed AI has 4.9" (PROOF-AND-CREDIBILITY.md, 23 Dec 2026). */
export default function Rate() {
  return <p className="hx-rate"><a href="https://clutch.co/profile/bleed-ai" target="_blank" rel="noopener noreferrer"><b>5.0</b> Clutch, 5 reviews</a> <a href="https://www.upwork.com/freelancers/~01205b53aeda887582" target="_blank" rel="noopener noreferrer"><b>4.9</b> Upwork, Taha&apos;s profile</a></p>;
}
