"use client";

import { useEffect, useState } from "react";
import { PlaylistData } from "@/data/playlist.data";
import { useI18n } from "@/i18n/provider";

// The iframe's onLoad event can fire before React attaches the listener
// (a race condition when the browser has the embed cached), so it can't be
// trusted to ever fire. We also have no cross-origin signal for when Apple's
// widget finishes fetching the playlist data behind its own placeholder.
// A fixed delay, calibrated against how long that takes in practice, is the
// only reliable way to know when to reveal the iframe.
const LOADING_MS = 3500;

// The player is Apple's own UI and can't be restyled from outside, so the
// design is the frame around it: the same hairline border and rounded corners
// as the project previews, and a skeleton in that frame while it loads. 660px
// is the widest Apple recommends for a playlist embed.
function IframeAppleMusic() {
   const { playlist } = useI18n();
   const [loaded, setLoaded] = useState(false);

   useEffect(() => {
      const timer = setTimeout(() => setLoaded(true), LOADING_MS);
      return () => clearTimeout(timer);
   }, []);

   return (
      <div className="relative h-[450px] w-full max-w-[660px] overflow-hidden rounded-xl border border-border bg-muted/30">
         {!loaded && (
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
         <iframe
            title={playlist.embedTitle}
            data-testid="embed-iframe"
            className={`h-[450px] w-full transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
            src={PlaylistData.embed}
            sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
            allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
         >
         </iframe>
      </div>
   )
}

export default IframeAppleMusic
