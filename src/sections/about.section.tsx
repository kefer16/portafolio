import FadeIn from "@/components/motion/fade-in";
import ImageLightbox from "@/components/image-lightbox";
import PlaylistPlayerCard from "@/components/playlist-player-card";
import Section from "@/components/section";
import TechStack from "@/components/tech-stack";
import { ExperiencesData } from "@/data/experiencies.data";
import { PresentationData } from "@/data/presentacion.data";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/types";

function About({ dict }: Readonly<{ dict: Dictionary }>) {
    const { frontend_mentor, certification, last_name } = PresentationData;
    const { facts: factText, certificate } = dict.about;
    // The oldest job in the data, so this stays accurate when a newer one is
    // added at the top of the list.
    const since = Math.min(...ExperiencesData.map((experience) => experience.startYear));

    const facts: { label: string; value: string; href?: string }[] = [
        { label: factText.education, value: dict.profile.education },
        { label: factText.since, value: String(since) },
        { label: factText.focus, value: factText.focusValue },
        { label: factText.design, value: factText.designValue },
        { label: factText.certification, value: `${certification.name} · ${certification.issuer}` },
        { label: factText.frontendMentor, value: "@kefer16", href: frontend_mentor },
    ];

    return (
        <Section id="about" title={dict.about.title}>
            <div className="flex flex-col gap-14">
                <FadeIn className="flex flex-col gap-8">
                    <p className="max-w-prose text-lg leading-relaxed">{dict.profile.about}</p>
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
                                            aria-label={format(factText.newTabAria, { label: fact.label, value: fact.value })}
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
                            alt={format(certificate.alt, {
                                issuer: certification.issuer,
                                name: certification.name,
                                holder: last_name,
                                date: certificate.date,
                            })}
                            width={1100}
                            height={737}
                        />
                        <figcaption className="text-sm text-muted-foreground">
                            {format(certificate.earned, { date: certificate.date })}{" "}
                            <a
                                href={certification.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-border decoration-2 underline-offset-4 transition-colors hover:text-foreground hover:decoration-primary"
                            >
                                {format(certificate.verify, { issuer: certification.issuer })}
                            </a>
                        </figcaption>
                    </figure>
                </FadeIn>
                <FadeIn className="flex flex-col gap-4">
                    <h3 className="font-display text-lg font-semibold tracking-tight">{dict.about.stackHeading}</h3>
                    <TechStack dict={dict} />
                </FadeIn>
                <FadeIn className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                        <h3 className="font-display text-lg font-semibold tracking-tight">{dict.playlist.title}</h3>
                        <p className="text-sm text-muted-foreground">{dict.playlist.tagline}</p>
                    </div>
                    <PlaylistPlayerCard dict={dict} />
                </FadeIn>
            </div>
        </Section>
    );
}

export default About
