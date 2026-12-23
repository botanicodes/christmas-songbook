import { songPreview } from './song-preview'

describe('songPreview', () => {
  it('prefers the description', () => {
    expect(songPreview({ description: 'A quiet lullaby', lyrics: 'Silent night' })).toBe('A quiet lullaby')
  })

  it.each([
    ['plain lyrics', 'Silent night\nAll is calm'],
    ['a bold label', '**Verse 1**\nSilent night'],
    ['a heading label', '## Verse 1\n\nSilent night'],
    ['a labelled chorus', '> **Refrain**\n> Silent night'],
  ])('falls back to the first lyric line with %s', (_, lyrics) => {
    expect(songPreview({ lyrics })).toBe('Silent night')
  })
})
