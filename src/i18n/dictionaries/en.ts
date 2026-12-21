import type { Dictionary } from "./types";

export const en: Dictionary = {
   locale: "en",
   ogLocale: "en_US",
   meta: {
      title: "Kevin Morales | Software Developer",
      description:
         "Software developer with over three years of experience in web and desktop applications. Projects and stack: React, TypeScript, Angular and NestJS.",
      socialImage: { url: "/home-en.png", alt: "Preview of Kevin Morales's portfolio" },
      playlistTitle: "Playlist",
      playlistDescription: "My Apple Music playlist.",
   },
   a11y: {
      skipToContent: "Skip to content",
      goToTop: "Go to top",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      themeToLight: "Switch to light mode",
      themeToDark: "Switch to dark mode",
      backToTop: "Back to top",
      enlargeImage: "Enlarge image: {alt}",
      closeImage: "Close image",
   },
   switcher: { code: "ES", label: "Cambiar a español", lang: "es" },
   nav: { projects: "Projects", experience: "Experience", about: "About", contact: "Contact" },
   hero: {
      sectionLabel: "Introduction",
      greeting: "Hi, I'm",
      viewProjects: "View projects",
      downloadCv: "Download CV",
      // TODO(contenido): this is still the Spanish CV. Add an English one
      // (e.g. /cv/cv-2026-web-en.pdf) and point this at it.
      cvHref: "/cv/cv-2026-web.pdf",
      mainStack: "Main stack",
      githubAria: "Kevin Morales's GitHub profile (opens in a new tab)",
      emailAria: "Email Kevin Morales",
      photoAlt: "photo of {name}",
   },
   profile: {
      role: "Software developer",
      education: "Computer Science and IT Technician",
      presentation:
         "Over three years developing, maintaining and optimizing web and desktop applications. I build robust, scalable and sustainable solutions, with frontend and backend experience, and I bring AI into my development workflow.",
      about:
         "A software development professional with over three years of experience developing, maintaining and optimizing web and desktop applications. Specialized in building robust, scalable and sustainable solutions, with experience in frontend and backend technologies.",
   },
   projects: {
      title: "Projects",
      description: "A selection of what I've built. Projects without a link don't have a public demo.",
      viewDemo: "View demo",
      code: "Code",
      demoAria: "View {title} demo (opens in a new tab)",
      codeAria: "{title} source code on GitHub (opens in a new tab)",
      techAria: "{title} technologies",
      items: {
         4: {
            title: "Pulso",
            category: "Mac app · Built with AI",
            alt: "Screenshot of the Pulso website, a music visualizer for Mac",
            highlights: [
               "Music visualizer for Mac: it turns what's playing into visuals that move with every beat and adapt to each song's genre.",
               "Built with AI assistance. Includes its landing site in Spanish and English, with the app download.",
            ],
         },
         1: {
            title: "Country Finder",
            category: "Frontend · Frontend Mentor challenge",
            alt: "Screenshot of the country finder",
            highlights: [
               "Search for countries by region.",
               "Shows each country's key information using data from the REST Countries API, consumed with Axios.",
            ],
         },
         2: {
            title: "Vas",
            category: "Mobile app and REST API",
            alt: "Screenshot of the Vas mobile app",
            highlights: [
               "Mobile app for project management, built with React Native and Expo.",
               "Custom REST API in NestJS, documented with Swagger and connected to an MSSQL database.",
            ],
         },
         3: {
            title: "Gamertec",
            category: "E-commerce · Frontend",
            alt: "Screenshot of the Gamertec store",
            highlights: [
               "Shopping cart for tech products.",
               "Admin panel.",
               "Payments integrated with Mercado Pago.",
            ],
         },
      },
   },
   experience: {
      title: "Experience",
      description: "From technical support to software development.",
      current: "Current",
      techAria: "Technologies at {company}",
      items: {
         "1": {
            job_position: "Development Assistant",
            time: "November 2022 – Present",
            descriptions: [
               "I develop and maintain desktop systems in C# and Visual Basic on MSSQL databases.",
               "I build web interfaces with Angular and TypeScript.",
            ],
         },
         "2": {
            job_position: "Junior Developer",
            time: "January 2022 – September 2022",
            descriptions: [
               "Developed REST APIs for electronic invoicing with SUNAT.",
               "Designed the forms of Nisira ERP, the desktop system, and the stored procedures that connect it to the database.",
               "Resolved incidents reported by ERP users.",
            ],
         },
         "3": {
            job_position: "Systems",
            time: "December 2020 – June 2021",
            descriptions: [
               "Developed in C# the forms of the Husat Ventas desktop system.",
               "Wrote MSSQL stored procedures to integrate the system with its database.",
               "Provided user support for system incidents.",
            ],
         },
         "4": {
            job_position: "Technical Support",
            time: "January 2019 – March 2020",
            descriptions: [
               "Performed preventive and corrective hardware maintenance on computers.",
               "Installed and configured software for companies.",
               "Managed warranties directly with the equipment manufacturers.",
            ],
         },
      },
   },
   about: {
      title: "About me",
      facts: {
         education: "Education",
         since: "In tech since",
         focus: "Focus",
         focusValue: "Frontend and backend",
         design: "Design",
         designValue: "Knowledge of interface design",
         certification: "Certification",
         frontendMentor: "Frontend Mentor",
         newTabAria: "{label}: {value} (opens in a new tab)",
      },
      certificate: {
         date: "March 31, 2024",
         earned: "Earned on {date}.",
         verify: "Verify on {issuer}",
         alt: "{issuer} certificate: {name}, issued to {holder} on {date}",
      },
      stackHeading: "Stack",
      techMain: "Main stack",
      techAll: "All technologies",
      groups: {
         languages: "Languages",
         databases: "Databases",
         markup: "Markup & design",
         utilities: "Utilities",
         frameworks: "Frameworks",
      },
   },
   contact: {
      title: "Contact",
      text: "Have an opportunity or a project in mind? Get in touch.",
      send: "Send email",
      copy: "Copy email",
      copied: "Copied",
      copiedAnnouncement: "Email copied to clipboard",
      githubAria: "Kevin Morales's GitHub profile (opens in a new tab)",
      frontendMentorAria: "Frontend Mentor profile (opens in a new tab)",
   },
   footer: { githubAria: "Kevin Morales's GitHub", emailAria: "Email Kevin Morales" },
   playlist: {
      title: "Playlist",
      tagline: "A bit of everything...",
      open: "Open in Apple Music",
      back: "Back to portfolio",
      loading: "Loading Apple Music playlist...",
      embedTitle: "Kevin Morales's playlist on Apple Music",
      view: "View playlist",
      loadPlayer: "Load player",
      loadHint: "Loads the Apple Music player and can take a few seconds.",
      coverAlt: "Cover of the Top Kefer playlist: a puppy sitting on a bus, drinking a soda with earphones",
   },
   notFound: { title: "This page could not be found", back: "Back to home" },
};
