import { ExternalLink, Mail } from "lucide-react";
import GithubIcon from "@/components/icons/github-icon";
import CopyEmailButton from "@/components/copy-email-button";
import FadeIn from "@/components/motion/fade-in";
import LinkButton from "@/components/link-button";
import Section from "@/components/section";
import { PresentationData } from "@/data/presentacion.data";

function Contact() {
   const { email, frontend_mentor } = PresentationData;

   return (
      <Section id="contact" title="Contacto">
         <FadeIn className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
               <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
                  ¿Tienes una oferta o un proyecto en mente? Escríbeme.
               </p>
               <a
                  href={`mailto:${email}`}
                  className="w-fit break-all font-display text-2xl font-semibold tracking-tight underline decoration-border decoration-2 underline-offset-8 transition-colors hover:decoration-primary sm:text-3xl"
               >
                  {email}
               </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
               <LinkButton
                  href={`mailto:${email}`}
                  color="primary"
                  size="lg"
                  startContent={<Mail size={18} color="#fff" />}
               >
                  Enviar correo
               </LinkButton>
               <CopyEmailButton email={email} />
               <LinkButton
                  href="https://github.com/kefer16"
                  external
                  variant="light"
                  size="lg"
                  startContent={<GithubIcon size={18} />}
                  aria-label="GitHub de Kevin Morales (se abre en una pestaña nueva)"
               >
                  GitHub
               </LinkButton>
               <LinkButton
                  href={frontend_mentor}
                  external
                  variant="light"
                  size="lg"
                  endContent={<ExternalLink size={16} />}
                  aria-label="Perfil de Frontend Mentor (se abre en una pestaña nueva)"
               >
                  Frontend Mentor
               </LinkButton>
            </div>
         </FadeIn>
      </Section>
   );
}

export default Contact
