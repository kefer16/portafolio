import { IProjectBase } from "@/types/project.interface";

// Three featured projects (+ Gamertec). Vas used to be two entries (the
// mobile app and its API); it's one system, so it's one case here. This is
// the language-independent part; the title, category, alt text and
// highlights are in the dictionaries, keyed by `id`.
export const ProjectData: IProjectBase[] = [
   {
      id: 4,
      src: "/projects/pulso-visualizer.webp",
      technologies: ["IA", "Astro", "Railway"],
      url: {
         live_demo: "https://pulso-visualizer.up.railway.app/",
         github: "",
      }
   },
   {
      id: 1,
      src: "/projects/api-contries.webp",
      technologies: ["React", "TypeScript", "Axios"],
      url: {
         live_demo: "https://apicountries-frontmentor-pjl8qxn75-kefer16.vercel.app/",
         github: "",
      }
   },
   {
      id: 2,
      src: "/projects/vas-app.webp",
      technologies: ["React Native", "Expo", "NestJS", "Swagger", "MSSQL", "TypeScript"],
      url: {
         live_demo: "",
         github: "",
      }
   },
   {
      id: 3,
      src: "/projects/gamertec-frontend-home.webp",
      technologies: ["React", "TypeScript", "Axios"],
      url: {
         live_demo: "",
         github: "",
      }
   }
];
