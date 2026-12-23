import { Section, SectionHead } from "@/components/paper";
import { GoesWith, Months, Questions, ServiceHero, ServiceShell, Straight } from "../parts";
import { CardStack, MailBag } from "../scenes/CardStack";
import Postcard from "../scenes/Postcard";

const ID = "direct-mail";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <ServiceHero id={ID} on="their desk" stack art={<Postcard />}
        sub="A card with their own homepage on the front and a note written to them on the back. This one went to somebody who had said yes to us and then gone quiet." />

      <Section id="first-line">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <SectionHead title="The first line is about them." sub="Same offer, same machine, another first line on every card. We took it from the last thing each person had asked us for. If we can't write that line for someone, they don't get a card." />
          <CardStack />
        </div>
      </Section>

      <Section id="when">
        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div className="lg:order-2">
            <SectionHead title="Mail goes last, and to very few." />
            <div className="mt-5 grid gap-4 text-[17px] leading-[1.6]">
              <p>We would never open with it. Email and LinkedIn find out who cares. A card is for the ones who cared once and went quiet, and for the handful of companies you would get on a plane for.</p>
              <p>For our own cards we went through <b className="font-semibold">653</b> people who had gone quiet. <b className="font-semibold">34</b> were still worth writing to after our checks, and <b className="font-semibold">22</b> got one.</p>
            </div>
          </div>
          <MailBag groups={[{ n: 12, where: "went to people in the US" }, { n: 10, where: "went to people in Western Europe" }]} />
        </div>
      </Section>

      <Months id={ID} title="First your list, then the printer." seed={7} />

      <Straight title="Before anything gets printed."
        need={["The names of the accounts you want most, and what happened with each one so far", "Your yes on the card and on the words", "A booking page, or a person who picks up when the code gets scanned"]}
        wont={["A reply rate. 22 cards are too few to make a number from, so we don't give you one", "The day it arrives. The post decides that", "That it wakes up someone who never heard of you. Start those with an email"]}
      />
      <GoesWith id={ID} title="By then they should know your name." line="The buyer list says who is worth a card. Email and LinkedIn do the first weeks, and what people answer there gives us the first line." />
      <Questions items={[
        { q: "Is it really handwritten?", text: "A machine that holds a pen writes it, with different words on every card. Nobody sits at a desk writing them, and we won't tell your buyers that somebody did." },
        { q: "What does the code do?", text: "It opens your booking page, and it tells us who scanned. Each card has its own." },
        { q: "How many cards make sense?", text: "As many as you have accounts that deserve one. If you can't say what you want from a company, it is too early for mail." },
        { q: "Can it be a letter?", text: "Yes. A letter works better when there is something to read, a card when there is something to show. You see the design and the words before the first one is printed." },
      ]} />
    </ServiceShell>
  );
}
