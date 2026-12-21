"use client";

import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";
import LanguageSwitcher from "@/components/language-switcher";
import { localizedHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { Link } from "@heroui/link";
import { Navbar, NavbarBrand, NavbarContent } from "@heroui/navbar";

function HeaderSimply({ showLanguageSwitcher = true }: Readonly<{ showLanguageSwitcher?: boolean }>) {
   const { locale, a11y } = useI18n();
   return (
      // sticky on this wrapper too, not just the Navbar - see header.tsx for
      // why a plain "relative" div here defeats HeroUI's own sticky Navbar.
      <div className="sticky top-0 z-40 relative">
         <Navbar isBlurred isBordered classNames={{ wrapper: "max-w-[76rem] px-5 sm:px-8" }}>
            <NavbarContent justify="start" >
               <NavbarBrand as={Link} href={localizedHref(locale, "/#presentation")} aria-label={a11y.goToTop} className="text-foreground">
                  <Logo />
               </NavbarBrand>
            </NavbarContent>

            <NavbarContent justify="end" className="gap-1">
               {showLanguageSwitcher && <LanguageSwitcher />}
               <ThemeToggle />
            </NavbarContent>
         </Navbar >
      </div>
   );
}

export default HeaderSimply
