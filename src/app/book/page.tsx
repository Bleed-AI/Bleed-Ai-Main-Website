import { PaperShell } from "@/components/paper";
import BookForward from "@/components/doors/BookForward";
import { MonthPad } from "@/components/doors/MonthPad";

/** A short address for the booking page. It forwards at once; the month pad is what people see in between. */
export default function BookRedirect() {
  return (
    <PaperShell>
      <BookForward />
      <div className="pp-in is-mid" style={{ paddingTop: "clamp(48px, 7vw, 96px)", paddingBottom: "clamp(72px, 9vw, 120px)" }}>
        <MonthPad>
          <h1 className="pp-h2">Opening Taha&apos;s calendar.</h1>
          <p className="pp-sub mt-3">Pick 15 minutes that suit you.</p>
          <p className="mt-7 text-[17px]"><a href="/book-call/" className="pp-link">Go to the calendar</a></p>
        </MonthPad>
      </div>
    </PaperShell>
  );
}
