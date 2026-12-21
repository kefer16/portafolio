import FadeIn from "@/components/motion/fade-in";
import SkillCard from "@/components/skill-card";
import { PresentationData } from "@/data/presentacion.data";
import { TecnologyData } from "@/data/technologies.data";
import { ISkill } from "@/types/technology.interface";
import type { Dictionary } from "@/i18n/dictionaries/types";

const GROUPS: { key: keyof Dictionary["about"]["groups"]; skills: ISkill[]; wide?: boolean }[] = [
   { key: "languages", skills: TecnologyData.programming_languages },
   { key: "databases", skills: TecnologyData.database_manager },
   { key: "markup", skills: TecnologyData.layout_and_design },
   { key: "utilities", skills: TecnologyData.utilities },
   { key: "frameworks", skills: TecnologyData.frameworks, wide: true },
];

// The main stack (the same list the hero shows) comes straight from the
// presentation data, looked up in the full technology list for its icon, so
// the two can't drift apart.
const ALL_SKILLS = Object.values(TecnologyData).flat() as ISkill[];
const FEATURED = PresentationData.stack
   .map((name) => ALL_SKILLS.find((skill) => skill.name === name))
   .filter((skill): skill is ISkill => Boolean(skill));

// Two levels: the main stack as large icon tiles, then everything else
// grouped into cards. The group order keeps the grid free of orphans: 3
// columns -> 3 + (1 + 2 wide), 2 columns -> 2 + 2 + 1 wide.
function TechStack({ dict }: Readonly<{ dict: Dictionary }>) {
   const { techMain, techAll, groups } = dict.about;
   return (
      <div className="flex flex-col gap-10">
         <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{techMain}</h4>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
               {FEATURED.map((skill, index) => (
                  <li key={skill.name}>
                     <FadeIn delay={index * 0.06} duration={0.35} className="h-full">
                        <div className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-border bg-card/50 p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-primary/50">
                           <span className="flex size-14 items-center justify-center rounded-xl bg-white/90 p-3 shadow-sm">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img src={skill.src} alt="" width={32} height={32} loading="lazy" decoding="async" className="size-full object-contain" />
                           </span>
                           <span className="font-display text-base font-semibold tracking-tight">{skill.name}</span>
                        </div>
                     </FadeIn>
                  </li>
               ))}
            </ul>
         </div>

         <div className="flex flex-col gap-4">
            <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{techAll}</h4>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
               {GROUPS.map((group) => (
                  <FadeIn key={group.key} className={group.wide ? "md:col-span-2" : ""}>
                     <section
                        aria-label={groups[group.key]}
                        className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card/50 p-5"
                     >
                        <header className="flex items-baseline justify-between gap-3">
                           <h5 className="font-display text-base font-semibold tracking-tight">{groups[group.key]}</h5>
                           <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
                              {String(group.skills.length).padStart(2, "0")}
                           </span>
                        </header>
                        <ul className="flex flex-wrap gap-2">
                           {group.skills.map((skill) => (
                              <SkillCard key={skill.name} skill={skill} />
                           ))}
                        </ul>
                     </section>
                  </FadeIn>
               ))}
            </div>
         </div>
      </div>
   );
}

export default TechStack
