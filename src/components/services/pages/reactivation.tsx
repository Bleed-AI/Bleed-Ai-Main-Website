import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import Drawer from "../scenes/Drawer";
import FoldedLetter, { StruckList } from "../scenes/FoldedLetter";

const ID = "reactivation";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="old leads" art={<Drawer />}
        sub="Somewhere you have a list of people who asked for something, got it, and went quiet. We go through that list and write to them again. This is one of ours." />

      <Section id="letter">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <SectionHead title="What we wrote in October." sub="It is about a plan for their own product, and it ends on a question you can answer in one word. We don't write &ldquo;just checking in&rdquo;, because nobody knows what to say to that." />
          <FoldedLetter panels={[
            <p key="1">Last note from me on this, [first name].</p>,
            <p key="2">Quick reframe before I close this out. The 8 in the strategy for [product] are not a to-do list. Each one is a campaign we would run for you end to end, so you could test five or six different buyer angles at once and see which actually lands, without staffing any of it yourself.</p>,
            <p key="3" className="text-[21px] font-semibold tracking-[-.015em]">Can I share it?</p>,
          ]} />
        </div>
      </Section>

      <Section id="sort">
        <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="lg:order-2"><SectionHead title="First we take people out." sub="An old list is full of names that should not get an email. You see how many are left before we write a word." /></div>
          <StruckList label="Who comes off the list" out={["Asked you to stop writing", "The address is dead", "Left the company", "Already talking to you"]} keep="Everybody else gets one good reason to reply." />
        </div>
      </Section>

      <Months id={ID} title="Your list first, then a few emails." seed={10} />

      <Straight title="Simple to start, hard to predict."
        need={["The list, as messy as it is", "What you last sent or promised them, if you still know", "Your yes on every email before it goes out"]}
        wont={["A number of replies. The drawer above is one thread that went well", "That an answer is a sale. It opens the conversation again and you take it from there", "Much from a list you bought. If they never heard of you, that is cold email, and we would treat it that way"]}
      />
      <GoesWith id={ID} title="When the drawer is empty." line="A signal list finds new people who look like the good ones in the old list. And the few you want back most can get a card in the post." />
      <Questions items={[
        { q: "How old is too old?", text: "If they once knew you and the address still works, they are worth one email. The lead on this page had been quiet for five months." },
        { q: "Our list is a mess. Is that a problem?", text: "No. Send the CRM export, the spreadsheet or the pile of business cards. We put it in order, check the addresses and tell you how many are left." },
        { q: "Won't we annoy people?", text: "Some will ask you to stop, and then we stop. We keep it to a few emails, each with something in it, and then we leave people alone." },
        { q: "What do you write to them about?", text: "Something that is new since the last time, or a piece of work they can look at. \u201cAre you still interested?\u201d gives them nothing to say yes to." },
      ]} />
    </ServiceShell>
  );
}
