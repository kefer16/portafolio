// Two languages. Spanish is the default and lives at the site root (so the
// existing URLs - "/" and "/playlist" - keep working); English lives under
// "/en". Each language has its own root layout, which is what gives every
// page the right <html lang>.
export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "es";

const PREFIX: Record<Locale, string> = { es: "", en: "/en" };

export function otherLocale(locale: Locale): Locale {
   return locale === "es" ? "en" : "es";
}

// "/#projects" -> "/en#projects", "/playlist" -> "/en/playlist", "/" -> "/en".
export function localizedHref(locale: Locale, href: string): string {
   const prefix = PREFIX[locale];
   if (!prefix) return href;
   if (href === "/") return prefix;
   if (href.startsWith("/#")) return `${prefix}${href.slice(1)}`;
   return `${prefix}${href}`;
}

// The inverse for a browser pathname: "/en/playlist" -> "/playlist".
export function pathWithoutLocale(pathname: string): string {
   if (pathname === "/en" || pathname.startsWith("/en/")) return pathname.slice(3) || "/";
   return pathname;
}

// Fills "{name}" placeholders. Keeping the dictionary free of functions is
// what lets it be handed to client components as plain data.
export function format(template: string, vars: Record<string, string | number>): string {
   return template.replace(/\{(\w+)\}/g, (match, key: string) => (key in vars ? String(vars[key]) : match));
}
