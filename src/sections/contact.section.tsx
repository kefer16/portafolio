import { ExternalLink, Mail } from "lucide-react";
import GithubIcon from "@/components/icons/github-icon";
import CopyEmailButton from "@/components/copy-email-button";
import FadeIn from "@/components/motion/fade-in";
import LinkButton from "@/components/link-button";
import Section from "@/components/section";
import { PresentationData } from "@/data/presentacion.data";
import type { Dictionary } from "@/i18n/dictionaries/types";

function Contact({ dict }: Readonly<{ dict: Dictionary }>) {
   const { email, frontend_mentor } = PresentationData;
   const { contact } = dict;

   return (
      <Section id="contact" title={contact.title}>
         <FadeIn className="flex flex-col gap-8">
            <div className="flex flex-col gap-3">
               <p className="max-w-prose text-lg leading-relaxed text-muted-foreground">
                  {contact.text}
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
                  {contact.send}
               </LinkButton>
               <CopyEmailButton email={email} />
               <LinkButton
                  href="https://github.com/kefer16"
                  external
                  variant="light"
                  size="lg"
                  startContent={<GithubIcon size={18} />}
                  aria-label={contact.githubAria}
               >
                  GitHub
               </LinkButton>
               <LinkButton
                  href={frontend_mentor}
                  external
                  variant="light"
                  size="lg"
                  endContent={<ExternalLink size={16} />}
                  aria-label={contact.frontendMentorAria}
               >
                  Frontend Mentor
               </LinkButton>
            </div>
         </FadeIn>
      </Section>
   );
}

export default Contact
