// The same playlist two ways: the embeddable player and the public page it
// opens on Apple Music.
export const PlaylistData = {
   embed: "https://embed.music.apple.com/pe/playlist/top-kefer/pl.u-oZylD6eCqZRJJqX",
   url: "https://music.apple.com/pe/playlist/top-kefer/pl.u-oZylD6eCqZRJJqX",
   handle: "@kefer.dev",
   // The playlist's own name and cover, as Apple shows them, so the home page
   // can teaser it without loading Apple's player.
   name: "Top Kefer",
   cover: "/playlist-cover.webp",
} as const;
