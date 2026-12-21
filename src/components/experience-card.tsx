import { IExperience } from "@/types/experience.interface"
import type { Dictionary } from "@/i18n/dictionaries/types"
import { format } from "@/i18n/config"

// One row of the experience list: dates in a fixed left column, then role,
// company, what was done and the stack. The current job gets a small badge
// so "where am I now" reads at a glance.
function ExperienceCard({ experience, dict }: IExperienceCard) {
   const { job_position, company, time, descriptions, technologies, current: isCurrent } = experience;

   return (
      <div className="grid gap-3 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-8">
         <div className="flex items-center gap-2 sm:flex-col sm:items-start sm:gap-1.5">
            <time className="font-mono text-xs text-muted-foreground">{time}</time>
            {isCurrent && (
               <span className="rounded-md bg-primary/15 px-2 py-0.5 font-mono text-xs text-foreground ring-1 ring-primary/40">
                  {dict.experience.current}
               </span>
            )}
         </div>
         <div className="flex flex-col gap-4">
            <div>
               <h3 className="font-display text-lg font-semibold tracking-tight">{job_position}</h3>
               <p className="text-muted-foreground">{company}</p>
            </div>
            <ul className="flex list-disc flex-col gap-1.5 pl-5 leading-relaxed marker:text-muted-foreground">
               {descriptions.map((description) => (
                  <li key={description}>{description}</li>
               ))}
            </ul>
            {technologies.length > 0 && (
               <ul aria-label={format(dict.experience.techAria, { company })} className="flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                     <li
                        key={technology}
                        className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
                     >
                        {technology}
                     </li>
                  ))}
               </ul>
            )}
         </div>
      </div>
   )
}

interface IExperienceCard {
   experience: IExperience
   dict: Dictionary
}

export default ExperienceCard
