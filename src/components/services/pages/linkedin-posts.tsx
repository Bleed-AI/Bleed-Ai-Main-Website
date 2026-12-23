import { Mark, Section, SectionHead, Sheet, TextLink } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import CardHand from "../scenes/CardHand";
import Clippings from "../scenes/Clippings";

const ID = "linkedin-posts";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="every week" art={<CardHand />}
        sub="Eight posts a month in your own voice, each with something in it people didn't know. This one is ours. Flick through it." />

      <Section id="words">
        <div className="grid items-start gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-20">
          <Sheet tape="left" tilt={-0.6} className="rv !p-7 sm:!p-10">
            <p className="text-[14.5px] text-[#6A6558]">From the words above the cards, Taha Anwar, 2 November 2026</p>
            <div className="mt-6 grid gap-4 text-[17px] leading-[1.62]">
              <p>[...] And it wasn&apos;t the salesy words either, which is what we suspected first. We stripped every one of them and kept the email at 153 words: 3%. Kept all of them in at 54 words: 85%.</p>
              <p>What we changed after this:</p>
              <ul className="grid gap-2">
                {["check how many of your leads are on Outlook before you write anything", "if it's more than about a third, every email stays under 77 words", "count the signature, it sits inside the body", "count every follow-up, not just email 1 (one of ours was 97 words and nobody had counted it)"].map((t) => <li key={t} className="flex gap-3"><span aria-hidden="true">→</span><span>{t}</span></li>)}
              </ul>
              <p>If your reply rate dropped over the last few months and nobody on your team can explain why, honestly I&apos;d look here before you touch the offer or the list.</p>
            </div>
          </Sheet>
          <div>
            <SectionHead title="We ran the test first. The post came out of it." sub="On 1 September we sent our own emails, short and long, to a panel of 84 test inboxes. Most of what we post starts like that: we try something, then write down what happened." />
            <div className="rv mt-10">
              <p className="text-[clamp(84px,10.5vw,136px)] font-bold leading-[.9] tracking-[-.055em]">85.2%</p>
              <p className="mt-5 max-w-[400px] text-[18px] leading-[1.5]">of Microsoft inboxes got our own pitch once we cut it to 54 words. At the 173 words we had been sending, none did.</p>
            </div>
            <p className="sv-src">The 58 word email on card 2 was a short test message, so it is a different text. <TextLink href="/blog/cold-email-length-microsoft-spam/">Every length, with the counts</TextLink></p>
          </div>
        </div>
      </Section>

      <Section id="wall">
        <SectionHead title="Eleven of the 25 pieces we've published since November." sub="Tests, a how-to, a few opinions, and video next to plain text. All on our founder's profile. Yours would come from your market and your numbers." />
        <Clippings />
      </Section>

      <Section id="voice">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <div>
            <SectionHead title="How it ends up sounding like you." sub="We learn your voice from your past posts, from recordings of your calls, and from a short kickoff. Then your best lines go in close to how you said them." />
          </div>
          <div className="rv">
            <p className="text-[19px] leading-[1.6] text-[#55555F]">&ldquo;Yeah so, honestly, most food brands <Mark>book every lane the same way</Mark>, like the frozen stuff and the stuff that&apos;s just chilled. And then they come to us and go, <Mark>why is this so expensive?</Mark>&rdquo;</p>
            <p className="mt-2 text-[14.5px] text-[#6A6558]">Dana, talking to a customer</p>
            <p className="mt-9 text-[clamp(25px,3vw,35px)] font-bold leading-[1.18] tracking-[-.028em]">Most food brands <Mark>book every lane the same way</Mark>. Then they ask us <Mark>why it&apos;s so expensive.</Mark></p>
            <p className="mt-3 text-[14.5px] text-[#6A6558]">How her post opens. An example: Dana and her freight company are made up.</p>
          </div>
        </div>
      </Section>

      <Months id={ID} title="Eight posts in month one, too." seed={9} />

      <Straight title="Your part, and what is out of our hands."
        need={["A short kickoff call, and any old posts or call recordings that sound like you", "A yes or a change on each post before it goes out", "Your profile connected, or you press post yourself. We agree on that in month one"]}
        wont={["A number of likes or followers. Good posts go quiet sometimes", "That one post brings a customer. We look at what the whole month did", "That what worked in March works in June. We change the mix when the numbers do"]}
      />
      <GoesWith id={ID} title="Somebody has to see them." line="Buyer network growth puts the people you sell to in front of your posts. Lead magnet posts and engager follow-up turn a reader into a conversation." />
      <Questions items={[
        { q: "Do you write them with AI?", text: "Mostly, yes. AI agents do most of the production. The topics, the numbers and the opinions come from you and your market, and you approve every post before it goes live." },
        { q: "What if I have nothing to say?", text: "Then we ask. What do customers get wrong before they come to you? What did you stop doing, and why? If you have no numbers yet, we look for a small test you can run. That is how the carousel on this page started." },
        { q: "Whose profile do they go on?", text: "The person your buyers would want to talk to, usually the founder. Ours go out on our founder's own profile." },
        { q: "What if I don't like a post?", text: "Change it or say no, and it doesn't go out. What you change goes into your rules, so we don't make the same mistake next month." },
      ]} />
    </ServiceShell>
  );
}
