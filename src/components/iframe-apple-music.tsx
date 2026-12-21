"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@heroui/react";
import { Play } from "lucide-react";
import { PlaylistData } from "@/data/playlist.data";
import { useI18n } from "@/i18n/provider";

// Apple's player pages through the whole playlist (100 tracks per request,
// one after another) before it draws anything, and this one has 1,500+
// tracks, so it takes ~5s to show the list. The iframe's onLoad fires long
// before that (it only means the shell loaded), and there is no cross-origin
// signal for when the list is ready, so a fixed delay calibrated against
// that is the only way to know when to reveal it.
const LOADING_MS = 5500;

// The player is Apple's own UI and can't be restyled from outside, so the
// design is the frame around it: the same hairline border and rounded corners
// as the project previews. 660px is the widest Apple recommends for a
// playlist embed.
//
// Because the player is slow and third-party, it isn't loaded until the
// visitor asks for it: until then the frame shows the playlist cover and a
// button, so the page opens instantly and nothing is downloaded from Apple.
function IframeAppleMusic() {
   const { playlist } = useI18n();
   const [started, setStarted] = useState(false);
   const [loaded, setLoaded] = useState(false);
   const iframeRef = useRef<HTMLIFrameElement>(null);

   useEffect(() => {
      if (!started) return;
      // The button that was focused is gone now; keep keyboard users in the player.
      iframeRef.current?.focus();
      const timer = setTimeout(() => setLoaded(true), LOADING_MS);
      return () => clearTimeout(timer);
   }, [started]);

   return (
      <div className="relative h-[450px] w-full max-w-[660px] overflow-hidden rounded-xl border border-border bg-muted/30">
         {!started && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 p-6 text-center">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img
                  src={PlaylistData.cover}
                  alt={playlist.coverAlt}
                  width={320}
                  height={320}
                  decoding="async"
                  className="size-36 rounded-xl object-cover shadow-lg sm:size-44"
               />
               <div className="flex flex-col gap-0.5">
                  <p className="font-display text-lg font-semibold tracking-tight">{PlaylistData.name}</p>
                  <p className="text-sm text-muted-foreground">{playlist.tagline}</p>
               </div>
               <div className="flex flex-col items-center gap-2">
                  <Button
                     color="primary"
                     startContent={<Play size={16} aria-hidden="true" />}
                     onPress={() => setStarted(true)}
                  >
                     {playlist.loadPlayer}
                  </Button>
                  <p className="max-w-xs text-xs text-muted-foreground">{playlist.loadHint}</p>
               </div>
            </div>
         )}
         {started && !loaded && (
            <div role="status" className="absolute inset-0 flex flex-col gap-5 p-5">
               <span className="sr-only">{playlist.loading}</span>
               <div aria-hidden="true" className="flex items-center gap-4">
                  <div className="size-24 shrink-0 animate-pulse rounded-lg bg-muted motion-reduce:animate-none" />
                  <div className="flex flex-1 flex-col gap-3">
                     <div className="h-4 w-2/3 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                     <div className="h-3 w-1/3 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                  </div>
               </div>
               <div aria-hidden="true" className="flex flex-col gap-4 pt-2">
                  {[0, 1, 2, 3, 4, 5].map((row) => (
                     <div key={row} className="flex items-center gap-3">
                        <div className="size-10 shrink-0 animate-pulse rounded bg-muted motion-reduce:animate-none" />
                        <div className="h-3 flex-1 animate-pulse rounded bg-muted motion-reduce:animate-none" style={{ maxWidth: `${85 - row * 7}%` }} />
                     </div>
                  ))}
               </div>
            </div>
         )}
         {started && (
            <iframe
               ref={iframeRef}
               title={playlist.embedTitle}
               data-testid="embed-iframe"
               className={`h-[450px] w-full transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
               src={PlaylistData.embed}
               sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
               allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
            >
            </iframe>
         )}
      </div>
   )
}

export default IframeAppleMusic
