import { ReactNode } from "react";

interface TypographyH2Props {
   id?: string;
   children: ReactNode;
}

function TypographyH2({ id, children }: Readonly<TypographyH2Props>) {
   return (
      <h2 id={id} className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
         {children}
      </h2>
   );
}

export default TypographyH2
