import type { Song } from '../types'

/** Lowercases and strips punctuation so "o come" matches "O Come, All Ye Faithful". */
export function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Filters songs by title or lyrics. Title matches are listed first, then songs
 * whose lyrics contain the query (handy for "which one has figgy pudding?").
 */
export function searchSongs(songs: Song[], query: string): Song[] {
  const q = normalize(query)
  if (!q) return songs

  const titleMatches: Song[] = []
  const lyricMatches: Song[] = []
  for (const song of songs) {
    if (normalize(song.title).includes(q)) titleMatches.push(song)
    else if (normalize(song.lyrics).includes(q)) lyricMatches.push(song)
  }
  return [...titleMatches, ...lyricMatches]
}
