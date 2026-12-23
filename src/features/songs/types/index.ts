export type Song = {
  /** URL-safe id, taken from the Markdown file name (`silent-night.md` → `silent-night`). */
  slug: string
  title: string
  /** Old/alternate slugs that should redirect to this song. */
  aliases: string[]
  /** Optional text for the song list. Without it, the list shows the first lyric line. */
  description?: string
  /** Lyrics as Markdown. Blank lines separate verses. */
  lyrics: string
}

export type AdjacentSongs = {
  previous?: Song
  next?: Song
}
