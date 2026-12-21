import Banner from "@/components/banner"
import type { Dictionary } from "@/i18n/dictionaries/types"

function Presentation({ dict }: Readonly<{ dict: Dictionary }>) {
   return (
      <section
         id="presentation"
         aria-label={dict.hero.sectionLabel}
         className="flex min-h-[calc(100svh-65px)] scroll-mt-16 flex-col justify-center"
      >
         <Banner />
      </section>
   )
}

export default Presentation
