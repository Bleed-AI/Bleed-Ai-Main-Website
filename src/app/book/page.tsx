import { PaperShell, Sheet } from "@/components/paper";
import BookForward from "@/components/doors/BookForward";

/** A short address for the booking page. It forwards at once; the sheet is what people see in between. */
export default function BookRedirect() {
  return (
    <PaperShell>
      <BookForward />
      <div className="pp-in is-text" style={{ paddingTop: "clamp(72px, 12vw, 150px)", paddingBottom: "clamp(72px, 12vw, 150px)" }}>
        <Sheet tape tilt={-0.8} className="!p-8 sm:!p-12">
          <h1 className="pp-h2">Opening Taha&apos;s calendar.</h1>
          <p className="pp-sub mt-3">Pick 15 minutes that suit you.</p>
          <p className="mt-7 text-[17px]"><a href="/book-call/" className="pp-link">Go to the calendar</a></p>
        </Sheet>
      </div>
    </PaperShell>
  );
}
