"use client";

import { useEffect, useState } from "react";

/** False in the static HTML, true after hydration. Marquees add their looping clone only then, so the clone is not read twice in the page text. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
