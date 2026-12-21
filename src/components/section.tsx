import { ReactNode } from "react";
import FadeIn from "@/components/motion/fade-in";
import TypographyH2 from "@/components/typography-h2";

interface SectionProps {
   id: string;
   title: string;
   description?: string;
   children: ReactNode;
}

// The page's one layout grid. Every section is a hairline-separated band
// with the same two columns on large screens: a narrow, sticky heading
// column on the left and the content on the right, so headings line up down
// the page and the content column has a consistent measure. On small
// screens it collapses to heading-above-content. scroll-mt clears the sticky
// navbar when jumping to an anchor.
function Section({ id, title, description, children }: SectionProps) {
   return (
      <section
         id={id}
         aria-labelledby={`${id}-title`}
         className="scroll-mt-16 border-t border-border px-5 py-20 sm:px-8 sm:py-28"
      >
         <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
            <FadeIn className="flex flex-col gap-3 lg:sticky lg:top-28 lg:self-start">
               <TypographyH2 id={`${id}-title`}>{title}</TypographyH2>
               {description && <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>}
            </FadeIn>
            <div className="min-w-0">{children}</div>
         </div>
      </section>
   );
}

export default Section;
