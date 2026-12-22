import CrawlerChecker from './CrawlerChecker';
import StudyTable from './StudyTable';

const WIDGETS: Record<string, React.ComponentType> = { 'crawler-checker': CrawlerChecker, 'study-table': StudyTable };

/** A chunk of rendered markdown, with <div data-widget="name"></div> swapped for the React piece of that name. */
export default function PostBody({ html, className }: { html: string; className: string }) {
  const parts = html.split(/<div data-widget="([a-z-]+)"><\/div>/);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2) {
          const Widget = WIDGETS[part];
          return Widget ? <Widget key={i} /> : null;
        }
        return part.trim() ? <div key={i} className={className} dangerouslySetInnerHTML={{ __html: part }} /> : null;
      })}
    </>
  );
}
