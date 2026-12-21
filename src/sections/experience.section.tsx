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
            title="Experiencia"
            description="Del soporte técnico al desarrollo de software."
        >
            <FadeIn>
                <ol className="flex flex-col divide-y divide-border">
                    {experiences.map((experience) => (
                        <li key={experience.id} className="py-8 first:pt-0 last:pb-0">
                            <ExperienceCard experience={experience} />
                        </li>
                    ))}
                </ol>
            </FadeIn>
        </Section>
    );
}

export default Experience
