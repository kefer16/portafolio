export interface IProject {
   id: number,
   title: string;
   category: string;
   alt: string;
   src: string;
   highlights: string[];
   technologies: string[];
   url: {
      live_demo: string;
      github: string;
   }
}
