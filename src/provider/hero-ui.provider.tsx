"use client";

import { HeroUIProvider } from '@heroui/react'

// `locale` is the BCP 47 tag HeroUI (react-aria) uses for its own built-in
// labels and number/date formatting.
export default function HeroUIProviders({ children, locale }: { children: React.ReactNode; locale: string }) {
   return (
      <HeroUIProvider locale={locale}>
         {children}
      </HeroUIProvider>
   )
}
