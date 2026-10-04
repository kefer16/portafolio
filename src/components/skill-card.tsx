import { ISkill } from "@/types/technology.interface"

// A compact icon + name pill. The icon sits on a light tile so the dark
// logos (Next.js, Axios...) stay legible on every theme's dark surface;
// it's decorative (alt="") since the name is right beside it.
function SkillCard({ skill }: ISkillCard) {
   const { name, src } = skill;
   return (
      <li className="flex items-center gap-2.5 rounded-xl border border-border bg-background/40 py-1.5 pl-1.5 pr-3.5 transition duration-200 hover:-translate-y-0.5 hover:border-primary/50">
         <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/90 p-1.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" width={20} height={20} loading="lazy" decoding="async" className="size-full object-contain" />
         </span>
         <span className="text-sm font-medium">{name}</span>
      </li>
   )
}

interface ISkillCard {
   skill: ISkill
}

export default SkillCard
