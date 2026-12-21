// Language-independent profile data. The wording (role, education, intro,
// about) lives in the dictionaries.
export interface IPresentacion {
   short_name: string;
   last_name: string;
   stack: string[];
   email: string;
   frontend_mentor: string;
   certification: { name: string; issuer: string; url: string; image: string };
   src_image: string;
}
