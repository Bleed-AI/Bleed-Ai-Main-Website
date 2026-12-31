import { PaperShell } from "@/components/paper";
import Showcase from "./Showcase";

/** /free-build/ since the night of 31 December 2026: the showcase in place of the form (components/free-build/FreeBuildPage.tsx is kept, one import brings it back). */
export default function ShowcasePage({ path }: { path: string }) {
  return <PaperShell className="sc-main"><Showcase page={path} /></PaperShell>;
}
