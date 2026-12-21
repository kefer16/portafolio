"use client";

import { MenusData } from "@/data/menus.data";
import { IMenu } from "@/types/menu.interface";
import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";
import LanguageSwitcher from "@/components/language-switcher";
import { localizedHref } from "@/i18n/config";
import { useI18n } from "@/i18n/provider";
import { Link } from "@heroui/link";
import { Fragment, useState } from "react";
import { Dot } from "lucide-react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from "@heroui/navbar";
import { useActiveSection } from "@/lib/use-active-section";

// Desktop links are pills: the current section gets a filled background (not
// just a color, which fails for color-blind users), the rest are muted and
// light up on hover. aria-current covers screen readers.
function navLinkClass(isActive: boolean) {
   return isActive
      ? "rounded-lg bg-muted px-3.5 py-1.5 text-sm font-medium text-foreground"
      : "rounded-lg px-3.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground";
}

function Header() {
   const { locale, nav, a11y } = useI18n();
   const [isMenuOpen, setIsMenuOpen] = useState(false);
   const menus = MenusData;
   const activeId = useActiveSection(menus.map((menu) => menu.link.slice(2)));

   return (
      // sticky (not just relative) on this wrapper, not only on the Navbar
      // itself: HeroUI's Navbar is sticky by default, but its own stickiness
      // range is capped by its immediate parent's box - a plain "relative"
      // div here is exactly as tall as the navbar, leaving it nowhere to
      // stick, so the whole thing scrolled away. Making this wrapper sticky
      // too gives it main's full height to stick within instead.
      <div className="sticky top-0 z-40 relative">
         {/* The wrapper is sized to the page grid: max-w-6xl content plus the
             same gutters as every section (the navbar counts its padding inside
             max-width, the sections do not, hence 76rem = 72rem + 4rem). */}
         <Navbar
            isBlurred
            isBordered
            isMenuOpen={isMenuOpen}
            onMenuOpenChange={setIsMenuOpen}
            classNames={{ wrapper: "max-w-[76rem] px-5 sm:px-8" }}
         >
            <NavbarContent justify="start" className="gap-3">
               <NavbarMenuToggle
                  aria-label={isMenuOpen ? a11y.closeMenu : a11y.openMenu}
                  srOnlyText={isMenuOpen ? a11y.closeMenu : a11y.openMenu}
                  className="sm:hidden"
               />
               <NavbarBrand as={Link} href={localizedHref(locale, "/#presentation")} aria-label={a11y.goToTop} className="text-foreground">
                  <Logo />
               </NavbarBrand>
            </NavbarContent>

            <NavbarContent justify="end" className="gap-0 sm:gap-0">
               {
                  menus.map((menu: IMenu, index) => (
                     <Fragment key={menu.id}>
                        {index > 0 && (
                           <NavbarItem aria-hidden="true" className="hidden text-muted-foreground sm:flex">
                              <Dot size={20} />
                           </NavbarItem>
                        )}
                        <NavbarItem className="hidden sm:flex">
                           <Link
                              className={navLinkClass(menu.link.slice(2) === activeId)}
                              color="foreground"
                              href={localizedHref(locale, menu.link)}
                              aria-current={menu.link.slice(2) === activeId ? "location" : undefined}>
                              {nav[menu.key]}
                           </Link>
                        </NavbarItem>
                     </Fragment>
                  ))
               }
               <NavbarItem aria-hidden="true" className="mx-2 hidden h-5 w-px bg-border sm:block" />
               <NavbarItem>
                  <LanguageSwitcher />
               </NavbarItem>
               <NavbarItem>
                  <ThemeToggle />
               </NavbarItem>
            </NavbarContent>

            <NavbarMenu>
               {MenusData.map((item, index) => (
                  <NavbarMenuItem key={`${item}-${index}`}>
                     <Link
                        href={localizedHref(locale, item.link)}
                        className={`w-full ${item.link.slice(2) === activeId ? "font-semibold text-foreground" : "text-muted-foreground"}`}
                        color="foreground"
                        aria-current={item.link.slice(2) === activeId ? "location" : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        size="lg"
                     >
                        {nav[item.key]}
                     </Link>
                  </NavbarMenuItem>
               ))}
            </NavbarMenu>
         </Navbar >
      </div>
   );
}

export default Header
