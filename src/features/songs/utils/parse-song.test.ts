import { parseSong, slugFromPath, SongParseError } from './parse-song'

describe('slugFromPath', () => {
  it('uses the file name without extension', () => {
    expect(slugFromPath('/src/content/songs/silent-night.md')).toBe('silent-night')
  })
})

describe('parseSong', () => {
  it('reads title, aliases and lyrics', () => {
    const song = parseSong(
      'silent-night',
      '---\ntitle: Silent Night\naliases: [silentnight, "holy-night"]\n---\n\nSilent night, holy night\nAll is calm\n',
    )
    expect(song).toEqual({
      slug: 'silent-night',
      title: 'Silent Night',
      aliases: ['silentnight', 'holy-night'],
      lyrics: 'Silent night, holy night\nAll is calm',
    })
  })

  it('defaults aliases to an empty list', () => {
    expect(parseSong('a', '---\ntitle: A\n---\nla la').aliases).toEqual([])
  })

  it('handles Windows line endings', () => {
    expect(parseSong('a', '---\r\ntitle: A\r\n---\r\nla la').title).toBe('A')
  })

  it.each([
    ['no frontmatter', 'Just lyrics'],
    ['no title', '---\naliases: [x]\n---\nla'],
    ['blank title', '---\ntitle: "  "\n---\nla'],
    ['aliases not a list', '---\ntitle: A\naliases: old\n---\nla'],
  ])('rejects a file with %s', (_, source) => {
    expect(() => parseSong('bad', source)).toThrow(SongParseError)
  })
})
