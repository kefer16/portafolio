export interface IMenu {
   id: number;
   // Which dictionary entry (nav.<key>) names this link.
   key: "projects" | "experience" | "about" | "contact";
   link: `/#${string}`;
}
