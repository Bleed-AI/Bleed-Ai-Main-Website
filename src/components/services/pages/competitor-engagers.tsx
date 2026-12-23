import { slotById } from "@/lib/slots";
import { Months, ServiceShell } from "../parts";

const ID = "competitor-engagers";
export default function Page() {
  return (
    <ServiceShell id={ID}>
      <header className="pp-in pt-20"><h1 className="pp-h1">{slotById(ID).title}</h1></header>
      <Months id={ID} title="What arrives." />
    </ServiceShell>
  );
}
