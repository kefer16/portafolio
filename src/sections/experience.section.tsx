import { ExperiencesData } from "@/data/experiencies.data";
import { IExperience } from "@/types/experience.interface";
import ExperienceCard from "@/components/experience-card";
import FadeIn from "@/components/motion/fade-in";
import Section from "@/components/section";

function Experience() {
    const experiences: IExperience[] = ExperiencesData;
    return (
        <Section
            id="experience"
            eyebrow="Trayectoria"
            title="Experiencia profesional"
            description="Mi recorrido, del soporte técnico al desarrollo de software."
        >
            <ol className="relative ml-1.5 flex flex-col gap-6 border-l border-border pl-8 sm:pl-10">
                {experiences.map((experience) => (
                    <li key={experience.id}>
                        <FadeIn direction="left">
                            <ExperienceCard experience={experience} />
                        </FadeIn>
                    </li>
                ))}
            </ol>
        </Section>
    );
}

export default Experience
