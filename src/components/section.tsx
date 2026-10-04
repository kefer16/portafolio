import { ReactNode } from "react";
import FadeIn from "@/components/motion/fade-in";
import TypographyH2 from "@/components/typography-h2";

interface SectionProps {
   id: string;
   eyebrow: string;
   title: string;
   description?: string;
   children: ReactNode;
}

// One shared shell for every content section so they all get the same
// container width, vertical rhythm and header (eyebrow / title / lead).
// scroll-mt clears the sticky navbar when jumping to an anchor.
function Section({ id, eyebrow, title, description, children }: SectionProps) {
   return (
      <section
         id={id}
         aria-labelledby={`${id}-title`}
         className="flex w-full scroll-mt-20 justify-center px-5 py-20 sm:px-8 sm:py-28"
      >
         <div className="flex w-full max-w-6xl flex-col gap-12">
            <FadeIn className="flex max-w-2xl flex-col gap-3">
               <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  <span aria-hidden="true" className="h-px w-8 bg-primary" />
                  {eyebrow}
               </span>
               <TypographyH2 id={`${id}-title`}>{title}</TypographyH2>
               {description && (
                  <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
               )}
            </FadeIn>
            {children}
         </div>
      </section>
   );
}

export default Section;
