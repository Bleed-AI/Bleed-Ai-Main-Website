import type { ReactNode } from "react";

/**
 * A real screenshot of the client app (app.bleedai.com) in a plain browser frame. The screenshots come from the
 * "Shiftlark" example space (a fake trial used for testing, invented company and person), with the Stripe test-mode
 * banner cropped off. Labelled "Example" so nobody reads it as a client.
 * Corners are concentric: frame 18, padding 10, image 8.
 */
export default function AppFrame({
  src,
  phoneSrc,
  alt,
  path = "app.bleedai.com",
  className = "",
  children,
  maxH,
}: {
  src: string;
  phoneSrc?: string;
  alt: string;
  path?: string;
  className?: string;
  children?: ReactNode;
  /** Cut the picture at this height on wide screens (px); the frame fades out at the cut. */
  maxH?: number;
}) {
  return (
    <figure data-example="" className={`relative ${className}`}>
      <div className="rounded-[18px] border border-white/[0.09] bg-[#15151f] p-[10px] shadow-[0_40px_80px_-36px_rgb(0_0_0_/_0.75)]">
        <div className="flex items-center gap-3 px-1.5 pb-2.5 pt-0.5">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.14]" />
          </span>
          <span className="min-w-0 flex-1 truncate rounded-md bg-white/[0.06] px-3 py-1 text-[12px] text-[#a3a6b8]">{path}</span>
          <span className="shrink-0 rounded-full bg-white/[0.08] px-2.5 py-[3px] text-[11px] font-semibold text-[#c9cbd8]">Example</span>
        </div>
        <div className="relative overflow-hidden rounded-[8px] bg-[#15151f]" style={maxH ? { maxHeight: maxH } : undefined}>
          <picture>
            {phoneSrc ? <source media="(max-width: 640px)" srcSet={phoneSrc} /> : null}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} className="block h-auto w-full" loading="eager" decoding="async" />
          </picture>
        </div>
      </div>
      {children}
    </figure>
  );
}
