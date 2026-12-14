import type { AdjacentSongs, Song } from '../types'

/**
 * Every `src/content/songs/*.md` file is bundled at build time (parsed by
 * vite/songs-plugin.ts), so adding a song is just adding a file: no code
 * changes and no network requests. The whole songbook keeps working if
 * signal drops mid-carol.
 */
const files = import.meta.glob<Song>('/src/content/songs/*.md', { import: 'default', eager: true })

export function sortSongs(list: Song[]): Song[] {
  return [...list].sort((a, b) => a.title.localeCompare(b.title, 'en', { sensitivity: 'base' }))
}

const songs = sortSongs(Object.values(files))
const bySlug = new Map(songs.map((song) => [song.slug, song]))
const byAlias = new Map(songs.flatMap((song) => song.aliases.map((alias) => [alias, song] as const)))

export function getSongs(): Song[] {
  return songs
}

export function getSong(slug: string): Song | undefined {
  return bySlug.get(slug)
}

/** Finds a song by an old id (e.g. links from the previous version of the site). */
export function getSongByAlias(alias: string): Song | undefined {
  return byAlias.get(alias)
}

export function getAdjacentSongs(slug: string, list: Song[] = songs): AdjacentSongs {
  const index = list.findIndex((song) => song.slug === slug)
  if (index === -1) return {}
  return { previous: list[index - 1], next: list[index + 1] }
}
