import type { MetadataRoute } from "next";
import { SITE_URL, languageAlternates } from "@/data/metadata.data";
import { LOCALES, localizedHref } from "@/i18n/config";

export const dynamic = "force-static";

const PAGES: { path: string; changeFrequency: "monthly" | "yearly"; priority: number }[] = [
   { path: "/", changeFrequency: "monthly", priority: 1 },
   { path: "/playlist", changeFrequency: "yearly", priority: 0.3 },
];

// One entry per page per language, each listing its translations, so search
// engines pair them up.
export default function sitemap(): MetadataRoute.Sitemap {
   const lastModified = new Date();
   const absolute = (path: string) => `${SITE_URL}${path}`;

   return PAGES.flatMap(({ path, changeFrequency, priority }) =>
      LOCALES.map((locale) => ({
         url: absolute(localizedHref(locale, path)),
         lastModified,
         changeFrequency,
         priority,
         alternates: {
            languages: Object.fromEntries(
               Object.entries(languageAlternates(path)).map(([language, href]) => [language, absolute(href)])
            ),
         },
      }))
   );
}
