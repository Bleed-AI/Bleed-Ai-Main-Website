import type { CSSProperties, ReactNode } from "react";

/**
 * "Ink and red pen" (Sophiya, 22 Dec 2026): every visual on the homepage looks drawn with a fine black pen and a red
 * marker on white paper. These are the only drawing parts: custom single-stroke paths (about 1.5px, slightly uneven),
 * black ink (var --p-ink), red (var --p-red) only as the marker. No icon set, no emoji, no coloured logos.
 * Draw-in uses a long dash (stroke-dasharray 600) so the same trick reveals any path once when seen (.pen-draw in home-light.css).
 * Static by default; the hidden-until-seen state only exists when scripting is on and motion is allowed.
 */
const BOX = [
  "M6 3.2 C 30 1.6, 70 2.6, 94 2.8 C 98.4 3.4, 98.9 7, 98.2 20 C 98.6 32, 98 36, 93 37.2 C 68 38.6, 30 38, 7 37.6 C 2.4 37, 1.5 33, 1.8 20 C 1.4 8, 2 4.4, 6 3.2 Z",
  "M5 2.4 C 28 3.4, 66 1.8, 95 3.4 C 99 4.6, 98.4 9, 98.8 21 C 98 31, 98.6 35.4, 94 36.8 C 66 37.8, 32 39, 6 37.2 C 1.8 36.2, 2.2 31, 1.4 19 C 2 9, 1.2 3.8, 5 2.4 Z",
  "M7 2.8 C 34 2, 62 3.4, 93 2.2 C 97.6 2.6, 98.6 6, 98.4 19 C 98.9 30, 97.8 35.6, 92.6 37.6 C 64 38.2, 36 37.4, 8 38.4 C 3 37.4, 1.8 34, 2 21 C 1.6 10, 2.6 4.6, 7 2.8 Z",
];

/** A paper-and-ink outlined box. The outline is drawn by an SVG that stretches with the box; the stroke stays 1.5px. */
export function Sketch({
  v = 0,
  as: Tag = "div",
  className = "",
  style,
  children,
  tail,
}: {
  v?: number;
  as?: "div" | "span" | "a" | "li";
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  /** speech-bubble tail, drawn as a small separate stroke */
  tail?: "bl" | "br";
}) {
  const Comp = Tag as "div";
  return (
    <Comp className={`sk ${/\babsolute\b/.test(className) ? "" : "relative"} ${className}`} style={style}>
      <svg className="sk-line" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={BOX[v % BOX.length]} />
      </svg>
      {tail && (
        <svg className={`sk-tail sk-tail-${tail}`} viewBox="0 0 20 16" aria-hidden="true" focusable="false">
          <path d="M3 1 C 5 6, 4 11, 1 15 C 7 13, 12 10, 17 1" />
        </svg>
      )}
      {children}
    </Comp>
  );
}

/** Red marker ring around something. Place inside a position:relative box. */
export function PenCircle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg className={`pen red ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" style={{ "--d": `${delay}ms` } as CSSProperties}>
      <path className="pen-draw" d="M52 6 C 78 4, 96 24, 94 50 C 92 78, 70 95, 44 93 C 18 91, 4 70, 7 44 C 10 20, 30 8, 56 8 C 62 8, 66 10, 70 13" />
    </svg>
  );
}

/** Red marker underline. */
export function PenUnderline({ className = "", delay = 0, ink = false }: { className?: string; delay?: number; ink?: boolean }) {
  return (
    <svg className={`pen ${ink ? "" : "red"} ${className}`} viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false" style={{ "--d": `${delay}ms` } as CSSProperties}>
      <path className="pen-draw" d="M2 6 C 22 2, 44 8, 68 4 C 82 2, 92 5.4, 98 3" />
    </svg>
  );
}

/** Hand-drawn arrow pointing right. */
export function PenArrow({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg className={`pen ${className}`} viewBox="0 0 100 60" aria-hidden="true" focusable="false" style={{ "--d": `${delay}ms` } as CSSProperties}>
      <path className="pen-draw" d="M3 32 C 28 27, 58 35, 94 29 M78 12 C 84 20, 90 26, 95 29 C 89 35, 82 42, 77 50" />
    </svg>
  );
}

/** A loose ink rule between sections. */
export function PenRule({ className = "" }: { className?: string }) {
  return (
    <svg className={`pen-rule ${className}`} viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M2 5 C 120 2, 260 8, 400 4 S 700 7.4, 820 3 S 960 6, 998 4" />
    </svg>
  );
}

/** Five red pen stars, drawn once when seen. */
export function PenStars({ delay = 0 }: { delay?: number }) {
  return (
    <svg className="pen-stars" viewBox="0 0 110 20" role="img" aria-label="5 stars" style={{ "--d": `${delay}ms` } as CSSProperties}>
      {[0, 1, 2, 3, 4].map((k) => (
        <path
          key={k}
          className="pen-draw"
         
          style={{ "--k": k } as CSSProperties}
          transform={`translate(${k * 22} 0)`}
          d="M10 1.6 C 11 4.4, 12.2 6.6, 12.8 7.5 C 15 7.8, 17.6 7.8, 19.2 8.2 C 17.6 9.6, 15.4 11, 14.2 12.4 C 14.6 14.4, 15.4 16.4, 15.8 18.4 C 13.8 17.4, 11.8 16, 10 15.2 C 8 16.2, 6.4 17.6, 4.2 18.6 C 4.6 16.4, 5.6 14.4, 5.8 12.4 C 4.4 11, 2.6 9.8, 0.8 8.2 C 3 7.8, 5.4 7.8, 7.2 7.4 C 8.2 5.6, 9.2 3.6, 10 1.6 Z"
        />
      ))}
    </svg>
  );
}

/** An ink tick for a list. */
export function PenTick() {
  return (
    <svg className="pen-tick" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M2.6 10.6 C 4.4 12, 6.2 14.2, 7.6 16.4 C 10.4 10.8, 14 6.2, 18 2.8" />
    </svg>
  );
}
