import { Stamp } from "@/components/paper";
import type { PermitText } from "./industry";
import c from "./PermitForm.module.css";

/** One permit, large, with what each box tells the seller written under it in red. */
export default function PermitForm({ p }: { p: PermitText }) {
  return (
    <div className={`${c.form} rv`}>
      <div className={c.head}><b>{p.form}</b><Stamp>{p.status}</Stamp></div>
      <dl className={c.boxes}>
        {p.boxes.map((b) => (
          <div key={b.label}>
            <dt>{b.label}</dt>
            <dd><b>{b.value}</b><span>{b.note}</span></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
