"use client";

import Logo from "@/components/logo";
import ThemeToggle from "@/components/theme-toggle";
import { Link } from "@heroui/link";
import { Navbar, NavbarBrand, NavbarContent } from "@heroui/navbar";

function HeaderSimply() {
   return (
      // sticky on this wrapper too, not just the Navbar - see header.tsx for
      // why a plain "relative" div here defeats HeroUI's own sticky Navbar.
      <div className="sticky top-0 z-40 relative">
         <Navbar isBlurred isBordered >
            <NavbarContent justify="start" >
               <NavbarBrand as={Link} href={"/#presentation"}>
                  <Logo />
               </NavbarBrand>
            </NavbarContent>

            <NavbarContent justify="end">
               <ThemeToggle />
            </NavbarContent>
         </Navbar >
      </div>
   );
}

export default HeaderSimply
