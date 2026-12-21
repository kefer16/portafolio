import type { Dictionary } from "./types";

export const es: Dictionary = {
   locale: "es",
   ogLocale: "es_PE",
   meta: {
      title: "Kevin Morales | Desarrollador de software",
      description:
         "Desarrollador de software con más de tres años de experiencia en aplicaciones web y de escritorio. Proyectos y stack: React, TypeScript, Angular y NestJS.",
      socialImage: { url: "/home.png", alt: "Vista previa del portafolio de Kevin Morales" },
      playlistTitle: "Playlist",
      playlistDescription: "Mi playlist en Apple Music.",
   },
   a11y: {
      skipToContent: "Saltar al contenido",
      goToTop: "Ir al inicio",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      themeToLight: "Cambiar a modo claro",
      themeToDark: "Cambiar a modo oscuro",
      backToTop: "Volver arriba",
      enlargeImage: "Ampliar imagen: {alt}",
      closeImage: "Cerrar imagen",
   },
   switcher: { code: "EN", label: "Switch to English", lang: "en" },
   nav: { projects: "Proyectos", experience: "Experiencia", about: "Sobre mí", contact: "Contacto" },
   hero: {
      sectionLabel: "Presentación",
      greeting: "Hola, soy",
      viewProjects: "Ver proyectos",
      downloadCv: "Descargar CV",
      cvHref: "/cv/cv-2027-web-es.pdf",
      mainStack: "Stack principal",
      githubAria: "GitHub de Kevin Morales (se abre en una pestaña nueva)",
      emailAria: "Enviar correo a Kevin Morales",
      photoAlt: "foto de {name}",
   },
   profile: {
      role: "Desarrollador de software",
      education: "Técnico en Computación e Informática",
      presentation:
         "Más de tres años desarrollando, manteniendo y optimizando aplicaciones web y de escritorio. Construyo soluciones robustas, escalables y sostenibles, con experiencia en frontend y backend, e integro la IA en mi flujo de desarrollo.",
      about:
         "Un profesional en desarrollo de software con más de tres años de experiencia en el desarrollo, mantenimiento y optimización de aplicaciones web y de escritorio. Especializado en la implementación de soluciones robustas, escalables y sostenibles, con experiencia en tecnologías de frontend y backend.",
   },
   projects: {
      title: "Proyectos",
      description: "Una selección de lo que he construido. Los proyectos sin enlace no tienen demo pública.",
      viewDemo: "Ver demo",
      code: "Código",
      demoAria: "Ver demo de {title} (se abre en una pestaña nueva)",
      codeAria: "Código de {title} en GitHub (se abre en una pestaña nueva)",
      techAria: "Tecnologías de {title}",
      items: {
         4: {
            title: "Pulso",
            // TODO(contenido): the tags are what the site itself reveals (it's
            // built with Astro, hosted on Railway). Add the stack of the Mac
            // app if you want it listed too (projects.data.tsx).
            category: "App para Mac · Hecho con IA",
            alt: "Captura del sitio de Pulso, visualizador de música para Mac",
            highlights: [
               "Visualizador de música para Mac: convierte lo que suena en imágenes que se mueven con cada golpe y se adaptan al género de cada canción.",
               "Desarrollado con apoyo de IA. Incluye su sitio de presentación en español e inglés, con la descarga de la app.",
            ],
         },
         1: {
            title: "Buscador de Países",
            // TODO(contenido): "Reto de Frontend Mentor" is inferred from the
            // demo's URL (apicountries-frontmentor...). Confirm it, or change
            // the label.
            category: "Frontend · Reto de Frontend Mentor",
            alt: "Captura del buscador de países",
            highlights: [
               "Búsqueda de países por región.",
               "Muestra la información esencial de cada país con datos de la API de REST Countries, consumida con Axios.",
            ],
         },
         2: {
            title: "Vas",
            category: "App móvil y API REST",
            alt: "Captura de la aplicación móvil Vas",
            highlights: [
               "App móvil para la gestión de proyectos, hecha con React Native y Expo.",
               "API REST propia en NestJS, documentada con Swagger y conectada a una base de datos MSSQL.",
            ],
         },
         3: {
            title: "Gamertec",
            category: "E-commerce · Frontend",
            alt: "Captura de la tienda Gamertec",
            highlights: [
               "Carrito de compras de productos tecnológicos.",
               "Panel de administración.",
               "Pagos integrados con Mercado Pago.",
            ],
         },
      },
   },
   experience: {
      title: "Experiencia",
      description: "Del soporte técnico al desarrollo de software.",
      current: "Actual",
      techAria: "Tecnologías en {company}",
      items: {
         "1": {
            job_position: "Asistente de Desarrollo",
            time: "noviembre 2022 – Actualidad",
            descriptions: [
               // TODO(contenido): provisional - inferred from the stack listed
               // for this role. Confirm it, and add concrete results (what you
               // built or improved, with numbers where you have them).
               "Desarrollo y mantengo sistemas de escritorio en C# y Visual Basic sobre bases de datos MSSQL.",
               "Construyo interfaces web con Angular y TypeScript.",
            ],
         },
         "2": {
            job_position: "Auxiliar de Desarrollo",
            time: "enero 2022 – septiembre 2022",
            descriptions: [
               "Desarrollé APIs REST para la facturación electrónica con SUNAT.",
               "Diseñé los formularios de Nisira ERP, el sistema de escritorio, y los procedimientos almacenados que lo conectan con la base de datos.",
               "Resolví incidencias reportadas por los usuarios del ERP.",
            ],
         },
         "3": {
            job_position: "Sistemas",
            time: "diciembre 2020 – junio 2021",
            descriptions: [
               "Desarrollé en C# los formularios del sistema de escritorio Husat Ventas.",
               "Escribí procedimientos almacenados en MSSQL para integrar el sistema con su base de datos.",
               "Brindé soporte a los usuarios ante incidencias del sistema.",
            ],
         },
         "4": {
            job_position: "Soporte Técnico",
            time: "enero 2019 – marzo 2020",
            descriptions: [
               "Realicé mantenimiento preventivo y correctivo de hardware a equipos de cómputo.",
               "Instalé y configuré software para empresas.",
               "Gestioné garantías directamente con los fabricantes de los equipos.",
            ],
         },
      },
   },
   about: {
      title: "Sobre mí",
      facts: {
         education: "Formación",
         since: "En tecnología desde",
         focus: "Enfoque",
         focusValue: "Frontend y backend",
         design: "Diseño",
         designValue: "Conocimientos en diseño de interfaces",
         certification: "Certificación",
         frontendMentor: "Frontend Mentor",
         newTabAria: "{label}: {value} (se abre en una pestaña nueva)",
      },
      certificate: {
         date: "31 de marzo de 2024",
         earned: "Obtenido el {date}.",
         verify: "Verificar en {issuer}",
         alt: "Certificado de {issuer}: {name}, a nombre de {holder}, emitido el {date}",
      },
      stackHeading: "Stack",
      techMain: "Stack principal",
      techAll: "Todas las tecnologías",
      groups: {
         languages: "Lenguajes",
         databases: "Bases de datos",
         markup: "Marcado y diseño",
         utilities: "Utilidades",
         frameworks: "Frameworks",
      },
   },
   contact: {
      title: "Contacto",
      text: "¿Tienes una oferta o un proyecto en mente? Escríbeme.",
      send: "Enviar correo",
      copy: "Copiar correo",
      copied: "Copiado",
      copiedAnnouncement: "Correo copiado al portapapeles",
      githubAria: "GitHub de Kevin Morales (se abre en una pestaña nueva)",
      frontendMentorAria: "Perfil de Frontend Mentor (se abre en una pestaña nueva)",
   },
   footer: { githubAria: "GitHub de Kevin Morales", emailAria: "Enviar correo a Kevin Morales" },
   playlist: {
      title: "Playlist",
      tagline: "De todo un poco...",
      open: "Abrir en Apple Music",
      back: "Volver al portafolio",
      loading: "Cargando playlist de Apple Music...",
      embedTitle: "Playlist de Kevin Morales en Apple Music",
      view: "Ver playlist",
      loadPlayer: "Cargar reproductor",
      loadHint: "Carga el reproductor de Apple Music y puede tardar unos segundos.",
      coverAlt: "Portada de la playlist Top Kefer: un cachorro sentado en un bus tomando un refresco con audífonos",
   },
   notFound: { title: "Esta página no se pudo encontrar", back: "Regresar a principal" },
};
