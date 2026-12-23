import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import RedPen from "../scenes/RedPen";
import TearLine from "../scenes/TearLine";

const ID = "page-revamp", PIC = "/images/services/page-revamp";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="visits into calls" stack sub="We did our own first. This is bleedai.com in September 2025 and bleedai.com today. Take hold of the tear and pull it across."
        art={<TearLine
          before={{ src: `${PIC}/before.webp`, name: "The old page", date: "6 September 2025, from the web archive", alt: "Our old homepage: dark blue, everything in the middle, the headline We Build Growth Systems for B2B Companies and a glowing blue button. Two lines are covered with paper strips." }}
          after={{ src: `${PIC}/after.webp`, name: "The new page", date: "December 2026", alt: "Our new homepage: white, black type, the headline The last marketing team you'll ever hire with marketing on a red paper strip, and one red button." }} />} />

      <Section id="marked">
        <SectionHead title="What we would have told ourselves." sub="Before we draw anything we go over your page like this. Here is the red pen on our own." />
        <RedPen src={`${PIC}/before-close.webp`} width={940} height={620} alt="The middle of the old homepage with four red loops on it: around the headline, the word system, a covered line and the button."
          notes={[
            { at: [182, 96], loops: ["M214 78C330 58 640 60 742 104 800 150 770 262 668 296 540 322 330 318 236 282 150 240 150 118 262 70"],
              was: "Any agency could put its logo above this headline. We know, because plenty do.", now: "\u201cThe last marketing team you'll ever hire.\u201d You can disagree with it, so at least it says something." },
            { at: [296, 384], loops: ["M330 330C350 318 392 320 402 336 404 352 372 360 346 356 326 352 324 338 344 326", "M218 232C300 226 400 230 492 224"],
              was: "It says \u201csystem\u201d twice and never says what you get.", now: "outbound, LinkedIn, content, AI search and video, named in the first sentence." },
            { at: [672, 372], loops: ["M650 392C664 420 668 452 666 478M654 466C658 472 662 477 666 481 670 476 675 471 681 467"],
              was: "Two promises nobody believes from a stranger. We stopped making them, so we taped over them here.", now: "one finished piece of work, free, before you pay anything." },
            { at: [308, 474], loops: ["M336 398C420 384 560 386 606 402 626 420 618 446 590 454 500 464 380 462 344 450 322 436 324 408 352 394"],
              was: "Dark blue, a glow, a glowing button. Swap the logo and it is any AI startup of that year.", now: "white paper, black type, one red button. You spot it as ours in an email, a post or a page." },
          ]} />
      </Section>

      <Months id={ID} title="One page a month, the one that matters first." seed={9} />

      <Straight title="What it takes, and what it can't do."
        need={["The words your customers use when they say why they picked you", "Your yes on the mock before we build it. Change anything you like", "Access to your site, or the person who has it"]}
        wont={["A conversion rate. Our own new page is too young to have a number, and we won't borrow someone else's", "That a new page fixes an empty one. If hardly anyone visits, we'll tell you to spend the month on getting visitors", "A redesign for its own sake. If your page is fine and only the headline is wrong, we change the headline"]}
      />
      <GoesWith id={ID} title="Then send people to it." line="Articles and LinkedIn posts bring your buyers to the page. A small tool on it gives the ones who aren't ready to talk a reason to leave their email." />
      <Questions items={[
        { q: "Will we lose our place in Google?", text: "That is the thing to be careful with. Addresses, titles and main headings that already bring people in stay as they are. If an address has to change, the old one forwards to the new one. We compare every page with a copy of the old site before anything goes live." },
        { q: "What does the technical SEO part cover?", text: "The things a search engine or an AI assistant needs to read you: the words are there without scripts, each page has one clear title, pictures are small enough to load fast, and the page says in its code what company it belongs to." },
        { q: "When do I see something?", text: "In month one. You agree which page, you get a mock of the new version, you change what you want, and then it goes live." },
        { q: "Can you prove the new one works better?", text: "In month two we can put a second version next to the first and compare them. That only tells you something if enough people visit, and we'll say so if they don't." },
      ]} />
    </ServiceShell>
  );
}
