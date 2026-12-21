"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@heroui/button";
import { Moon, Sun } from "lucide-react";

// Two modes, so a single toggle rather than a menu. The icon shows the mode
// you'd switch TO (sun while dark, moon while light), and the label says the
// same. resolvedTheme is only known after mount (next-themes reads
// localStorage), so until then it renders as the provider's default (dark)
// to avoid a server/client mismatch on first paint.
function ThemeToggle() {
   const { resolvedTheme, setTheme } = useTheme();
   const [mounted, setMounted] = useState(false);
   useEffect(() => setMounted(true), []);

   const isDark = !mounted || resolvedTheme !== "light";
   const Icon = isDark ? Sun : Moon;

   return (
      <Button
         isIconOnly
         variant="light"
         aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
         onPress={() => setTheme(isDark ? "light" : "dark")}
      >
         <Icon size={20} strokeWidth={2} />
      </Button>
   );
}

export default ThemeToggle
