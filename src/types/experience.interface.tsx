// A job is its language-independent data plus the text from the dictionary
// (position, dates as written, what was done) for the active language.
export interface IExperienceBase {
   id: string;
   company: string;
   technologies: string[];
   startYear: number;
   current: boolean;
}

export interface IExperience extends IExperienceBase {
   job_position: string;
   time: string;
   descriptions: string[];
}
