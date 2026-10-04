"use client";

import TypographyH1 from "@/components/typography-h1";
import GithubIcon from "@/components/icons/github-icon";
import { ArrowDownToLine, Mail } from "lucide-react";
import Link from "next/link";
import { PresentationData } from "@/data/presentacion.data";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { motion, useReducedMotion } from "framer-motion";

function Banner() {
   const { short_name, last_name, role, presentation, stack, email, src_image } = PresentationData;
   const isChristmasSeason = new Date().getMonth() === 11;
   const reduceMotion = useReducedMotion();

   const reveal = (delay: number) => ({
      initial: reduceMotion ? false : { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : delay },
   } as const);

   return (
      <div className="flex w-full justify-center px-5 sm:px-8">
         <div className="grid w-full max-w-6xl items-center gap-10 py-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <motion.div
               {...reveal(0.1)}
               className="order-first mx-auto w-44 sm:w-56 lg:order-last lg:w-full lg:max-w-sm lg:justify-self-end"
            >
               <Image
                  src={src_image}
                  alt={`foto de ${last_name}`}
                  radius="full"
                  classNames={{
                     wrapper: "!max-w-full w-full rounded-full shadow-[0_12px_40px_-8px] shadow-primary/60",
                     img: "aspect-square w-full rounded-full object-cover",
                  }}
               />
            </motion.div>

            <div className="flex flex-col gap-6">
               <div className="flex flex-col gap-2">
                  <motion.div {...reveal(0)} className="flex items-end gap-3">
                     <div className="[&_h1]:[text-shadow:0_2px_16px_rgba(0,0,0,0.4)]">
                        <TypographyH1>{short_name}</TypographyH1>
                     </div>
                     {isChristmasSeason && (
                        <Image
                           isBlurred
                           className="hidden christmas-theme:block h-[40px] md:h-[50px]"
                           alt="chistmas tree icon"
                           src="/svg/christmas-tree.svg"
                           loading="lazy"
                        />
                     )}
                  </motion.div>
                  <motion.p {...reveal(0.1)} className="text-base text-muted-foreground">
                     {role}
                  </motion.p>
               </div>

               <motion.p {...reveal(0.2)} className="max-w-xl text-base leading-relaxed sm:text-lg">
                  {presentation}
               </motion.p>

               <motion.ul
                  {...reveal(0.3)}
                  aria-label="Stack principal"
                  className="flex flex-wrap gap-2"
               >
                  {stack.map((technology) => (
                     <li
                        key={technology}
                        className="rounded-full border border-border bg-muted/40 px-3 py-1 text-sm font-medium"
                     >
                        {technology}
                     </li>
                  ))}
               </motion.ul>

               <motion.div {...reveal(0.4)} className="flex flex-wrap items-center gap-3">
                  <Button
                     as={Link}
                     href="/cv/cv-2026-web.pdf"
                     target="_blank"
                     color="primary"
                     size="lg"
                     endContent={<ArrowDownToLine size={18} color="#fff" />}
                  >
                     Descargar CV
                  </Button>
                  <Button
                     as={Link}
                     href="/#contact"
                     variant="bordered"
                     size="lg"
                  >
                     Contacto
                  </Button>
                  <div className="flex items-center">
                     <Button
                        as={Link}
                        href="https://github.com/kefer16"
                        target="_blank"
                        rel="noopener noreferrer"
                        isIconOnly
                        variant="light"
                        size="lg"
                        aria-label="GitHub de Kevin Morales (se abre en una pestaña nueva)"
                     >
                        <GithubIcon size={22} />
                     </Button>
                     <Button
                        as={Link}
                        href={`mailto:${email}`}
                        isIconOnly
                        variant="light"
                        size="lg"
                        aria-label="Enviar correo a Kevin Morales"
                     >
                        <Mail size={22} />
                     </Button>
                  </div>
               </motion.div>
            </div>
         </div>
      </div>
   );
}

export default Banner
