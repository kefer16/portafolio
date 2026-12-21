"use client";

import { usePathname } from "next/navigation";
import { Button } from "@heroui/button";
import { Languages } from "lucide-react";
import { localizedHref, otherLocale, pathWithoutLocale } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";

// Offers the other language on the equivalent page ("/playlist" <-> "/en/playlist").
// A plain link, not a router push: each language has its own root layout, so
// the browser does a normal page load. The label and lang are in the TARGET
// language, so someone who can't read the current one can still find it.
function LanguageSwitcher() {
   const { locale, switcher } = useI18n();
   const pathname = usePathname();
   const href = localizedHref(otherLocale(locale), pathWithoutLocale(pathname));

   return (
      <Button
         as="a"
         href={href}
         hrefLang={switcher.lang}
         lang={switcher.lang}
         variant="light"
         size="sm"
         aria-label={switcher.label}
         startContent={<Languages size={16} />}
         className="min-w-0 px-2 font-mono text-xs font-medium"
      >
         {switcher.code}
      </Button>
   );
}

export default LanguageSwitcher
