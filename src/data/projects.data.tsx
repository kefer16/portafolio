import { IProject } from "@/types/project.interface";

// Three featured projects. Vas used to be two entries (the mobile app and
// its API); it's one system, so it's one case here. Each one says what it
// is (category) and what it does (highlights) instead of opening with the
// same generic "sitio web / aplicación / tienda" sentence.
export const ProjectData: IProject[] = [
   {
      id: 4,
      title: "Pulso",
      // TODO(contenido): the tags are what the site itself reveals (it's built
      // with Astro, hosted on Railway). Add the stack of the Mac app if you
      // want it listed too.
      category: "App para Mac · Hecho con IA",
      alt: "Captura del sitio de Pulso, visualizador de música para Mac",
      src: "/projects/pulso-visualizer.webp",
      highlights: [
         "Visualizador de música para Mac: convierte lo que suena en imágenes que se mueven con cada golpe y se adaptan al género de cada canción.",
         "Desarrollado con apoyo de IA. Incluye su sitio de presentación en español e inglés, con la descarga de la app.",
      ],
      technologies: ["IA", "Astro", "Railway"],
      url: {
         live_demo: "https://pulso-visualizer.up.railway.app/",
         github: "",
      }
   },
   {
      id: 1,
      title: "Buscador de Países",
      // TODO(contenido): "Reto de Frontend Mentor" is inferred from the demo's
      // URL (apicountries-frontmentor...). Confirm it, or change the label.
      category: "Frontend · Reto de Frontend Mentor",
      alt: "Captura del buscador de países",
      src: "/projects/api-contries.webp",
      highlights: [
         "Búsqueda de países por región.",
         "Muestra la información esencial de cada país con datos de la API de REST Countries, consumida con Axios.",
      ],
      technologies: ["React", "TypeScript", "Axios"],
      url: {
         live_demo: "https://apicountries-frontmentor-pjl8qxn75-kefer16.vercel.app/",
         github: "",
      }
   },
   {
      id: 2,
      title: "Vas",
      category: "App móvil y API REST",
      alt: "Captura de la aplicación móvil Vas",
      src: "/projects/vas-app.webp",
      highlights: [
         "App móvil para la gestión de proyectos, hecha con React Native y Expo.",
         "API REST propia en NestJS, documentada con Swagger y conectada a una base de datos MSSQL.",
      ],
      technologies: ["React Native", "Expo", "NestJS", "Swagger", "MSSQL", "TypeScript"],
      url: {
         live_demo: "",
         github: "",
      }
   },
   {
      id: 3,
      title: "Gamertec",
      category: "E-commerce · Frontend",
      alt: "Captura de la tienda Gamertec",
      src: "/projects/gamertec-frontend-home.webp",
      highlights: [
         "Carrito de compras de productos tecnológicos.",
         "Panel de administración.",
         "Pagos integrados con Mercado Pago.",
      ],
      technologies: ["React", "TypeScript", "Axios"],
      url: {
         live_demo: "",
         github: "",
      }
   }
];
