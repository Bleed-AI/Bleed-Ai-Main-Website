import { Arrow } from '@/components/paper';
import { FREE_BUILD } from '@/lib/offer';
import c from './reading.module.css';

/** The way out in the middle of an article. The first is a slip of paper, the later ones a single line. */
export default function Door({ text, first }: { text: string; first: boolean }) {
  return (
    <aside aria-label="Free first build" className={first ? c.slip : c.doorLine}>
      <p>{text}</p>
      <a href={FREE_BUILD.href} className={c.doorLink}>{FREE_BUILD.label}<Arrow /></a>
    </aside>
  );
}
