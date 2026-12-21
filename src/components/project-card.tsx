import { ExternalLink } from "lucide-react";
import GithubIcon from "@/components/icons/github-icon";
import LinkButton from "@/components/link-button";
import { IProject } from "@/types/project.interface";
import type { Dictionary } from "@/i18n/dictionaries/types";
import { format } from "@/i18n/config";

// One featured project as a row: preview next to the category, title, what
// it does, stack and actions. No card chrome - just a bordered image, so the
// list reads as a clean sequence; `reverse` flips the sides on alternate
// rows for rhythm. Missing demo / repo links are simply left out (the
// section says once that some projects have no public demo).
function ProjectCard({ project, reverse, dict }: IProjectCard) {
   const text = dict.projects;
   const { title, category, alt, src, highlights, technologies, url } = project;
   const hasDemo = Boolean(url.live_demo);
   const hasRepo = Boolean(url.github);

   return (
      <article
         className={`group grid gap-6 md:items-center md:gap-10 ${reverse ? "md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]" : "md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"}`}
      >
         <div className={`overflow-hidden rounded-xl border border-border bg-muted/30 ${reverse ? "md:order-2" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
               src={src}
               alt={alt}
               width={960}
               height={720}
               loading="lazy"
               decoding="async"
               className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
         </div>
         <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
               <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{category}</p>
               <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
            </div>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground/60">
               {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
               ))}
            </ul>
            <ul aria-label={format(text.techAria, { title })} className="flex flex-wrap gap-2">
               {technologies.map((technology) => (
                  <li
                     key={technology}
                     className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
                  >
                     {technology}
                  </li>
               ))}
            </ul>
            {(hasDemo || hasRepo) && (
            <div className="flex flex-wrap items-center gap-3 pt-1">
               {hasDemo && (
                  <LinkButton
                     href={url.live_demo}
                     external
                     color="primary"
                     size="sm"
                     endContent={<ExternalLink size={14} />}
                     aria-label={format(text.demoAria, { title })}
                  >
                     {text.viewDemo}
                  </LinkButton>
               )}
               {hasRepo && (
                  <LinkButton
                     href={url.github}
                     external
                     variant="bordered"
                     size="sm"
                     startContent={<GithubIcon size={14} />}
                     aria-label={format(text.codeAria, { title })}
                  >
                     {text.code}
                  </LinkButton>
               )}
            </div>
            )}
         </div>
      </article>
   );
}

interface IProjectCard {
   project: IProject
   reverse?: boolean
   dict: Dictionary
}

export default ProjectCard
