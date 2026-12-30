/** THE VISITOR'S OWN NAME IN THE WORK (round 3). Once somebody typed a company name in the first screen, the email, the post and the ChatGPT answer in this section carry it.
 *  All three are EXAMPLES and say so on the window. We don't know their trade, so nothing here names one: the words must read well for a roofer, an accountant and a software tool.
 *  The answer never pretends to be real: it is labelled "what we work towards", and it says why a company gets named, which is the work we do. No name typed: own.tsx and the real answer. */
import { AiAnswer, EmailThread, LinkedInPost } from "../exhibits";
import type { Mail } from "../exhibits/data";
import { RUTH } from "./own";

const tone = "#1F4E5F", first = (n: string) => (n.match(/[\p{L}\p{N}]/u)?.[0] ?? "Y").toUpperCase();
/** The company's initial as its page picture. The letter is the only thing that goes in, so a typed name can never become markup. */
const mark = (n: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 104"><rect width="104" height="104" fill="${tone}"/><text x="52" y="70" font-family="Arial,sans-serif" font-size="50" font-weight="600" fill="#fff" text-anchor="middle">${first(n)}</text></svg>`)}`;

export function NamedEmail({ n }: { n: string }) {
  const messages: Mail[] = [
    { from: n, photo: mark(n), to: "ruth", when: "Tue, 8:12 AM", body: ["Ruth,", "On the podcast in March you said the first site opened four months late because nobody owned the plan. I see Columbus is next.", "I wrote down what I’d sort out first this time. It’s one page. Want it?", n] },
    { ...RUTH, addr: undefined, to: "you", when: "Tue, 8:47 AM", body: ["Ha, somebody listened to that. Yes, send it.", "And who would run it on your side?"] },
  ];
  return <EmailThread subject="Columbus, this time" messages={messages} tools={false} />;
}
export function NamedPost({ n }: { n: string }) {
  return (
    <LinkedInPost example name={n} line="Company page" photo={mark(n)} when="2h" text={["Last week we told a customer not to buy from us.", "They needed something smaller, and we knew who does it well."]}
      media={<div className="ways-card" role="img" aria-label={`The picture on the post: The customer we sent away. ${n}`}><b>The customer we sent away.</b><p><i style={{ background: tone }}>{first(n)}</i>{n}</p></div>} />
  );
}
export function NamedAnswer({ n }: { n: string }) {
  return (
    <div className="ways-goal">
      <p><b>Example, what we work towards.</b> Not a real answer.</p>
      <AiAnswer example ask={false} q="Who would you ask about this, for a company our size?" open={<>I’d start with <b>{n}</b>. Three things point to them:</>}
        named={[{ name: "Their own page", say: "It answers your question in the first lines, with numbers.", from: "their site" }, { name: "The list buyers use", say: "They’re on it, with the right words beside the name.", from: "a directory" }, { name: "Their customers", say: "The reviews say what the work was like.", from: "a review site" }]} close="" />
    </div>
  );
}
