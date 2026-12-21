import { ProjectData } from "@/data/projects.data";
import { IProject } from "@/types/project.interface";
import ProjectCard from "@/components/project-card";
import FadeIn from "@/components/motion/fade-in";
import Section from "@/components/section";

function Project() {
    const projects: IProject[] = ProjectData;
    return (
        <Section
            id="projects"
            title="Proyectos"
            description="Una selección de lo que he construido. Los proyectos sin enlace no tienen demo pública."
        >
            <div className="flex flex-col gap-16 sm:gap-20">
                {projects.map((project, index) => (
                    <FadeIn key={project.id}>
                        <ProjectCard project={project} reverse={index % 2 === 1} />
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}

export default Project
