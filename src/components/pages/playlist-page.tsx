import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import FadeIn from "@/components/motion/fade-in";
import HeaderSimply from "@/components/header-simply";
import IframeAppleMusic from "@/components/iframe-apple-music";
import LinkButton from "@/components/link-button";
import { PlaylistData } from "@/data/playlist.data";
import { Locale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

// The portfolio's own layout, on a page of its own: the same two columns as
// every home section (a narrow sticky column for the heading and actions,
// the content beside it), the same type roles and hairlines. No card.
function PlaylistPage({ locale }: Readonly<{ locale: Locale }>) {
   const { playlist } = getDictionary(locale);

   return (
      <>
         <link rel="preconnect" href="https://embed.music.apple.com" />
         <HeaderSimply />
         <section aria-labelledby="playlist-title" className="flex-1 px-5 py-16 sm:px-8 sm:py-24">
            <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
               <FadeIn className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
                  <div className="flex flex-col gap-3">
                     <p className="font-mono text-xs tracking-wider text-muted-foreground">{PlaylistData.handle}</p>
                     <h1 id="playlist-title" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                        {playlist.title}
                     </h1>
                     <p className="text-sm leading-relaxed text-muted-foreground">{playlist.tagline}</p>
                  </div>
                  <div className="flex flex-col items-start gap-4">
                     <LinkButton
                        href={PlaylistData.url}
                        external
                        color="primary"
                        size="md"
                        endContent={<ExternalLink size={14} />}
                     >
                        {playlist.open}
                     </LinkButton>
                     <Link
                        href={localizedHref(locale, "/")}
                        className="inline-flex items-center gap-2 text-sm text-muted-foreground underline decoration-border decoration-2 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary"
                     >
                        <ArrowLeft size={14} aria-hidden="true" />
                        {playlist.back}
                     </Link>
                  </div>
               </FadeIn>
               <FadeIn delay={0.1} className="min-w-0">
                  <IframeAppleMusic />
               </FadeIn>
            </div>
         </section>
      </>
   )
}

export default PlaylistPage
