import type { Metadata } from "next";
import HomePage from "@/components/pages/home-page";
import { buildPageMetadata } from "@/data/metadata.data";

export const metadata: Metadata = buildPageMetadata({ locale: "es", path: "/" });

export default function Home() {
   return <HomePage locale="es" />;
}
