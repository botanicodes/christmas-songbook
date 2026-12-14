import type { Song } from '../types'
import { getAdjacentSongs, getSong, getSongByAlias, getSongs, sortSongs } from './get-songs'

const song = (slug: string, title: string): Song => ({ slug, title, aliases: [], lyrics: 'la' })

describe('song content (src/content/songs)', () => {
  const songs = getSongs()

  it('loads every song file', () => {
    expect(songs.length).toBeGreaterThanOrEqual(22)
    for (const song of songs) {
      expect(song.title).not.toBe('')
      expect(song.lyrics.length).toBeGreaterThan(20)
    }
  })

  it('uses URL-safe file names', () => {
    for (const song of songs) expect(song.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('has no alias that collides with a song or another alias', () => {
    const slugs = new Set(songs.map((s) => s.slug))
    const aliases = songs.flatMap((s) => s.aliases)
    expect(aliases.filter((a) => slugs.has(a))).toEqual([])
    expect(new Set(aliases).size).toBe(aliases.length)
  })

  it('is sorted by title', () => {
    const titles = songs.map((s) => s.title)
    expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })))
  })

  it('keeps old links from the previous site working', () => {
    expect(getSongByAlias('ohholynight')?.slug).toBe('oh-holy-night')
    expect(getSong('silent-night')?.title).toBe('Silent Night')
  })
})

describe('sortSongs', () => {
  it('sorts case-insensitively', () => {
    expect(sortSongs([song('b', 'beta'), song('a', 'Alpha')]).map((s) => s.slug)).toEqual(['a', 'b'])
  })
})

describe('getAdjacentSongs', () => {
  const list = [song('a', 'A'), song('b', 'B'), song('c', 'C')]

  it('returns neighbours', () => {
    const { previous, next } = getAdjacentSongs('b', list)
    expect(previous?.slug).toBe('a')
    expect(next?.slug).toBe('c')
  })

  it('has no previous for the first song or next for the last', () => {
    expect(getAdjacentSongs('a', list).previous).toBeUndefined()
    expect(getAdjacentSongs('c', list).next).toBeUndefined()
  })

  it('returns nothing for an unknown song', () => {
    expect(getAdjacentSongs('zzz', list)).toEqual({})
  })
})
