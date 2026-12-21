import { CSSProperties } from "react";
import TypographyH1 from "@/components/typography-h1";

interface IPart {
   text: string;
   className?: string;
}

// The hero headline, revealed word by word (the animation itself is the
// `.headline-word` rule in globals.css). The words stay real text inside the
// <h1>, so screen readers and crawlers read the sentence as usual, and it is
// a server component: nothing here waits for JavaScript.
function AnimatedHeadline({ parts }: Readonly<{ parts: IPart[] }>) {
   const words = parts.flatMap((part) =>
      part.text.split(" ").map((word) => ({ word, className: part.className }))
   );

   return (
      <TypographyH1>
         {words.map(({ word, className }, index) => (
            <span key={`${word}-${index}`}>
               <span
                  className={`headline-word ${className ?? ""}`}
                  style={{ "--i": index } as CSSProperties}
               >
                  {word}
               </span>
               {index < words.length - 1 ? " " : null}
            </span>
         ))}
      </TypographyH1>
   );
}

export default AnimatedHeadline
