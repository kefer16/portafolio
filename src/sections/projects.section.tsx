import { ProjectData } from "@/data/projects.data";
import { IProject } from "@/types/project.interface";
import ProjectCard from "@/components/project-card";
import FadeIn from "@/components/motion/fade-in";
import Section from "@/components/section";
import type { Dictionary } from "@/i18n/dictionaries/types";

function Project({ dict }: Readonly<{ dict: Dictionary }>) {
    // The shared data (links, image, stack) plus this language's text.
    const projects: IProject[] = ProjectData.map((project) => ({ ...project, ...dict.projects.items[project.id] }));
    return (
        <Section
            id="projects"
            title={dict.projects.title}
            description={dict.projects.description}
        >
            <div className="flex flex-col gap-16 sm:gap-20">
                {projects.map((project, index) => (
                    <FadeIn key={project.id}>
                        <ProjectCard project={project} reverse={index % 2 === 1} dict={dict} />
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}

export default Project
