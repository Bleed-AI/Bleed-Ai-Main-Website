import type { ComponentType } from "react";
import Articles from "./articles";
import Citations from "./citations";

/** One file per service, keyed by its id in lib/slots.ts. */
export const SERVICE_PAGES: Record<string, ComponentType> = {
  articles: Articles,
  citations: Citations,
};
