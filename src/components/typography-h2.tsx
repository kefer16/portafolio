import { ReactNode } from "react";

interface TypographyH2Props {
   id?: string;
   children: ReactNode;
}

function TypographyH2({ id, children }: Readonly<TypographyH2Props>) {
   return (
      <h2 id={id} className="text-3xl font-bold tracking-tight sm:text-4xl">
         {children}
      </h2>
   );
}

export default TypographyH2
