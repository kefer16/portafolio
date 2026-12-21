import { IExperienceBase } from "@/types/experience.interface";

// The language-independent part of each job; the position, dates as written
// and descriptions are in the dictionaries, keyed by `id`. Newest first.
export const ExperiencesData: IExperienceBase[] = [
   {
      id: "1",
      company: "Caja Trujillo",
      startYear: 2022,
      current: true,
      technologies: ["C#", "Visual Basic", "MSSQL", "TypeScript", "Angular", "Git"],
   },
   {
      id: "2",
      company: "Nisira Systems S.A.C.",
      startYear: 2022,
      current: false,
      technologies: ["VFP", "MSSQL", "Express", "TypeScript", "Spring", "Git"],
   },
   {
      id: "3",
      company: "Husat GPS S.A.C.",
      startYear: 2020,
      current: false,
      technologies: ["C#", "MSSQL", "Git"],
   },
   {
      id: "4",
      company: "Grupo FG",
      startYear: 2019,
      current: false,
      technologies: ["LG", "LENOVO", "DELL"],
   }
]
