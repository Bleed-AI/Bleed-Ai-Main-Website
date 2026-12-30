import type { Metadata } from "next";

// A short address for /book-call/. On bleedai.com vercel.json forwards it; this page does the same everywhere else.
export const metadata: Metadata = { title: "Book a call | BleedAI", robots: { index: false, follow: true }, alternates: { canonical: "https://bleedai.com/book-call/" } };

export default function BookRedirect() {
  return (
    <div className="bai bai-light" style={{ minHeight: "100vh", background: "#fff", padding: 32 }}>
      <meta httpEquiv="refresh" content="0; url=/book-call/" />
      <a href="/book-call/" data-direct="">Book a call</a>
    </div>
  );
}
