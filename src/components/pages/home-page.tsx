import BackToTop from "@/components/back-to-top";
import Header from "@/components/header";
import About from "@/sections/about.section";
import Contact from "@/sections/contact.section";
import Experience from "@/sections/experience.section";
import Presentation from "@/sections/presentation.section";
import Project from "@/sections/projects.section";
import { SITE_URL } from "@/data/metadata.data";
import { PresentationData } from "@/data/presentacion.data";
import { Locale, localizedHref } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

// The whole home page for one language; app/(es)/page.tsx and
// app/(en)/en/page.tsx are thin wrappers that pick the locale.
function HomePage({ locale }: Readonly<{ locale: Locale }>) {
   const dict = getDictionary(locale);

   // schema.org Person markup, so search engines can tie the name, role,
   // photo and GitHub profile together as one entity. Email is left out on
   // purpose (it's the first thing scrapers harvest).
   const personJsonLd = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: PresentationData.last_name,
      alternateName: PresentationData.short_name,
      jobTitle: dict.profile.role,
      url: `${SITE_URL}${localizedHref(locale, "/")}`,
      inLanguage: locale,
      image: `${SITE_URL}${PresentationData.src_image}`,
      sameAs: ["https://github.com/kefer16", PresentationData.frontend_mentor],
      knowsAbout: PresentationData.stack,
      hasCredential: {
         "@type": "EducationalOccupationalCredential",
         name: PresentationData.certification.name,
         url: PresentationData.certification.url,
         recognizedBy: { "@type": "Organization", name: PresentationData.certification.issuer },
      },
   };

   return (
      <>
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
         />
         <Header />
         <Presentation dict={dict} />
         <Project dict={dict} />
         <Experience dict={dict} />
         <About dict={dict} />
         <Contact dict={dict} />
         <BackToTop />
      </>
   );
}

export default HomePage
