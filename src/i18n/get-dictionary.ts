import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/types";
import { en } from "@/i18n/dictionaries/en";
import { es } from "@/i18n/dictionaries/es";

const DICTIONARIES: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
   return DICTIONARIES[locale];
}
