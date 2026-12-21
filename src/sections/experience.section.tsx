import { ExperiencesData } from "@/data/experiencies.data";
import { IExperience } from "@/types/experience.interface";
import ExperienceCard from "@/components/experience-card";
import FadeIn from "@/components/motion/fade-in";
import Section from "@/components/section";
import type { Dictionary } from "@/i18n/dictionaries/types";

function Experience({ dict }: Readonly<{ dict: Dictionary }>) {
    // The shared data (company, stack) plus this language's text.
    const experiences: IExperience[] = ExperiencesData.map((experience) => ({
        ...experience,
        ...dict.experience.items[experience.id],
    }));
    return (
        <Section
            id="experience"
            title={dict.experience.title}
            description={dict.experience.description}
        >
            <FadeIn>
                <ol className="flex flex-col divide-y divide-border">
                    {experiences.map((experience) => (
                        <li key={experience.id} className="py-8 first:pt-0 last:pb-0">
                            <ExperienceCard experience={experience} dict={dict} />
                        </li>
                    ))}
                </ol>
            </FadeIn>
        </Section>
    );
}

export default Experience
