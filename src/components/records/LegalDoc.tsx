import { Children, isValidElement, type ReactElement, type ReactNode } from "react";
import { Prose } from "@/components/paper";
import Contents from "./Contents";
import c from "./LegalDoc.module.css";

type HeadProps = { id: string; children: string };

/** A numbered section heading. The number is part of the text, so it reads and copies as "6. Security". */
export function LegalH({ id, children }: HeadProps) {
  const [, n, rest] = /^(\d+\.)\s([\s\S]*)$/.exec(children) ?? [];
  return <h2 id={id} className={c.h}>{n ? <><span className={c.n}>{n}</span> <span className={c.t}>{rest}</span></> : children}</h2>;
}

/** A legal page: an open folder with the contents on the cover and the document on the right. The contents list is read from the headings. */
export default function LegalDoc({ label, title, updated, children }: { label: string; title: string; updated: string; children: ReactNode }) {
  const items = Children.toArray(children)
    .filter((x): x is ReactElement<HeadProps> => isValidElement(x) && x.type === LegalH)
    .map((x) => ({ id: x.props.id, text: x.props.children }));
  return (
    <div className={c.desk}>
      <div className={c.folder}>
        <div data-doc="head">
          <p className={c.tab}>{label}</p>
          <div className={c.top}>
            <h1 className="pp-h1">{title}</h1>
            <p className={c.stamp}>Last updated: {updated}</p>
          </div>
        </div>
        <Contents items={items} />
        <div className={c.sheet} data-doc="body">
          <Prose className={c.prose}>{children}</Prose>
        </div>
      </div>
    </div>
  );
}
