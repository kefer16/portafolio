import type { Metadata } from "next";
import BackToTop from "@/components/back-to-top";
import Header from "@/components/header";
import About from "@/sections/about.section";
import Contact from "@/sections/contact.section";
import Experience from "@/sections/experience.section";
import Presentation from "@/sections/presentation.section";
import Project from "@/sections/projects.section";
import { SITE_URL, buildPageMetadata } from "@/data/metadata.data";
import { PresentationData } from "@/data/presentacion.data";

export const metadata: Metadata = buildPageMetadata({ path: "/" });

// schema.org Person markup, so search engines can tie the name, role, photo
// and GitHub profile together as one entity. Email is left out on purpose
// (it's the first thing scrapers harvest).
const personJsonLd = {
   "@context": "https://schema.org",
   "@type": "Person",
   name: PresentationData.last_name,
   alternateName: PresentationData.short_name,
   jobTitle: PresentationData.role,
   url: SITE_URL,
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

function Home() {
   return (
      <>
         <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
         />
         <Header />
         <Presentation />
         <Project />
         <Experience />
         <About />
         <Contact />
         <BackToTop />
      </>
   );
}

export default Home
