import { Link } from "@heroui/link";
import { Mail } from "lucide-react";
import { PresentationData } from "@/data/presentacion.data";
import GithubIcon from "@/components/icons/github-icon";
import type { Dictionary } from "@/i18n/dictionaries/types";

function Footer({ dict }: Readonly<{ dict: Dictionary }>) {
   const { email, last_name } = PresentationData;
   const year = new Date().getFullYear();

   return (
      <footer className="flex w-full justify-center border-t border-divider mt-auto bg-background/70 backdrop-blur-sm">
         <div className="flex w-full max-w-6xl px-5 sm:px-8 py-6 flex-col gap-4 items-center sm:flex-row sm:justify-between">
            <p className="text-sm text-default-500">© {year} {last_name}</p>
            <div className="flex gap-4">
               <Link
                  isExternal
                  href="https://github.com/kefer16"
                  aria-label={dict.footer.githubAria}
                  color="foreground"
               >
                  <GithubIcon size={20} />
               </Link>
               <Link
                  href={`mailto:${email}`}
                  aria-label={dict.footer.emailAria}
                  color="foreground"
               >
                  <Mail size={20} strokeWidth={2} />
               </Link>
            </div>
         </div>
      </footer>
   );
}

export default Footer;
