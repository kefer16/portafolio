import type { Metadata, Viewport } from "next";
import "./globals.css";
import ThemeCanvas from "@/components/theme-canvas";
import { MetaData, ViewportData } from "@/data/metadata.data";
import { ReactNode } from "react";
// import { ThemeProvider } from "@/components/theme-provider";
import HeroUIProviders from "@/provider/hero-ui.provider";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import Footer from "@/components/footer";
import VillageSilhouette from "@/components/village-silhouette";
import SpookySilhouette from "@/components/spooky-silhouette";
import MoonscapeSilhouette from "@/components/moonscape-silhouette";
import AndesSilhouette from "@/components/andes-silhouette";

export const metadata: Metadata = MetaData;
export const viewport: Viewport = ViewportData;

// Picks the theme a first-time visitor sees before they ever touch the
// dropdown - next-themes only falls back to this when there's no stored
// choice yet, so returning to the site later still honors whatever theme
// someone picked, regardless of the month.
function getSeasonalTheme() {
   const month = new Date().getMonth(); // 0 = enero ... 11 = diciembre
   if (month === 6) return "patrias"; // julio (Fiestas Patrias, 28-29)
   if (month === 9) return "halloween"; // octubre
   if (month === 11) return "christmas"; // diciembre
   return "space";
}
// import { Noto_Sans } from "next/font/google"

// const open_sans = Noto_Sans({
//    subsets: ["latin"],
//    weight: ["100", "200", "300", "400", "500", "600", "700", "800"]
// })


export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
   return (
      <html id="html-background" className="scroll-smooth dark" lang="es" suppressHydrationWarning>
         <body>
            <a
               href="#main-content"
               className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
            >
               Saltar al contenido
            </a>
            <HeroUIProviders>
               {/*
                  All themes (space, christmas, halloween, patrias) are dark
                  scenes, so "dark" is a permanent class above, outside
                  next-themes' control - it manages "space"/"christmas"/
                  "halloween"/"patrias" as a separate class, which is what
                  the space-theme:/christmas-theme:/halloween:/patrias:
                  variants key off.
                  This keeps every HeroUI component (Chip, Card, Dropdown...)
                  in its dark styling everywhere, instead of re-overriding
                  each one by hand for three dark themes.
               */}
               <NextThemesProvider attribute="class" defaultTheme={getSeasonalTheme()} themes={["space", "christmas", "halloween", "patrias"]}>
                  <ThemeCanvas />
                  <MoonscapeSilhouette />
                  <VillageSilhouette />
                  <SpookySilhouette />
                  <AndesSilhouette />
                  <main id="main-content" className="relative z-20 min-h-screen flex flex-col">
                     {children}
                     <Footer />
                  </main>
               </NextThemesProvider>
            </HeroUIProviders>
         </body>
      </html>
   );
}
