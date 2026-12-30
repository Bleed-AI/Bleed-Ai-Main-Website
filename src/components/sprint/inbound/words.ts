// The ask of this page, in one place. The free build form reads `build` (src/lib/free-build.ts) and opens on that choice.
export type Build = "inbound" | "landing-page" | "calculator" | "article";
export const ASK = {
  label: "Build one for my site first",
  href: (b: Build = "inbound") => `/free-build/?build=${b}`,
};
