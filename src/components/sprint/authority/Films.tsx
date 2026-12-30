"use client";
import { useEffect, useRef, useState } from "react";
import Film from "./Film";
import { calm } from "./hooks";

/**
 * Showpiece 3. One film takes the band, with its own script running beside it: the line being spoken is marked, in time
 * with the picture (times from each film's caption file). The other two wait as tickets; press one and it takes the screen.
 */
type F = { src: string; kind: string; about: string; script: [number, string][] };
const FILMS: F[] = [
  { src: "just-say-ovens", kind: "One to laugh at", about: "She fixes ovens. Why won't she say it?", script: [
    [0, "So there's a man at a party who owns a bakery, and his oven broke this morning."],
    [4.3, "And the woman standing right next to him fixes ovens. She's the best in town."],
    [9, "And he turns round, and he goes, so, what do you do?"],
    [12.4, "And I mean, this is it. This is the moment."],
    [15.1, "We're passionate about solutions."],
    [17.8, "Oh, nice. Solutions to what?"],
    [20, "Challenges."],
    [21.8, "What kind of challenges?"],
    [23.3, "Complex ones. End to end."],
    [26.3, "And he thinks about it for a bit, and he goes, you don't happen to know anybody who does ovens, do you?"],
    [33.8, "And she looks him right in the eye, and she says, we're more in the thermal space."],
    [38.9, "So he goes home. And she goes home. And she tells her husband that networking doesn't work."],
    [44.2, "If you fix ovens, just say ovens."],
  ] },
  { src: "what-comes-back-v2", kind: "One with your numbers", about: "3,842 replies to cold emails, sorted", script: [
    [0, "I am beginning a lengthy homicide trial on Monday. That's a real reply to a cold email."],
    [5.4, "We sorted 3,842 of them, from our campaigns and our clients'. Almost seventy percent came from nobody."],
    [13.3, "The biggest pile, they're out of office. 1,576 of those. And honestly, some of the best writing in business is in there."],
    [21.2, "Not a single Zoom meeting. Imagine! I rejoice! You shall not find me here."],
    [27, "And somebody else is out having nachos. Yes, they are that good that they get their own call out."],
    [33.1, "Then 773 who don't work there anymore. One of them wrote, it's sweet to continue to include me on emails."],
    [40.4, "And nearly three hundred robots going, thank you, we got your message."],
    [44.5, "That leaves 1,205 actual people. But somebody can put that whole heap in your report and call it replies. And your reply rate comes out three times bigger."],
    [53.9, "So if you pay someone for this, ask them one question. Does your reply rate count the out of office notes?"],
    [60.1, "Because if it does, that homicide trial on Monday? That counted as a reply."],
  ] },
  { src: "tap-the-song", kind: "One that explains", about: "Why nobody gets your website", script: [
    [0, "Knock a song on your desk, and ask somebody which one it is. They won't get it. And that's pretty much what's wrong with your website."],
    [9.2, "A student at Stanford tried this in 1990, Elizabeth Newton. One person knocks a song that everybody knows. The other one has to name it."],
    [17.3, "And the ones knocking have to say how many the others will get. So they go, oh, about half."],
    [22.2, "They did a hundred and twenty songs. And the others got three."],
    [26.6, "Because if you're the one knocking, you can hear the whole thing in your head. The singing, the drums, all of it. And the other person's just getting knock, knock, knock."],
    [38, "And that's you, writing your own website. You've done this for years, so you write, end to end solutions for modern teams. And to you that's a song. And your customer hears knocking."],
    [50.1, "It's called the curse of knowledge. You'll find it in a book called Made to Stick."],
    [54.4, "So don't ask your team if the page is clear. They know the song. Show it to somebody who doesn't, your cousin or whoever, for ten seconds. Then close the laptop, and go, so what do we sell?"],
    [66.1, "They'll get it wrong, and you'll start explaining. Write down what you say. That's your website."],
  ] },
];

export default function Films() {
  const [big, setBig] = useState(0);
  const [at, setAt] = useState(0);
  const [asked, setAsked] = useState(false); // a ticket was pressed: that press is also "play"
  const roll = useRef<HTMLOListElement>(null);
  const strip = useRef<HTMLDivElement>(null); // on a phone the three parts are one strip: go back to the screen
  const f = FILMS[big];
  const time = (t: number) => {
    let i = 0;
    for (let k = 0; k < f.script.length; k++) if (t >= f.script[k][0]) i = k;
    setAt(i);
  };
  // the script moves inside its own sheet, never the page
  useEffect(() => {
    const ol = roll.current, li = ol?.children[at] as HTMLElement | undefined;
    if (!ol || !li) return;
    ol.scrollTo({ top: li.offsetTop - ol.clientHeight * 0.24, behavior: at ? "smooth" : "auto" });
  }, [at, big]);
  const show = (i: number) => { setAt(0); setAsked(true); setBig(i); strip.current?.scrollTo({ left: 0, behavior: calm() ? "auto" : "smooth" }); };

  return (
    <div className="sa-films">
      <div ref={strip} className="sa-screen">
      <Film key={f.src} src={`/images/sprint-authority/${f.src}`} label={`${f.kind}. ${f.about}`} onTime={time} now={asked} className="is-big" />
      <div className="sa-script">
        <h3>{f.kind}</h3>
        <ol ref={roll} tabIndex={0} aria-label={`Script: ${f.about}`}>
          {f.script.map(([t, l], i) => <li key={`${big}-${t}`} className={i === at ? "is-now" : ""}>{l}</li>)}
        </ol>
        <p>You change the script as often as you like. Then we draw.</p>
      </div>
      </div>
      <div className="sa-tickets" role="group" aria-label="Pick a film">
        {FILMS.map((x, i) => (
          <button key={x.src} type="button" aria-pressed={i === big} onClick={() => show(i)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/images/sprint-authority/${x.src}.jpg`} alt="" width={96} height={120} loading="lazy" />
            <span><b>{x.kind}</b><small>{x.about}</small></span>
          </button>
        ))}
      </div>
    </div>
  );
}
