import { Metadata, Viewport } from "next";
import { LOCALES, Locale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export const SITE_URL = "https://kefer.dev";
const SITE_NAME = "kefer.dev";
const NAME = "Kevin Morales";

// Social preview: a 1200x630 screenshot of the hero (the standard large-card
// ratio), one per language; sizes are declared so crawlers don't have to
// download it to lay out the card.
function socialImage(locale: Locale) {
   const { url, alt } = getDictionary(locale).meta.socialImage;
   return { url, width: 1200, height: 630, alt };
}

// "es" -> /, "en" -> /en (and the same for any other path), plus x-default
// pointing at the Spanish version, so search engines serve each visitor the
// right language and treat the pair as translations, not duplicates.
export function languageAlternates(path: string): Record<string, string> {
   return {
      ...Object.fromEntries(LOCALES.map((locale) => [locale, localizedHref(locale, path)])),
      "x-default": localizedHref("es", path),
   };
}

// Site-wide defaults for one language, set on its root layout. Deliberately
// no canonical or og:url here: a child's `openGraph`/`alternates` replace
// the parent's wholesale rather than merging, and a canonical of "/"
// inherited by /playlist would tell search engines that page is a duplicate
// of the home. Each page sets its own through buildPageMetadata below.
export function buildSiteMetadata(locale: Locale): Metadata {
   const { meta, ogLocale } = getDictionary(locale);
   const image = socialImage(locale);
   return {
      metadataBase: new URL(SITE_URL),
      title: { default: meta.title, template: `%s | ${NAME}` },
      description: meta.description,
      applicationName: SITE_NAME,
      authors: [{ name: "Kevin Fernando Morales Figueroa", url: SITE_URL }],
      creator: "Kevin Fernando Morales Figueroa",
      robots: {
         index: true,
         follow: true,
         googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      },
      openGraph: { siteName: SITE_NAME, locale: ogLocale, type: "website", images: [image], title: meta.title, description: meta.description },
      twitter: { card: "summary_large_image", title: meta.title, description: meta.description, images: [image] },
   };
}

interface PageMetaOptions {
   locale: Locale;
   // The page's path without the language prefix: "/" or "/playlist".
   path: string;
   title?: string;
   description?: string;
}

// Per-page metadata with its own canonical + og:url + language alternates,
// reusing the language's social card. Without a `title` the page keeps the
// site default.
export function buildPageMetadata({ locale, path, title, description }: PageMetaOptions): Metadata {
   const { meta, ogLocale } = getDictionary(locale);
   const pageDescription = description ?? meta.description;
   const fullTitle = title ? `${title} | ${NAME}` : meta.title;
   const url = localizedHref(locale, path);
   const image = socialImage(locale);
   return {
      ...(title ? { title } : {}),
      description: pageDescription,
      alternates: { canonical: url, languages: languageAlternates(path) },
      openGraph: {
         siteName: SITE_NAME,
         locale: ogLocale,
         alternateLocale: LOCALES.filter((other) => other !== locale).map((other) => getDictionary(other).ogLocale),
         type: "website",
         images: [image],
         title: fullTitle,
         description: pageDescription,
         url,
      },
      twitter: { card: "summary_large_image", title: fullTitle, description: pageDescription, images: [image] },
   };
}

// Dark is the default mode, so the browser UI (mobile address bar) follows
// its background. color-scheme is left to next-themes, which sets it per mode.
export const ViewportData: Viewport = {
   themeColor: "#09090b",
};
