import { ArrowRight, Play, SkipBack, SkipForward } from "lucide-react";
import LinkButton from "@/components/link-button";
import { PlaylistData } from "@/data/playlist.data";
import { PresentationData } from "@/data/presentacion.data";
import { localizedHref } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/types";

// A player-shaped card for the home page. It only looks like a player: the
// real one is Apple's third-party iframe, which is slow (see the note in
// iframe-apple-music.tsx) and lives on /playlist. So the transport controls,
// the progress bar and the equalizer are decoration (aria-hidden, not
// focusable, no hover states, so they don't pretend to be clickable) and the
// one real action is the "View playlist" button.
function PlaylistPlayerCard({ dict }: Readonly<{ dict: Dictionary }>) {
   const { playlist } = dict;

   return (
      <div className="flex w-full max-w-lg flex-col gap-5 rounded-xl border border-border bg-muted/30 p-4 sm:p-5">
         <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
               src={PlaylistData.cover}
               alt={playlist.coverAlt}
               width={320}
               height={320}
               loading="lazy"
               decoding="async"
               className="size-24 shrink-0 rounded-lg object-cover shadow-md sm:size-28"
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
               <div className="flex items-center gap-2.5">
                  <p className="font-display text-lg font-semibold tracking-tight">{PlaylistData.name}</p>
                  <span aria-hidden="true" className="eq flex h-4 items-end gap-[3px] text-primary">
                     <span className="eq-bar" />
                     <span className="eq-bar" />
                     <span className="eq-bar" />
                     <span className="eq-bar" />
                  </span>
               </div>
               <p className="text-sm text-muted-foreground">{PresentationData.last_name}</p>
            </div>
         </div>

         <div aria-hidden="true" className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-muted-foreground">
               <SkipBack size={18} fill="currentColor" strokeWidth={1.5} />
               <span className="mx-1 flex size-10 items-center justify-center rounded-full bg-foreground text-background">
                  <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
               </span>
               <SkipForward size={18} fill="currentColor" strokeWidth={1.5} />
            </div>
            <div className="relative h-1 flex-1 rounded-full bg-border">
               <div className="h-full w-1/3 rounded-full bg-primary" />
               <div className="absolute left-1/3 top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary" />
            </div>
         </div>

         <LinkButton
            href={localizedHref(dict.locale, "/playlist")}
            color="primary"
            endContent={<ArrowRight size={16} aria-hidden="true" />}
            aria-label={`${playlist.view}: ${PlaylistData.name}`}
         >
            {playlist.view}
         </LinkButton>
      </div>
   );
}

export default PlaylistPlayerCard
