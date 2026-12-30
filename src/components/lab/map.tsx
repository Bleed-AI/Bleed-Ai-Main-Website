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

void dynamic; // versions are added as: "hero/A": dynamic(() => import("./hero/A"))
export const MAP: Record<string, ComponentType> = {
  "hero/hers": () => <><HeroLight /><TrustStrip /></>,
  "ways/hers": () => <ServiceTiles />,
  "proof/hers": () => <ProofBlock part="video" />,
  "how/hers": () => <><HowPrice /><TahaGift /></>,
  "results/hers": () => <><ProofBlock part="results" /><TahaNotes /></>,
  "founder/hers": () => <TahaFounder />,
  "faq/hers": () => <FaqLight />,
  "ending/hers": () => <FinalAsk />,
};
