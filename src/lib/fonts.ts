import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

// Three faces, each with one job: Space Grotesk for headings (character),
// Inter for running text (legibility), JetBrains Mono for technical details
// like tags, dates and labels (a nod to the developer side).
const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const FONT_VARIABLES = `${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`;
