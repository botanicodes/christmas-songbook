import type { Song } from '../types'
import { normalize, searchSongs } from './search-songs'

const song = (title: string, lyrics: string): Song => ({ slug: title, title, aliases: [], lyrics })

const songs = [
  song('O Come, All Ye Faithful', 'Joyful and triumphant'),
  song('We Wish You a Merry Christmas', 'Now bring us some figgy pudding'),
  song('Silent Night', 'All is calm, all is bright'),
]

describe('normalize', () => {
  it('ignores case, punctuation and accents', () => {
    expect(normalize("  O Come, All  Ye — Faithful! Noël ")).toBe('o come all ye faithful noel')
  })
})

describe('searchSongs', () => {
  it('returns everything for an empty query', () => {
    expect(searchSongs(songs, '  ')).toBe(songs)
  })

  it('matches titles regardless of punctuation', () => {
    expect(searchSongs(songs, 'o come all').map((s) => s.title)).toEqual(['O Come, All Ye Faithful'])
  })

  it('finds songs by lyrics', () => {
    expect(searchSongs(songs, 'figgy').map((s) => s.title)).toEqual(['We Wish You a Merry Christmas'])
  })

  it('lists title matches before lyric matches', () => {
    expect(searchSongs(songs, 'all').map((s) => s.title)).toEqual(['O Come, All Ye Faithful', 'Silent Night'])
  })
})
