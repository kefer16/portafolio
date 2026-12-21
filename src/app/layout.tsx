import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MetaData, ViewportData } from "@/data/metadata.data";
import { ReactNode } from "react";
import HeroUIProviders from "@/provider/hero-ui.provider";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import Footer from "@/components/footer";

// Three faces, each with one job: Space Grotesk for headings (character),
// Inter for running text (legibility), JetBrains Mono for technical details
// like tags, dates and labels (a nod to the developer side).
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = MetaData;
export const viewport: Viewport = ViewportData;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
   return (
      <html id="html-background" className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`} lang="es" suppressHydrationWarning>
         <body className="font-sans antialiased">
            <a
               href="#main-content"
               className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground"
            >
               Saltar al contenido
            </a>
            <HeroUIProviders>
               {/*
                  Two modes, dark (the default) and light. next-themes puts the
                  `dark` / `light` class on <html>, which is what Tailwind's
                  dark: variant and HeroUI's own component styling both key
                  off, so nothing else needs per-theme overrides.
               */}
               <NextThemesProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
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
