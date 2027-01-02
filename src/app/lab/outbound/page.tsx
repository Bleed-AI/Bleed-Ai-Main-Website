import type { Metadata } from "next";
import Outbound2 from "@/components/sprint/outbound2/Outbound2";
export const metadata: Metadata = { title: "Outbound, version 2 (preview)", robots: { index: false, follow: false } };
export default function Page() { return <Outbound2 />; }
