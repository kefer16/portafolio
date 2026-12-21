"use client";

import { useEffect, useState } from "react";
import { Button } from "@heroui/button";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/i18n/provider";

// Appears once you've scrolled about a screen down. While hidden it's
// removed from the tab order and the accessibility tree (inert) so keyboard
// users don't land on an invisible control.
function BackToTop() {
   const { a11y } = useI18n();
   const [visible, setVisible] = useState(false);

   useEffect(() => {
      function onScroll() {
         setVisible(window.scrollY > window.innerHeight * 0.8);
      }
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   return (
      <div
         inert={!visible}
         className={`fixed bottom-6 right-5 z-30 transition-all duration-300 sm:right-8 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}
      >
         <Button
            isIconOnly
            variant="bordered"
            radius="full"
            size="lg"
            aria-label={a11y.backToTop}
            className="bg-background/70 backdrop-blur-md"
            onPress={() => window.scrollTo({ top: 0 })}
         >
            <ArrowUp size={20} />
         </Button>
      </div>
   );
}

export default BackToTop
