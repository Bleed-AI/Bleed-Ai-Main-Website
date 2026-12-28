import type { ReactNode } from "react";
import alphabet from "@/components/ink/alphabet.json";
import { layInk, type Alphabet } from "@/components/ink/ink";
import WrittenIn from "./WrittenIn";
import Ending from "./Ending";
import "./written.css";

/** Server part: writes the words "Your company" at build time, so the finished answer is in the page without any script. */
// Runs before the section is painted, so nothing jumps. The same test lives in WrittenIn.tsx (gate).
const SWITCH = "(function(w,h){var x=w.innerWidth,y=w.innerHeight;if(w.matchMedia('(prefers-reduced-motion: reduce)').matches||y<(x<1024?600:560))return;h.classList.add('wi-on');if(x<1024&&y<=860)h.classList.add('wi-short');w.__wi=setTimeout(function(){h.classList.remove('wi-on','wi-short')},9000)})(window,document.documentElement)";

export default function WrittenInSection({ foot }: { foot?: ReactNode }) {
  return (
    <>
      <script suppressHydrationWarning dangerouslySetInnerHTML={{ __html: SWITCH }} />
      <WrittenIn first={layInk("Your company", alphabet as unknown as Alphabet)} foot={foot} />
    </>
  );
}

export function HomeEnding() {
  return <Ending first={layInk("Your company", alphabet as unknown as Alphabet)} />;
}
