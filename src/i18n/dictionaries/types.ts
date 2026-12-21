import type { Locale } from "@/i18n/config";

export interface ProjectText {
   title: string;
   category: string;
   alt: string;
   highlights: string[];
}

export interface ExperienceText {
   job_position: string;
   time: string;
   descriptions: string[];
}

// Everything the site says, per language. Plain strings only (placeholders
// like "{title}" are filled by format()), so a whole dictionary can cross
// the server/client boundary. Data that is the same in every language
// (links, images, technologies, company names) stays in src/data.
export interface Dictionary {
   locale: Locale;
   // BCP 47 tag for og:locale, e.g. "es_PE".
   ogLocale: string;
   meta: {
      title: string;
      description: string;
      socialImage: { url: string; alt: string };
      playlistTitle: string;
      playlistDescription: string;
   };
   a11y: {
      skipToContent: string;
      goToTop: string;
      openMenu: string;
      closeMenu: string;
      themeToLight: string;
      themeToDark: string;
      backToTop: string;
      enlargeImage: string; // {alt}
      closeImage: string;
   };
   // Describes the OTHER language: what the switcher offers.
   switcher: { code: string; label: string; lang: string };
   nav: { projects: string; experience: string; about: string; contact: string };
   hero: {
      sectionLabel: string;
      greeting: string;
      viewProjects: string;
      downloadCv: string;
      cvHref: string;
      mainStack: string;
      githubAria: string;
      emailAria: string;
      photoAlt: string; // {name}
   };
   profile: { role: string; education: string; presentation: string; about: string };
   projects: {
      title: string;
      description: string;
      viewDemo: string;
      code: string;
      demoAria: string; // {title}
      codeAria: string; // {title}
      techAria: string; // {title}
      items: Record<number, ProjectText>;
   };
   experience: {
      title: string;
      description: string;
      current: string;
      techAria: string; // {company}
      items: Record<string, ExperienceText>;
   };
   about: {
      title: string;
      facts: {
         education: string;
         since: string;
         focus: string;
         focusValue: string;
         design: string;
         designValue: string;
         certification: string;
         frontendMentor: string;
         newTabAria: string; // {label} {value}
      };
      certificate: {
         date: string;
         earned: string; // {date}
         verify: string; // {issuer}
         alt: string; // {issuer} {name} {holder} {date}
      };
      stackHeading: string;
      techMain: string;
      techAll: string;
      groups: { languages: string; databases: string; markup: string; utilities: string; frameworks: string };
   };
   contact: {
      title: string;
      text: string;
      send: string;
      copy: string;
      copied: string;
      copiedAnnouncement: string;
      githubAria: string;
      frontendMentorAria: string;
   };
   footer: { githubAria: string; emailAria: string };
   playlist: { title: string; tagline: string; open: string; back: string; loading: string; embedTitle: string; view: string; coverAlt: string; loadPlayer: string; loadHint: string };
   notFound: { title: string; back: string };
}
