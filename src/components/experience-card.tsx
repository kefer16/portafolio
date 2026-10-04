import { IExperience } from "@/types/experience.interface"

// One timeline entry. The dot sits on the section's left rule (the <ol>
// border), filled with the theme color for the current job and muted for
// past ones, so "where am I now" reads at a glance.
function ExperienceCard({ experience }: IExperienceCard) {
   const { job_position, company, time, descriptions, technologies } = experience;
   const isCurrent = /actualidad/i.test(time);

   return (
      <div className="group relative rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm transition duration-300 hover:border-primary/50">
         <span
            aria-hidden="true"
            className={`absolute -left-[39px] top-8 size-3 rounded-full border-2 border-background sm:-left-[47px] ${isCurrent ? "bg-primary" : "bg-muted-foreground/60"}`}
         />
         <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
            <div className="flex flex-col gap-0.5">
               <h3 className="text-xl font-semibold tracking-tight">{job_position}</h3>
               <p className="text-base font-medium text-muted-foreground">{company}</p>
            </div>
            <div className="flex items-center gap-2">
               {isCurrent && (
                  <span className="rounded-full border border-primary/50 bg-primary/15 px-2.5 py-0.5 text-xs font-medium">
                     Actual
                  </span>
               )}
               <time className="text-sm text-muted-foreground">{time}</time>
            </div>
         </div>
         <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sm leading-relaxed marker:text-muted-foreground sm:text-base">
            {descriptions.map((description) => (
               <li key={description}>{description}</li>
            ))}
         </ul>
         {technologies.length > 0 && (
            <ul aria-label={`Tecnologías en ${company}`} className="mt-5 flex flex-wrap gap-2">
               {technologies.map((technology) => (
                  <li
                     key={technology}
                     className="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                     {technology}
                  </li>
               ))}
            </ul>
         )}
      </div>
   )
}

interface IExperienceCard {
   experience: IExperience
}

export default ExperienceCard
