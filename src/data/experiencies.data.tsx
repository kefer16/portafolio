import { IExperience } from "@/types/experience.interface";

export const ExperiencesData: IExperience[] = [
   {
      id: "1",
      job_position: "Asistente de Desarrollo",
      company: "Caja Trujillo",
      time: "noviembre 2022 – Actualidad",
      descriptions: [
         // TODO(contenido): provisional - inferred from the stack listed for
         // this role. Confirm it, and add concrete results (what you built or
         // improved, with numbers where you have them).
         "Desarrollo y mantengo sistemas de escritorio en C# y Visual Basic sobre bases de datos MSSQL.",
         "Construyo interfaces web con Angular y TypeScript.",
      ],
      technologies: [
         "C#",
         "Visual Basic",
         "MSSQL",
         "TypeScript",
         "Angular",
         "Git"
      ]
   },
   {
      id: "2",
      job_position: "Auxiliar de Desarrollo",
      company: "Nisira Systems S.A.C.",
      time: "enero 2022 – septiembre 2022",
      descriptions: [
         "Desarrollé APIs REST para la facturación electrónica con SUNAT.",
         "Diseñé los formularios de Nisira ERP, el sistema de escritorio, y los procedimientos almacenados que lo conectan con la base de datos.",
         "Resolví incidencias reportadas por los usuarios del ERP."
      ],
      technologies: [
         "VFP",
         "MSSQL",
         "Express",
         "TypeScript",
         "Spring",
         "Git"
      ]
   },
   {
      id: "3",
      job_position: "Sistemas",
      company: "Husat GPS S.A.C.",
      time: "diciembre 2020 – junio 2021",
      descriptions: [
         "Desarrollé en C# los formularios del sistema de escritorio Husat Ventas.",
         "Escribí procedimientos almacenados en MSSQL para integrar el sistema con su base de datos.",
         "Brindé soporte a los usuarios ante incidencias del sistema.",
      ],
      technologies: [
         "C#",
         "MSSQL",
         "Git"
      ]
   },
   {
      id: "4",
      job_position: "Soporte Técnico",
      company: "Grupo FG",
      time: "enero 2019 – marzo 2020",
      descriptions: [
         "Realicé mantenimiento preventivo y correctivo de hardware a equipos de cómputo.",
         "Instalé y configuré software para empresas.",
         "Gestioné garantías directamente con los fabricantes de los equipos.",
      ],
      technologies: [
         "LG",
         "LENOVO",
         "DELL"
      ]
   }
]