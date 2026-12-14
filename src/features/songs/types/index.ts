export type Song = {
  /** URL-safe id, taken from the Markdown file name (`silent-night.md` → `silent-night`). */
  slug: string
  title: string
  /** Old/alternate slugs that should redirect to this song. */
  aliases: string[]
  /** Lyrics as Markdown. Blank lines separate verses. */
  lyrics: string
}

export type AdjacentSongs = {
  previous?: Song
  next?: Song
}
