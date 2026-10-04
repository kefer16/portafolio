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
            eyebrow="Portafolio"
            title="Proyectos destacados"
            description="Algunos de los proyectos en los que he trabajado, con su stack y el enlace a la demo cuando está disponible."
        >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {projects.map((project, index) => (
                    <FadeIn key={project.id} className="h-full" delay={(index % 2) * 0.1}>
                        <ProjectCard project={project} />
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}

export default Project
