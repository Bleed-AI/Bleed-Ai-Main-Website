import type { ReactNode } from "react";
import { Btn, Example, FinalCta, PageHero, PaperShell, Section, SectionHead, Strip, TextLink } from "@/components/paper";
import { FREE_BUILD } from "@/lib/offer";
import AppointmentBook from "./AppointmentBook";
import DeadlinePad from "./DeadlinePad";
import DispatchBoard from "./DispatchBoard";
import FullEmail from "./FullEmail";
import IndexCards from "./IndexCards";
import PermitBoard from "./PermitBoard";
import PermitForm from "./PermitForm";
import Register from "./Register";
import ReleaseNote from "./ReleaseNote";
import ReturnTrip from "./ReturnTrip";
import TeamSizes from "./TeamSizes";
import WallPlanner from "./WallPlanner";
import Words from "./Words";
import type { Industry, Part } from "./industry";
import c from "./IndustryPage.module.css";

function Facts({ items }: { items: Part[][] }) {
  return <Section id="facts" width="text"><div className={`${c.facts} rv`}>{items.map((parts, i) => <p key={i}><Words parts={parts} /></p>)}</div></Section>;
}

/** Every industry has its own opening object and its own order under it. `wide` puts the object below the words instead of beside them. */
function pageOf(d: Industry): { wide: boolean; scene: ReactNode; rest: ReactNode } {
  switch (d.scene) {
    case "book":
      return {
        wide: true,
        scene: <AppointmentBook items={d.moments} />,
        rest: (
          <>
            <Section id="who"><SectionHead title={d.second} /><IndexCards items={d.folders} /></Section>
            <Section id="count"><Register r={d.count} /></Section>
            <FullEmail e={d.email} tone="paper" at="right" />
          </>
        ),
      };
    case "permits":
      return {
        wide: false,
        scene: <PermitBoard items={d.moments} />,
        rest: (
          <>
            <Section id="count" tone="paper" seed={14}><Register r={d.count} /></Section>
            <Section id="permit"><SectionHead title={d.second} /><PermitForm p={d.permit} /></Section>
            <FullEmail e={d.email} at="left" />
          </>
        ),
      };
    case "pad":
      return {
        wide: false,
        scene: <DeadlinePad items={d.moments} />,
        rest: (
          <>
            <Section id="planner" tone="paper" seed={8}><SectionHead title={d.second} /><WallPlanner items={d.planner} /></Section>
            <FullEmail e={d.email} at="center" />
            <Facts items={d.facts} />
          </>
        ),
      };
    case "board":
      return {
        wide: true,
        scene: <DispatchBoard items={d.moments} />,
        rest: (
          <>
            <Section id="trip"><SectionHead title={d.second} /><ReturnTrip route={d.route} stops={d.stops} /></Section>
            <FullEmail e={d.email} tone="ink" at="right" />
            <Section id="count"><Register r={d.count} /></Section>
          </>
        ),
      };
    case "release":
      return {
        wide: true,
        scene: <ReleaseNote log={d.log} items={d.moments} />,
        rest: (
          <>
            <FullEmail e={d.email} tone="paper" at="left" />
            <Section id="who"><SectionHead title={d.second} /><TeamSizes items={d.sizes} /></Section>
            <Facts items={d.facts} />
          </>
        ),
      };
  }
}

export default function IndustryPage({ data }: { data: Industry }) {
  const { wide, scene, rest } = pageOf(data);
  const [before, after] = data.title.split(data.on);
  return (
    <PaperShell>
      <PageHero
        stack={wide}
        title={<>{before}<Strip>{data.on}</Strip>{after}</>}
        sub={<>{data.sub}<span className="mt-3 block"><Words parts={data.inTrade} /></span></>}
        actions={<><Btn href={`${FREE_BUILD.href}?outcome=outbound`}>Join the outbound list</Btn><TextLink href="/book-call/">or book a call</TextLink></>}
        art={
          <div>
            <div className={`${c.say} ${wide ? c.mid : ""}`}>
              <p><b>{data.seller.say}</b> {data.seller.from}</p>
              <Example>Example, all names made up</Example>
            </div>
            {scene}
          </div>
        }
      />
      {rest}
      <FinalCta />
    </PaperShell>
  );
}
