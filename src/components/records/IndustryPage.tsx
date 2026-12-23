import { Btn, FinalCta, PageHero, PaperShell, Section, SectionHead, Steps, Strip, TextLink } from "@/components/paper";
import { FREE_BUILD } from "@/lib/offer";
import AppointmentBook from "./AppointmentBook";
import DeadlinePad from "./DeadlinePad";
import DispatchBoard from "./DispatchBoard";
import IndexCards from "./IndexCards";
import PermitBoard from "./PermitBoard";
import ReleaseNote from "./ReleaseNote";
import Register from "./Register";
import type { Industry } from "./industry";

/** Each industry opens with its own object. Two sit next to the words, three take the full width under them. */
const SCENES = {
  book: { Scene: AppointmentBook, wide: true },
  permits: { Scene: PermitBoard, wide: false },
  board: { Scene: DispatchBoard, wide: true },
  pad: { Scene: DeadlinePad, wide: false },
  release: { Scene: ReleaseNote, wide: true },
} as const;

export default function IndustryPage({ data }: { data: Industry }) {
  const { Scene, wide } = SCENES[data.scene];
  const [before, after] = data.title.split(data.on);
  return (
    <PaperShell>
      <PageHero stack={wide} title={<>{before}<Strip>{data.on}</Strip>{after}</>} sub={data.sub} art={<Scene items={data.moments} />}
        actions={<><Btn href={`${FREE_BUILD.href}?outcome=outbound`}>Join the outbound list</Btn><TextLink href="/book-call/">or book a call</TextLink></>} />

      <Section id="buyers">
        <SectionHead title={data.cards} />
        <IndexCards items={data.segments} />
      </Section>

      <Section id="register">
        <SectionHead title="This kind of news is public." />
        <Register r={data.register} />
      </Section>

      <Section id="how" tone="paper" seed={data.title.length}>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead title="Who does what." sub="Outbound opens in small groups, because every inbox has to be warmed up first. Join the list and you hear from us when yours can start." />
            <p className="mt-7 grid justify-items-start gap-4 text-[16.5px]">
              <TextLink href="/outbound/">How outbound works today</TextLink>
              <TextLink href="/pass-system/">The Pass System, how we used to run it</TextLink>
            </p>
          </div>
          <Steps items={[
            { title: "We watch", body: "For the weeks when a company on your list opens something, hires someone or files something." },
            { title: "We find the person who signs", body: "And we check that the address works before anything is sent to it." },
            { title: "We write, you say yes", body: "You see the letters before the first one goes out." },
            { title: "We answer the replies", body: "And follow up with the quiet ones. You get the meetings." },
          ]} />
        </div>
      </Section>
      <FinalCta />
    </PaperShell>
  );
}
