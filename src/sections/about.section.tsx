import FadeIn from "@/components/motion/fade-in";
import ImageLightbox from "@/components/image-lightbox";
import Section from "@/components/section";
import TechStack from "@/components/tech-stack";
import { ExperiencesData } from "@/data/experiencies.data";
import { PresentationData } from "@/data/presentacion.data";

function About() {
    const { about, education, frontend_mentor, certification, last_name } = PresentationData;
    // The oldest entry in the experience data, so this stays accurate when
    // a newer job is added at the top of the list.
    const since = ExperiencesData[ExperiencesData.length - 1]?.time.match(/\d{4}/)?.[0];

    const facts: { label: string; value: string; href?: string }[] = [
        { label: "Formación", value: education },
        ...(since ? [{ label: "En tecnología desde", value: since }] : []),
        { label: "Enfoque", value: "Frontend y backend" },
        { label: "Diseño", value: "Conocimientos en diseño de interfaces" },
        { label: "Certificación", value: `${certification.name} · ${certification.issuer}` },
        { label: "Frontend Mentor", value: "@kefer16", href: frontend_mentor },
    ];

    return (
        <Section id="about" title="Sobre mí">
            <div className="flex flex-col gap-14">
                <FadeIn className="flex flex-col gap-8">
                    <p className="max-w-prose text-lg leading-relaxed">{about}</p>
                    <dl className="grid gap-6 border-t border-border pt-6 sm:grid-cols-3 sm:gap-x-8">
                        {facts.map((fact) => (
                            <div key={fact.label} className="flex flex-col gap-1">
                                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{fact.label}</dt>
                                <dd className="font-medium">
                                    {fact.href ? (
                                        <a
                                            href={fact.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={`${fact.label}: ${fact.value} (se abre en una pestaña nueva)`}
                                            className="underline decoration-border decoration-2 underline-offset-4 transition-colors hover:decoration-primary"
                                        >
                                            {fact.value}
                                        </a>
                                    ) : (
                                        fact.value
                                    )}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </FadeIn>
                <FadeIn>
                    <figure className="flex max-w-lg flex-col gap-3">
                        <ImageLightbox
                            src={certification.image}
                            alt={`Certificado de ${certification.issuer}: ${certification.name}, a nombre de ${last_name}, emitido el ${certification.date}`}
                            width={1100}
                            height={737}
                        />
                        <figcaption className="text-sm text-muted-foreground">
                            Obtenido el {certification.date}.{" "}
                            <a
                                href={certification.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-border decoration-2 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary"
                            >
                                Verificar en {certification.issuer}
                            </a>
                        </figcaption>
                    </figure>
                </FadeIn>
                <FadeIn className="flex flex-col gap-4">
                    <h3 className="font-display text-lg font-semibold tracking-tight">Stack</h3>
                    <TechStack />
                </FadeIn>
            </div>
        </Section>
    );
}

export default About
