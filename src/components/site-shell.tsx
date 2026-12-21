import { ReactNode } from "react";
import "@/app/globals.css";
import HeroUIProviders from "@/provider/hero-ui.provider";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import Footer from "@/components/footer";
import { I18nProvider } from "@/i18n/provider";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/config";
import { FONT_VARIABLES } from "@/lib/fonts";

// The <html>/<body> shell shared by both languages. Each language has its
// own root layout (app/(es)/layout.tsx, app/(en)/en/layout.tsx) that renders
// this with its locale, which is what sets <html lang> correctly in the
// static HTML.
function SiteShell({ locale, children }: Readonly<{ locale: Locale; children: ReactNode }>) {
   const dictionary = getDictionary(locale);

   return (
      <html id="html-background" className={`scroll-smooth ${FONT_VARIABLES}`} lang={locale} suppressHydrationWarning>
         <body className="font-sans antialiased">
            <a
               href="#main-content"
               className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
            >
               {dictionary.a11y.skipToContent}
            </a>
            <HeroUIProviders locale={locale === "es" ? "es-PE" : "en-US"}>
               {/*
                  Two modes, dark (the default) and light. next-themes puts the
                  `dark` / `light` class on <html>, which is what Tailwind's
                  dark: variant and HeroUI's own component styling both key
                  off, so nothing else needs per-theme overrides.
               */}
               <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
                  <I18nProvider dictionary={dictionary}>
                     <main id="main-content" className="relative z-20 min-h-screen flex flex-col">
                        {children}
                        <Footer dict={dictionary} />
                     </main>
                  </I18nProvider>
               </NextThemesProvider>
            </HeroUIProviders>
         </body>
      </html>
   );
}

export default SiteShell
