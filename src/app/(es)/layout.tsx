import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import SiteShell from "@/components/site-shell";
import { ViewportData, buildSiteMetadata } from "@/data/metadata.data";

export const metadata: Metadata = buildSiteMetadata("es");
export const viewport: Viewport = ViewportData;

export default function SpanishRootLayout({ children }: Readonly<{ children: ReactNode }>) {
   return <SiteShell locale="es">{children}</SiteShell>;
}
