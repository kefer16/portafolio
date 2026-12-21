"use client";

import { createContext, ReactNode, useContext } from "react";
import type { Dictionary } from "@/i18n/dictionaries/types";

const I18nContext = createContext<Dictionary | null>(null);

// Hands the active language's dictionary to client components (the header,
// the hero, the buttons...). Server components get it as a prop instead.
export function I18nProvider({ dictionary, children }: Readonly<{ dictionary: Dictionary; children: ReactNode }>) {
   return <I18nContext.Provider value={dictionary}>{children}</I18nContext.Provider>;
}

export function useI18n(): Dictionary {
   const dictionary = useContext(I18nContext);
   if (!dictionary) throw new Error("useI18n must be used inside <I18nProvider>");
   return dictionary;
}
