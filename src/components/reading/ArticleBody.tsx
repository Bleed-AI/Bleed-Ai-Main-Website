import { Fragment } from 'react';
import { WIDGETS } from './widgets';
import Door from './Door';
import c from './reading.module.css';

const DOOR_EVERY = 3;

function Piece({ html }: { html: string }) {
  const parts = html.split(/<div data-widget="([a-z0-9-]+)"><\/div>/);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2) {
          const Widget = WIDGETS[part];
          return Widget ? <div key={i} className={c.widget}><Widget /></div> : <div key={i} data-widget={part} />;
        }
        return part.trim() ? <div key={i} className={c.body} dangerouslySetInnerHTML={{ __html: part }} /> : null;
      })}
    </>
  );
}

/** The article, cut at its headings, with a door after every third part and never after the last. */
export default function ArticleBody({ sections, doors }: { sections: string[]; doors: string[] }) {
  let door = 0;
  return (
    <>
      {sections.map((html, i) => {
        const open = (i + 1) % DOOR_EVERY === 0 && i < sections.length - 1;
        const n = open ? door++ : 0;
        return (
          <Fragment key={i}>
            <Piece html={html} />
            {open && <Door text={doors[n % doors.length]} first={n === 0} />}
          </Fragment>
        );
      })}
    </>
  );
}
