"use client";

import { useRef } from "react";
import { X } from "lucide-react";
import { format } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

interface ImageLightboxProps {
   src: string;
   alt: string;
   width: number;
   height: number;
}

// A thumbnail that opens the full image in a modal. Built on the native
// <dialog>: showModal() gives focus trapping, Escape to close and an inert
// background for free. Clicking the backdrop also closes it (a click on the
// backdrop is dispatched with the dialog itself as target), and the page's
// scroll is locked while it's open.
function ImageLightbox({ src, alt, width, height }: ImageLightboxProps) {
   const { a11y } = useI18n();
   const dialogRef = useRef<HTMLDialogElement>(null);

   return (
      <>
         <button
            type="button"
            onClick={() => {
               document.body.style.overflow = "hidden";
               dialogRef.current?.showModal();
            }}
            aria-label={format(a11y.enlargeImage, { alt })}
            className="block cursor-zoom-in overflow-hidden rounded-xl border border-border bg-white transition-shadow hover:shadow-lg"
         >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="h-auto w-full" />
         </button>

         <dialog
            ref={dialogRef}
            aria-label={alt}
            onClick={(event) => {
               if (event.target === dialogRef.current) dialogRef.current.close();
            }}
            onClose={() => {
               document.body.style.overflow = "";
            }}
            className="m-auto max-h-[95vh] max-w-[95vw] bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
         >
            <div className="relative">
               {/* eslint-disable-next-line @next/next/no-img-element */}
               <img src={src} alt={alt} width={width} height={height} className="h-auto max-h-[90vh] w-auto max-w-[95vw] rounded-lg bg-white" />
               <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  aria-label={a11y.closeImage}
                  className="absolute right-2 top-2 flex size-9 items-center justify-center rounded-full bg-black/70 text-white transition-colors hover:bg-black"
               >
                  <X size={18} />
               </button>
            </div>
         </dialog>
      </>
   );
}

export default ImageLightbox
