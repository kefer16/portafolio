import { IMenu } from "@/types/menu.interface";

// No "Inicio": the logo already links to the top, which is the usual
// pattern, and it leaves the nav for the sections that matter. The link
// names come from the dictionary (nav.<key>).
export const MenusData: IMenu[] = [
   { id: 1, key: "projects", link: "/#projects" },
   { id: 2, key: "experience", link: "/#experience" },
   { id: 3, key: "about", link: "/#about" },
   { id: 4, key: "contact", link: "/#contact" },
]
