"use client";

import { useEffect, useState } from "react";

// Which of the given section ids is "current", computed from scratch on
// every scroll/resize: the last section whose top has passed a reading line
// about halfway down the viewport. Being a pure function of the scroll
// position (not accumulated observer events) it can never go stale - e.g.
// scrolling back up from the bottom of the page re-selects the right
// section.
//
// Above the first section (the hero) nothing is current.
//
// The last id also wins once the page is scrolled to the very bottom: on a
// tall window the last section's top may never reach the reading line.
export function useActiveSection(ids: string[]) {
   const [active, setActive] = useState("");
   const key = ids.join("|");

   useEffect(() => {
      const list = key.split("|").filter(Boolean);
      let frame = 0;

      function update() {
         frame = 0;
         const line = window.innerHeight * 0.5;
         let current = "";
         for (const id of list) {
            const element = document.getElementById(id);
            if (element && element.getBoundingClientRect().top <= line) current = id;
         }
         const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
         setActive(atBottom ? list[list.length - 1] : current);
      }

      function schedule() {
         if (!frame) frame = requestAnimationFrame(update);
      }

      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      return () => {
         if (frame) cancelAnimationFrame(frame);
         window.removeEventListener("scroll", schedule);
         window.removeEventListener("resize", schedule);
      };
   }, [key]);

   return active;
}
