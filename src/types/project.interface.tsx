// A project is its language-independent data (links, image, stack) plus the
// text from the dictionary for the active language.
export interface IProjectBase {
   id: number;
   src: string;
   technologies: string[];
   url: {
      live_demo: string;
      github: string;
   };
}

export interface IProject extends IProjectBase {
   title: string;
   category: string;
   alt: string;
   highlights: string[];
}
