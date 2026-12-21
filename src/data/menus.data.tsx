import { IMenu } from "@/types/menu.interface";

// No "Inicio": the logo already links to the top, which is the usual
// pattern, and it leaves the nav for the sections that matter.
export const MenusData: IMenu[] = [
   {
      id: 1,
      link: "/#projects",
      name: "Proyectos"
   },
   {
      id: 2,
      link: "/#experience",
      name: "Experiencia"
   },
   {
      id: 3,
      link: "/#about",
      name: "Sobre mí"
   },
   {
      id: 4,
      link: "/#contact",
      name: "Contacto"
   },
]
