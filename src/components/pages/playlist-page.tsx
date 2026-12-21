import HeaderSimply from "@/components/header-simply";
import IframeAppleMusic from "@/components/iframe-apple-music";
import { Card } from "@heroui/card"
import { Image } from "@heroui/image"
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

function PlaylistPage({ locale }: Readonly<{ locale: Locale }>) {
   const { playlist } = getDictionary(locale);

   return (
      <>
         <link rel="preconnect" href="https://embed.music.apple.com" />
         <HeaderSimply />
         <div className="flex justify-center items-center min-h-[calc(100vh-65px)] px-1 py-4">
            <Card shadow="sm" className="w-full md:w-[500px] bg-card border border-border py-8 px-4 flex flex-col gap-4">
               <div className="flex flex-col items-center gap-2">
                  <div className="flex flex-col gap-2">
                     <Image
                        src="/foto.jpg"
                        width={120}
                        height={120}
                        alt={playlist.photoAlt}
                        loading="lazy"
                        radius="full"
                     />
                  </div>
                  <div className="text-center gap-2">
                     <h1 className="text-xl font-bold text-center">@kefer.dev</h1>
                     <p className="text-base text-muted-foreground">{playlist.tagline}</p>
                  </div>
               </div>
               <div className="flex flex-col">
                  <div className="rounded-lg flex flex-col gap-2 overflow-hidden">
                     <p className="text-base text-foreground text-center">{playlist.heading}</p>

                     <IframeAppleMusic />
                  </div>
               </div>
            </Card>
         </div>

      </>
   )
}

export default PlaylistPage
