import { ExternalLink } from "lucide-react";
import GithubIcon from "@/components/icons/github-icon";
import LinkButton from "@/components/link-button";
import { IProject } from "@/types/project.interface";

// Card anatomy, top to bottom: preview, title, one-line summary, stack
// tags, actions. A project with no public demo shows a plain note instead
// of a disabled button (a dead control reads as broken, not as "n/a"), and
// a missing repo link is simply left out.
function ProjectCard({ project }: IProjectCard) {
   const { title, alt, src, description, technologies, url } = project;
   const hasDemo = Boolean(url.live_demo);
   const hasRepo = Boolean(url.github);

   return (
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl">
         <div className="overflow-hidden border-b border-border">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
               src={src}
               alt={alt}
               width={960}
               height={720}
               loading="lazy"
               decoding="async"
               className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
         </div>
         <div className="flex flex-1 flex-col gap-4 p-6">
            <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">{description}</p>
            <ul aria-label={`Tecnologías de ${title}`} className="flex flex-wrap gap-2">
               {technologies.map((technology) => (
                  <li
                     key={technology}
                     className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                     {technology}
                  </li>
               ))}
            </ul>
            <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
               {hasDemo ? (
                  <LinkButton
                     href={url.live_demo}
                     external
                     color="primary"
                     size="sm"
                     endContent={<ExternalLink size={14} />}
                     aria-label={`Ver demo de ${title} (se abre en una pestaña nueva)`}
                  >
                     Ver demo
                  </LinkButton>
               ) : (
                  <span className="text-sm text-muted-foreground">Demo no disponible</span>
               )}
               {hasRepo && (
                  <LinkButton
                     href={url.github}
                     external
                     variant="bordered"
                     size="sm"
                     startContent={<GithubIcon size={14} />}
                     aria-label={`Código de ${title} en GitHub (se abre en una pestaña nueva)`}
                  >
                     Código
                  </LinkButton>
               )}
            </div>
         </div>
      </article>
   );
}

interface IProjectCard {
   project: IProject
}

export default ProjectCard
