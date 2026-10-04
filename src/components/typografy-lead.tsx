import { ReactNode } from "react";

function TypographyLead({ children }: Readonly<{ children: ReactNode }>) {
   return <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">{children}</p>;
}

export default TypographyLead
