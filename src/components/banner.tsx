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
   const reduceMotion = useReducedMotion();

   const reveal = (delay: number) => ({
      initial: reduceMotion ? false : { opacity: 0, y: 16 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : delay },
   } as const);

   return (
      <div className="px-5 sm:px-8">
         <div className="mx-auto grid w-full max-w-6xl items-center gap-12 py-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-20">
            <div className="flex flex-col gap-7">
               <motion.div {...reveal(0)}>
                  <TypographyH1>
                     <span className="font-medium text-muted-foreground">Hola, soy</span>{" "}
                     {short_name},{" "}
                     <span className="text-primary">{role.toLowerCase()}.</span>
                  </TypographyH1>
               </motion.div>

               <motion.p {...reveal(0.16)} className="max-w-xl text-lg leading-relaxed text-muted-foreground">
                  {presentation}
               </motion.p>

               <motion.ul {...reveal(0.24)} aria-label="Stack principal" className="flex flex-wrap gap-2">
                  {stack.map((technology) => (
                     <li
                        key={technology}
                        className="rounded-md border border-border px-2.5 py-1 font-mono text-[13px]"
                     >
                        {technology}
                     </li>
                  ))}
               </motion.ul>

               <motion.div {...reveal(0.32)} className="flex flex-wrap items-center gap-3 pt-1">
                  <Button as={Link} href="/#projects" color="primary" size="lg">
                     Ver proyectos
                  </Button>
                  <Button
                     as={Link}
                     href="/cv/cv-2026-web.pdf"
                     target="_blank"
                     variant="bordered"
                     size="lg"
                     endContent={<ArrowDownToLine size={18} />}
                  >
                     Descargar CV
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

            <motion.div {...reveal(0.2)} className="order-first mx-auto w-40 sm:w-52 lg:order-last lg:w-full">
               <Image
                  src={src_image}
                  alt={`foto de ${last_name}`}
                  radius="full"
                  classNames={{
                     wrapper: "!max-w-full w-full rounded-full shadow-[0_12px_40px_-8px] shadow-primary/50",
                     img: "aspect-square w-full rounded-full object-cover",
                  }}
               />
            </motion.div>
         </div>
      </div>
   );
}

export default Banner
