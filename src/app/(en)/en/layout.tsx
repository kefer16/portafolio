import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";
import SiteShell from "@/components/site-shell";
import { ViewportData, buildSiteMetadata } from "@/data/metadata.data";

export const metadata: Metadata = buildSiteMetadata("en");
export const viewport: Viewport = ViewportData;

export default function EnglishRootLayout({ children }: Readonly<{ children: ReactNode }>) {
   return <SiteShell locale="en">{children}</SiteShell>;
}
