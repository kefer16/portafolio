"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";

// The logo is a filled circle, so each mode needs the opposite one: the white
// circle on dark surfaces and the dark circle on light ones. Both are in the
// markup and CSS shows the right one (the `dark` class is on <html>, set by
// next-themes before first paint), so there's no flash of the wrong logo.
//
// The mark is a "K" lying on its side (the stem is the bar on top, the two
// arms point down), so a quarter turn counter-clockwise stands it upright.
// Motion: it springs in on load, then spins counter-clockwise two full turns
// and lands on the K (810 degrees in total), holds it for a beat, and keeps
// turning the same way to come back to rest (270 more degrees, so a full
// number of turns). It spins to the K again whenever the pointer is over it.
// The angle only ever decreases - it never unwinds - so every move is smooth
// and continuous, whatever order enter/leave happen in. The easing is a quint
// ease-out: a fast start that decelerates gently into place. With "reduce
// motion" none of this runs.
const TO_K = -(360 * 2 + 90);
const BACK_TO_REST = -270;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function Logo() {
   const reduceMotion = useReducedMotion();
   const [angle, setAngle] = useState(0);
   const [onK, setOnK] = useState(false);
   const hovering = useRef(false);
   const onKRef = useRef(false);
   const pop = useAnimationControls();

   function goToK() {
      if (onKRef.current) return;
      onKRef.current = true;
      setOnK(true);
      setAngle((current) => current + TO_K);
      pop.start({ scale: [1, 1.16, 1], transition: { duration: 1.9, ease: "easeInOut" } });
   }

   function backToRest() {
      if (!onKRef.current) return;
      onKRef.current = false;
      setOnK(false);
      setAngle((current) => current + BACK_TO_REST);
      pop.start({ scale: [1, 1.1, 1], transition: { duration: 1.1, ease: "easeInOut" } });
   }

   useEffect(() => {
      if (reduceMotion) return;
      const spinIn = setTimeout(goToK, 1400);
      const spinOut = setTimeout(() => {
         if (!hovering.current) backToRest();
      }, 4900);
      return () => {
         clearTimeout(spinIn);
         clearTimeout(spinOut);
      };
   }, [reduceMotion]);

   return (
      <motion.span
         className="inline-flex"
         initial={reduceMotion ? false : { opacity: 0, scale: 0.5 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ opacity: { duration: 0.4 }, scale: { type: "spring", stiffness: 140, damping: 14 } }}
         whileTap={reduceMotion ? undefined : { scale: 0.92 }}
         onHoverStart={() => {
            hovering.current = true;
            if (!reduceMotion) goToK();
         }}
         onHoverEnd={() => {
            hovering.current = false;
            if (!reduceMotion) backToRest();
         }}
      >
         <motion.span
            className="inline-flex"
            animate={{ rotate: angle }}
            transition={{ rotate: { duration: onK ? 1.9 : 1.1, ease: EASE_OUT } }}
         >
            {/* A little pop while it spins, so the turn has weight. */}
            <motion.span className="inline-flex" animate={pop}>
               {/* eslint-disable @next/next/no-img-element */}
               <img src="/images/logo-dark.svg" alt="kefer logo" width={40} height={40} className="hidden size-10 dark:block" />
               <img src="/images/logo-light.svg" alt="kefer logo" width={40} height={40} className="block size-10 dark:hidden" />
               {/* eslint-enable @next/next/no-img-element */}
            </motion.span>
         </motion.span>
      </motion.span>
   );
}

export default Logo
