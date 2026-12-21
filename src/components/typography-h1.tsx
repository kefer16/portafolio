import { ReactNode } from "react";

function TypographyH1({ children }: Readonly<{ children: ReactNode }>) {
   return (
      <h1 className="scroll-m-20 font-display text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl xl:text-6xl">
         {children}
      </h1>
   );
}

export default TypographyH1
