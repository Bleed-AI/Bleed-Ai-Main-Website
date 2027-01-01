"use client";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import HeroLight from "@/components/home/HeroLight";
import ServiceTiles from "@/components/home/ServiceTiles";
import HowPrice from "@/components/home/HowPrice";
import TahaGift from "@/components/home/TahaGift";
import TahaNotes from "@/components/home/TahaNotes";
import TahaFounder from "@/components/home/TahaFounder";
import FaqLight from "@/components/home/FaqLight";
import FinalAsk from "@/components/home/FinalAsk";
import TrustStrip from "./original/TrustStrip";
import ProofBlock from "./original/ProofBlock";

export const MAP: Record<string, ComponentType> = {
  "hero/hers": () => <><HeroLight /><TrustStrip /></>,
  "ways/hers": () => <ServiceTiles />,
  "proof/hers": () => <ProofBlock part="video" />,
  "how/hers": () => <><HowPrice /><TahaGift /></>,
  "results/hers": () => <><ProofBlock part="results" /><TahaNotes /></>,
  "founder/hers": () => <TahaFounder />,
  "faq/hers": () => <FaqLight />,
  "ending/hers": () => <FinalAsk />,
  "ways/A": dynamic(() => import("./ways/A")),
  "ways/B": dynamic(() => import("./ways/B")),
  "ways/C": dynamic(() => import("./ways/C")),
  "ways/D": dynamic(() => import("./ways/D")),
  "proof/A": dynamic(() => import("./proof/A")),
  "proof/B": dynamic(() => import("./proof/B")),
  "proof/C": dynamic(() => import("./proof/C")),
  "penn/A": dynamic(() => import("./penn/A")),
  "penn/B": dynamic(() => import("./penn/B")),
  "penn/C": dynamic(() => import("./penn/C")),
  "penn/D": dynamic(() => import("./penn/D")),
  "team/A": dynamic(() => import("./team/A")),
  "team/B": dynamic(() => import("./team/B")),
  "team/C": dynamic(() => import("./team/C")),
  "part/A": dynamic(() => import("./part/A")),
  "part/B": dynamic(() => import("./part/B")),
  "part/C": dynamic(() => import("./part/C")),
  "films/A": dynamic(() => import("./films/A")),
  "films/B": dynamic(() => import("./films/B")),
  "films/C": dynamic(() => import("./films/C")),
  "films/D": dynamic(() => import("./films/D")),
  "results/A": dynamic(() => import("./results/A")),
  "results/B": dynamic(() => import("./results/B")),
  "results/C": dynamic(() => import("./results/C")),
  "results/D": dynamic(() => import("./results/D")),
  "why/A": dynamic(() => import("./why/A")),
  "why/B": dynamic(() => import("./why/B")),
  "why/C": dynamic(() => import("./why/C")),
  "why/D": dynamic(() => import("./why/D")),
  "how/A": dynamic(() => import("./how/A")),
  "how/B": dynamic(() => import("./how/B")),
  "how/C": dynamic(() => import("./how/C")),
  "how/D": dynamic(() => import("./how/D")),
  "ending/A": dynamic(() => import("./ending/A")),
  "ending/B": dynamic(() => import("./ending/B")),
  "ending/C": dynamic(() => import("./ending/C")),
  "ending/D": dynamic(() => import("./ending/D")),
  "hero/A": dynamic(() => import("./hero/A")),
  "hero/B": dynamic(() => import("./hero/B")),
  "hero/C": dynamic(() => import("./hero/C")),
  "hero/D": dynamic(() => import("./hero/D")),
  "hero/E": dynamic(() => import("./hero/E")),
  "founder/A": dynamic(() => import("./missing/C")),
  "hero/F": dynamic(() => import("./hero/F")),
  "logo/A": dynamic(() => import("./logo/A")),
  "logo/B": dynamic(() => import("./logo/B")),
  "logo/C": dynamic(() => import("./logo/C")),
  "faq/A": dynamic(() => import("./faq/A")),
  "hero/G": dynamic(() => import("./hero/G")),
  "hero/H": dynamic(() => import("./hero/H")),
  "hero/I": dynamic(() => import("./hero/I")),
  "hero/J": dynamic(() => import("./hero/J")),
  "hero/K": dynamic(() => import("./hero/K")),
  "hero/L": dynamic(() => import("./hero/L")),
  "hero/M": dynamic(() => import("./hero/M")),
  "hero/N": dynamic(() => import("./hero/N")),
};
