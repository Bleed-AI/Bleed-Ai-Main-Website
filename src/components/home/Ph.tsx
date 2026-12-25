/** Phone-only short text (Sophiya 2026-12-25). Both versions are in the HTML; CSS (app/phone-global.css) shows the
 *  full text above 640px and the short one at phone width. Desktop is unchanged. */
export default function Ph({ full, short }: { full: React.ReactNode; short: React.ReactNode }) {
  return (
    <>
      <span className="ph-full">{full}</span>
      <span className="ph-short">{short}</span>
    </>
  );
}
