import { Metadata, Viewport } from "next";

export const SITE_URL = "https://kefer.dev";
const SITE_NAME = "kefer.dev";
const NAME = "Kevin Morales";
const TITLE = "Kevin Morales | Desarrollador de software";
const DESCRIPTION =
   "Desarrollador de software con más de dos años de experiencia en aplicaciones web y de escritorio. Proyectos y stack: React, TypeScript, Angular y NestJS.";

// Social preview: a 1200x630 screenshot of the hero (the standard large-card
// ratio); sizes are declared so crawlers don't have to download it to lay
// out the card.
const SOCIAL_IMAGE = {
   url: "/home.png",
   width: 1200,
   height: 630,
   alt: "Vista previa del portafolio de Kevin Morales",
};

const OPEN_GRAPH_BASE: NonNullable<Metadata["openGraph"]> = {
   siteName: SITE_NAME,
   locale: "es_PE",
   type: "website",
   images: [SOCIAL_IMAGE],
};

// Site-wide defaults, inherited by every page. Deliberately no canonical or
// og:url here: a child's `openGraph`/`alternates` replace the parent's
// wholesale rather than merging, and a canonical of "/" inherited by
// /playlist would tell search engines that page is a duplicate of the home.
// Each page sets its own through buildPageMetadata below.
export const MetaData: Metadata = {
   metadataBase: new URL(SITE_URL),
   title: { default: TITLE, template: `%s | ${NAME}` },
   description: DESCRIPTION,
   applicationName: SITE_NAME,
   authors: [{ name: "Kevin Fernando Morales Figueroa", url: SITE_URL }],
   creator: "Kevin Fernando Morales Figueroa",
   robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
   },
   openGraph: { ...OPEN_GRAPH_BASE, title: TITLE, description: DESCRIPTION },
   twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SOCIAL_IMAGE] },
};

interface PageMetaOptions {
   path: string;
   title?: string;
   description?: string;
}

// Per-page metadata with its own canonical + og:url, reusing the shared
// social card. Without a `title` the page keeps the site default.
export function buildPageMetadata({ path, title, description = DESCRIPTION }: PageMetaOptions): Metadata {
   const fullTitle = title ? `${title} | ${NAME}` : TITLE;
   return {
      ...(title ? { title } : {}),
      description,
      alternates: { canonical: path },
      openGraph: { ...OPEN_GRAPH_BASE, title: fullTitle, description, url: path },
      twitter: { card: "summary_large_image", title: fullTitle, description, images: [SOCIAL_IMAGE] },
   };
}

// Dark is the default mode, so the browser UI (mobile address bar) follows
// its background. color-scheme is left to next-themes, which sets it per mode.
export const ViewportData: Viewport = {
   themeColor: "#09090b",
};
