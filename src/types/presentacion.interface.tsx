export interface IPresentacion {
   short_name: string;
   last_name: string;
   role: string;
   education: string;
   presentation: string;
   about: string;
   stack: string[];
   email: string;
   frontend_mentor: string;
   certification: { name: string; issuer: string; url: string; image: string; date: string };
   src_image: string;
}
