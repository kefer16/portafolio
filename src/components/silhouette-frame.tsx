import { ReactNode } from "react";

// Every theme's bottom silhouette (village, graveyard, moonscape, andes)
// draws into this 1600x220 viewBox. A plain `slice` scaled the scene by
// viewport WIDTH, which on an ultrawide (3440px = 2.15x) blew it up and
// cropped the top off - flags and rooftops cut in half. Instead the scale
// is height-driven and capped at 1x: up to 1600px wide it renders exactly
// as it always did, and wider screens just see more of the scene, since
// rows draw past the viewBox (see SILHOUETTE_EXTRA_X) and the svg doesn't
// clip it.
//
// Widths: 945px = 130px mobile height * 1600/220, 1236px = 170px * 1600/220,
// the minimum width that still fills the height.
export const SILHOUETTE_EXTRA_X = 1800;

interface SilhouetteFrameProps {
   className: string;
   children: ReactNode;
}

function SilhouetteFrame({ className, children }: SilhouetteFrameProps) {
   return (
      <div
         aria-hidden="true"
         className={`${className} fixed bottom-0 inset-x-0 z-10 pointer-events-none overflow-hidden h-[130px] sm:h-[170px]`}
      >
         <svg
            viewBox="0 0 1600 220"
            className="absolute bottom-0 left-1/2 -translate-x-1/2 h-auto overflow-visible w-[max(min(100vw,1600px),945px)] sm:w-[max(min(100vw,1600px),1236px)]"
         >
            {children}
         </svg>
      </div>
   );
}

export default SilhouetteFrame;
