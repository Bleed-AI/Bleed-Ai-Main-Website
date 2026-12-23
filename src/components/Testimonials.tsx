import VideoProof from "@/components/home/VideoProof";
import { ClientNotes } from "@/components/home/Results";
import "@/components/home/home.css";

/** Client videos and messages for any page: the same words as the homepage, so they are kept in one place. */
export default function Testimonials(_props: { compact?: boolean } = {}) {
  return (
    <>
      <section id="testimonials" className="pp-sec"><div className="pp-in"><h2 className="pp-h2 rv text-center">Clients, on camera.</h2><VideoProof /></div></section>
      <ClientNotes id="client-notes" />
    </>
  );
}
