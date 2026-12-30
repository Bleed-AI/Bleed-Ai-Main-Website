"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import "./watch.css";

/** The three client videos (our own YouTube channel, unlisted). `at` = where a sentence starts: Martijn's "but I've quite some experience working with remote partners" runs into the quote we print (captions read 30 Dec 2026). */
export type Clip = { id: string; name: string; co: string; at?: number; tall?: boolean };
export const CLIPS = {
  martijn: { id: "ze3G9OwQcUg", name: "Martijn Versteeg", co: "Group Effort", at: 131 },
  alberto: { id: "8sIZ_i7SsRk", name: "Alberto Castiel", co: "Minute Call" },
  ahmad: { id: "zYmFS6kOFsY", name: "Ahmad Jabbir", co: "TEDx speaker and coach" },
} satisfies Record<string, Clip>;

/** Opens a client video over the page. Nothing loads from YouTube before a visitor presses. */
export function useWatch() {
  const ref = useRef<HTMLDialogElement | null>(null), [clip, setClip] = useState<Clip | null>(null);
  const watch = useCallback((c: Clip) => setClip(c), []);
  useEffect(() => { const d = ref.current; if (clip && d && !d.open) d.showModal(); }, [clip]);
  const close = () => ref.current?.close();
  const dialog = (
    <dialog ref={ref} className="wt" aria-label={clip ? `${clip.name}, video` : "Video"} onClose={() => setClip(null)} onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
      {clip && <div className="wt-in">
        <div className="wt-top"><p><b>{clip.name}</b> {clip.co}</p><button type="button" onClick={close}>Close</button></div>
        <iframe src={`https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0${clip.at ? `&start=${clip.at}` : ""}`} title={`${clip.name} on working with us`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      </div>}
    </dialog>
  );
  return { watch, dialog };
}
export const Play = () => <svg className="wt-play" width="20" height="22" viewBox="0 0 20 22" aria-hidden="true"><path d="M1.5 2.2v17.6a1 1 0 0 0 1.5.86l15-8.8a1 1 0 0 0 0-1.72L3 1.34a1 1 0 0 0-1.5.86z" fill="currentColor" /></svg>;
