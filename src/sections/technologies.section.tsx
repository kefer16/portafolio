import SkillCard from "@/components/skill-card";
import Section from "@/components/section";
import { TecnologyData } from "@/data/technologies.data";
import FadeIn from "@/components/motion/fade-in";
import { ISkill } from "@/types/technology.interface";

interface TechGroupProps {
    title: string;
    skills: ISkill[];
    className?: string;
}

function TechGroup({ title, skills, className }: TechGroupProps) {
    return (
        <FadeIn className={className}>
            <div className="h-full rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{title}</h3>
                <ul className="flex flex-wrap gap-3">
                    {skills.map((skill) => (
                        <SkillCard key={skill.name} skill={skill} />
                    ))}
                </ul>
            </div>
        </FadeIn>
    );
}

// DOM order is chosen so the grid fills cleanly without orphans: 2 columns
// (L|M, BD|U, F spanning both) and 3 columns (L|M|BD, U|F spanning two).
function Technologies() {
    const technologies = TecnologyData;
    return (
        <Section
            id="technologies"
            eyebrow="Stack"
            title="Tecnologías con las que trabajo"
            description="Lenguajes, frameworks y herramientas, agrupados por área."
        >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <TechGroup title="Lenguajes de programación" skills={technologies.programming_languages} />
                <TechGroup title="Marcado y diseño" skills={technologies.layout_and_design} />
                <TechGroup title="Gestores de bases de datos" skills={technologies.database_manager} />
                <TechGroup title="Utilidades" skills={technologies.utilities} />
                <TechGroup title="Frameworks" skills={technologies.frameworks} className="md:col-span-2" />
            </div>
        </Section>
    );
}

export default Technologies
