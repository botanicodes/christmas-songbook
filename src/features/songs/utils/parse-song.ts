import { parse as parseYaml } from 'yaml'

import type { Song } from '../types'

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

export class SongParseError extends Error {
  constructor(slug: string, reason: string) {
    super(`Could not read song "${slug}": ${reason}`)
    this.name = 'SongParseError'
  }
}

/** Turns a file path like `/src/content/songs/silent-night.md` into `silent-night`. */
export function slugFromPath(filePath: string): string {
  const fileName = filePath.split('/').pop() ?? filePath
  return fileName.replace(/\.md$/i, '')
}

/**
 * Parses a song Markdown file:
 *
 * ```md
 * ---
 * title: Silent Night
 * aliases: [silentnight]   # optional
 * ---
 *
 * Silent night, holy night
 * All is calm, all is bright
 * ```
 */
export function parseSong(slug: string, source: string): Song {
  const match = FRONTMATTER.exec(source)
  if (!match) {
    throw new SongParseError(slug, 'missing the "---" frontmatter block with a title')
  }

  const data: unknown = parseYaml(match[1]) ?? {}
  if (typeof data !== 'object' || Array.isArray(data)) {
    throw new SongParseError(slug, 'frontmatter must be key: value pairs')
  }
  const meta = data as Record<string, unknown>

  const title = typeof meta.title === 'string' ? meta.title.trim() : ''
  if (!title) {
    throw new SongParseError(slug, 'frontmatter needs a "title"')
  }

  const rawAliases = meta.aliases ?? []
  if (!Array.isArray(rawAliases)) {
    throw new SongParseError(slug, '"aliases" must be a list, e.g. [old-id]')
  }

  return {
    slug,
    title,
    aliases: rawAliases.map(String),
    lyrics: source.slice(match[0].length).trim(),
  }
}
