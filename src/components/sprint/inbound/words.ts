// The ask of this page, in one place. The free build form does not read `build` yet: see "For the merge" in
// campaign-master clients/bleedai/strategy/sprint-2027-01/pages/inbound.md. Without it the form opens as usual.
export type Build = "inbound" | "landing-page" | "calculator" | "article";
export const ASK = {
  label: "Build one for my site first",
  href: (b: Build = "inbound") => `/free-build/?build=${b}&from=inbound`,
};
