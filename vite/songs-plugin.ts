import path from 'node:path'
import type { Plugin } from 'vite'

import { parseSong, slugFromPath } from '../src/features/songs/utils/parse-song'

/**
 * Turns each `src/content/songs/*.md` file into a ready-to-use song object at
 * build time. The YAML parser never ships to the browser, and a song file
 * with broken frontmatter fails the build (and CI) instead of the live site.
 */
export function songsPlugin(): Plugin {
  const songsDir = `${path.sep}src${path.sep}content${path.sep}songs${path.sep}`
  return {
    name: 'songbook-songs',
    enforce: 'pre',
    transform(code, id) {
      const file = id.split('?')[0]
      if (!file.endsWith('.md') || !path.normalize(file).includes(songsDir)) return null
      const song = parseSong(slugFromPath(file), code)
      return { code: `export default ${JSON.stringify(song)}`, map: null }
    },
  }
}
