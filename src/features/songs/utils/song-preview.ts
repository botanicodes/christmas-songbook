import type { Song } from '../types'

/** Section labels: `## Verse 2`, or a line that is entirely bold like `**Verse 2**`. */
const LABEL = /^(#|\*\*[^*]+\*\*$)/

/** Text shown under a song's title in the list: its description, or else its first lyric line. */
export function songPreview({ description, lyrics }: Pick<Song, 'description' | 'lyrics'>): string {
  if (description) return description
  const lines = lyrics.split('\n').map((line) => line.replace(/^>\s*/, '').trim())
  return lines.find((line) => line && !LABEL.test(line)) ?? ''
}
