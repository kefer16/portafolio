import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@heroui/button";
import SiteShell from "@/components/site-shell";
import HeaderSimply from "@/components/header-simply";
import { getDictionary } from "@/i18n/get-dictionary";

export const metadata: Metadata = {
   title: "404",
   robots: { index: false, follow: false },
};

// The one 404 for the whole site (there are two root layouts, so no single
// layout could build it). It can't know which language the missing URL was
// meant for, so it says both and offers both homes.
export default function GlobalNotFound() {
   const es = getDictionary("es").notFound;
   const en = getDictionary("en").notFound;

   return (
      <SiteShell locale="es">
         <HeaderSimply showLanguageSwitcher={false} />
         <div className="flex flex-col justify-center items-center flex-1 gap-6">
            <div className="flex flex-col gap-2 text-center">
               <h2 className="text-8xl font-bold">404</h2>
               <p className="text-base text-muted-foreground">{es.title}</p>
               <p lang="en" className="text-base text-muted-foreground">{en.title}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
               <Link href="/">
                  <Button color="default" size="md" variant="shadow">{es.back}</Button>
               </Link>
               <Link href="/en" lang="en">
                  <Button color="default" size="md" variant="bordered">{en.back}</Button>
               </Link>
            </div>
         </div>
      </SiteShell>
   )
}
