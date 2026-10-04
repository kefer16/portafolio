"use client";

import TypographyH1 from "@/components/typography-h1";
import TypographyLead from "@/components/typografy-lead";
import GithubIcon from "@/components/icons/github-icon";
import { ArrowDownToLine, Mail } from "lucide-react";
import Link from "next/link";
import { PresentationData } from "@/data/presentacion.data";
import { ExperiencesData } from "@/data/experiencies.data";
import { ProjectData } from "@/data/projects.data";
import { TecnologyData } from "@/data/technologies.data";
import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { motion, useReducedMotion } from "framer-motion";

// Derived from the data files so these never drift out of sync with the
// sections below them.
const STATS = [
   { value: ExperiencesData.length, label: "Empresas" },
   { value: ProjectData.length, label: "Proyectos" },
   { value: Object.values(TecnologyData).reduce((total, group) => total + group.length, 0), label: "Tecnologías" },
];

function Banner() {
   const { welcome, short_name, last_name, degree, presentation, email, src_image } = PresentationData;
   const isChristmasSeason = new Date().getMonth() === 11;
   const reduceMotion = useReducedMotion();

   const reveal = (delay: number) => ({
      initial: reduceMotion ? false : { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : delay },
   } as const);

   return (
      <div className="flex w-full justify-center px-5 sm:px-8">
         <div className="grid w-full max-w-6xl items-center gap-12 py-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <div className="flex flex-col gap-6">
               <div className="flex flex-col gap-3">
                  <motion.p {...reveal(0)} className="text-lg font-medium text-muted-foreground">
                     {welcome}
                  </motion.p>
                  <motion.div {...reveal(0.1)} className="flex items-end gap-3">
                     <TypographyH1>{short_name}</TypographyH1>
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
                  <motion.div {...reveal(0.2)}>
                     <TypographyLead>{degree}</TypographyLead>
                  </motion.div>
               </div>

               <motion.p {...reveal(0.3)} className="max-w-xl text-base leading-relaxed sm:text-lg">
                  {presentation}
               </motion.p>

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
                     startContent={<Mail size={18} />}
                  >
                     Contacto
                  </Button>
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
               </motion.div>

               <motion.dl
                  {...reveal(0.5)}
                  className="mt-4 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6"
               >
                  {STATS.map((stat) => (
                     <div key={stat.label} className="flex flex-col-reverse">
                        <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                        <dd className="text-3xl font-bold tracking-tight">{stat.value}</dd>
                     </div>
                  ))}
               </motion.dl>
            </div>

            <motion.div
               {...reveal(0.2)}
               className="relative mx-auto w-56 sm:w-72 lg:w-80 lg:justify-self-end"
            >
               <div aria-hidden="true" className="absolute -inset-3 rounded-full bg-primary/40 blur-2xl" />
               <Image
                  src={src_image}
                  alt={`foto de ${last_name}`}
                  radius="full"
                  classNames={{
                     wrapper: "relative w-full !max-w-full ring-1 ring-border",
                     img: "aspect-square w-full object-cover",
                  }}
               />
            </motion.div>
         </div>
      </div>
   );
}

export default Banner
