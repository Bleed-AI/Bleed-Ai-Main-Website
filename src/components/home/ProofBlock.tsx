import VideoProof from "./VideoProof";
import Results from "./Results";

/** The proof. "video": three clients on camera and one line in their words. "results": real campaigns, then what clients write to us. */
export default function ProofBlock({ part = "video" }: { part?: "video" | "results" }) {
  if (part === "results") return <Results />;
  return (
    <section id="testimonials" className="pp-sec" data-penn="testimonials">
      <div className="pp-in">
        <h2 className="pp-h2 rv text-center" style={{ fontSize: "clamp(32px, 4.2vw, 50px)" }}>What happens when we run it.</h2>
        <VideoProof />
        <figure className="hm-pull rv">
          <blockquote>&ldquo;I <span>don&apos;t need to worry</span> about anything, and you actually challenge me.&rdquo;</blockquote>
          <figcaption>Martijn Versteeg, Group Effort, in the first video</figcaption>
        </figure>
      </div>
    </section>
  );
}
