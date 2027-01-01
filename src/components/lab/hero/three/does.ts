import { JOBS } from "@/components/sprint/home/jobs";
/** The same thirty jobs as jobs.ts, in the words a founder would use. Mixed, so that neighbours do different work. */
const DOES: Record<string, string> = { list: "Finds who to write to", check: "Checks every address", inbox: "Looks after the inboxes", email: "Writes the emails", test: "Tests what works", reply: "Answers email replies", follow: "Chases the quiet ones", meet: "Books the meeting", linkedin: "Invites buyers on LinkedIn", old: "Writes to your old leads", post: "Writes your LinkedIn posts", carousel: "Designs the slides", schedule: "Posts on time", script: "Writes the films", animate: "Animates the films", sound: "Adds the sound", cut: "Cuts the videos",
  research: "Researches the article", article: "Writes the article", chart: "Draws the charts", fact: "Checks every fact", aicheck: "Checks what ChatGPT says", rival: "Watches your rivals", site: "Finds what AI can’t read", listing: "Rewrites your listings", chase: "Asks AI’s sources to list you", page: "Builds the landing page", calc: "Builds the calculator", guide: "Writes the guide", report: "Writes the monthly report" };
export const does = (i: number) => { const j = JOBS[(i * 7 + 5) % JOBS.length]; return DOES[j.id] ?? j.name; };
/** Name tags over the picture. Each has its own seat; who sits there changes one at a time. */
export function tags(host: HTMLElement | null, w: number) {
  const els = host ? (Array.from(host.querySelectorAll("[data-tag]")) as HTMLElement[]) : [];
  return (seat: number, who: number, x: number, y: number, on = true) => {
    const el = els[seat]; if (!el) return; const half = el.offsetWidth / 2 + 10; if (el.dataset.i !== String(who)) { el.dataset.i = String(who); el.textContent = does(who); el.classList.remove("is-new"); void el.offsetWidth; el.classList.add("is-new"); }
    el.style.opacity = on ? "1" : "0"; el.style.transform = `translate(${Math.round(Math.max(half, Math.min(w - half, x)))}px,${Math.round(y)}px) translate(-50%,-100%)`;
  };
}
