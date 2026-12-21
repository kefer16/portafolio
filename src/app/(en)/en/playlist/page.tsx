import type { Metadata } from "next";
import PlaylistPage from "@/components/pages/playlist-page";
import { buildPageMetadata } from "@/data/metadata.data";
import { getDictionary } from "@/i18n/get-dictionary";

const { meta } = getDictionary("en");

export const metadata: Metadata = buildPageMetadata({
   locale: "en",
   path: "/playlist",
   title: meta.playlistTitle,
   description: meta.playlistDescription,
});

export default function Playlist() {
   return <PlaylistPage locale="en" />;
}
