import { ISkill } from "@/types/technology.interface"

// A compact icon + name pill. The icon sits on a light tile so the dark
// logos (Next.js, Axios...) stay legible on a dark surface; it's decorative
// (alt="") since the name is right beside it.
function SkillCard({ skill }: ISkillCard) {
   const { name, src } = skill;
   return (
      <li className="flex items-center gap-2 rounded-lg border border-border py-1 pl-1 pr-3">
         <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-white/90 p-1">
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
