"use client";

import { MenusData } from "@/data/menus.data";
import { IMenu } from "@/types/menu.interface";
import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";
import { Link } from "@heroui/link";
import { useState } from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from "@heroui/navbar";
import { useActiveSection } from "@/lib/use-active-section";

// The current section is marked with weight + an underline (not just a
// color, which fails for color-blind users and is low-contrast on some
// themes' primary); the rest are dimmed a step.
function navLinkClass(isActive: boolean) {
   return isActive
      ? "font-semibold underline decoration-2 decoration-primary underline-offset-8"
      : "font-medium opacity-70 transition-opacity hover:opacity-100";
}

function Header() {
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
         <Navbar isBlurred isBordered isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen}>
            <NavbarContent justify="start" >
               <NavbarMenuToggle
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  className="sm:hidden"
               />
               <NavbarBrand as={Link} href={"/#presentation"}>
                  <Logo />
               </NavbarBrand>
            </NavbarContent>
            <NavbarContent className="hidden sm:flex gap-4" justify="center">
               {
                  menus.map((menu: IMenu) => (
                     <NavbarItem key={menu.id} >
                        <Link
                           size="md"
                           className={navLinkClass(menu.link.slice(2) === activeId)}
                           color="foreground"
                           href={menu.link}
                           aria-current={menu.link.slice(2) === activeId ? "location" : undefined}>
                           {menu.name}
                        </Link>
                     </NavbarItem>
                  ))
               }

            </NavbarContent  >

            <NavbarContent justify="end">
               <ThemeToggle />
            </NavbarContent>

            <NavbarMenu>
               {MenusData.map((item, index) => (
                  <NavbarMenuItem key={`${item}-${index}`}>
                     <Link
                        href={item.link}
                        className={`w-full ${navLinkClass(item.link.slice(2) === activeId)}`}
                        color="foreground"
                        aria-current={item.link.slice(2) === activeId ? "location" : undefined}
                        onClick={() => setIsMenuOpen(false)}
                        size="lg"
                     >
                        {item.name}
                     </Link>
                  </NavbarMenuItem>
               ))}
            </NavbarMenu>
         </Navbar >
      </div>
   );
}

export default Header
