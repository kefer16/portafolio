import { Mail } from "lucide-react";
import GithubIcon from "@/components/icons/github-icon";
import CopyEmailButton from "@/components/copy-email-button";
import FadeIn from "@/components/motion/fade-in";
import LinkButton from "@/components/link-button";
import Section from "@/components/section";
import { PresentationData } from "@/data/presentacion.data";

function Contact() {
   const { email } = PresentationData;

   return (
      <Section
         id="contact"
         eyebrow="Contacto"
         title="¿Trabajamos juntos?"
         description="Si tienes una oferta, un proyecto o simplemente quieres saludar, escríbeme."
      >
         <FadeIn>
            <div className="flex flex-col gap-8 rounded-3xl border border-border bg-card/60 p-8 backdrop-blur-sm sm:p-12 lg:flex-row lg:items-center lg:justify-between">
               <div className="flex flex-col gap-2">
                  <span className="text-sm text-muted-foreground">Escríbeme a</span>
                  <a
                     href={`mailto:${email}`}
                     className="break-all text-xl font-semibold tracking-tight underline-offset-4 hover:underline sm:text-2xl"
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
               </div>
            </div>
         </FadeIn>
      </Section>
   );
}

export default Contact
