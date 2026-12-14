import { Children, isValidElement, type CSSProperties, type ReactNode } from 'react'
import Markdown, { type Components } from 'react-markdown'
import remarkBreaks from 'remark-breaks'

type SongLyricsProps = {
  lyrics: string
  /** Text size in rem. */
  size?: number
}

/**
 * Renders each lyric line as its own block. On a narrow phone a long line
 * wraps; giving lines their own block (tight leading inside, a gap between)
 * keeps a wrapped line from looking like the next line of the song.
 */
function Verse({ children }: { children?: ReactNode }) {
  const lines: ReactNode[][] = [[]]
  Children.forEach(children, (child) => {
    if (isValidElement(child) && child.type === 'br') lines.push([])
    else if (typeof child === 'string') lines.at(-1)!.push(child.replace(/^\n/, ''))
    else lines.at(-1)!.push(child)
  })
  return (
    <p>
      {lines.map((line, i) => (
        <span key={i} className="lyric-line">
          {line}
        </span>
      ))}
    </p>
  )
}

const components: Components = { p: Verse }

/** Renders a song's Markdown. Single line breaks are kept, so lyrics read as written. */
export function SongLyrics({ lyrics, size = 1.25 }: SongLyricsProps) {
  return (
    <div className="lyrics text-center" style={{ '--lyrics-size': `${size}rem` } as CSSProperties}>
      <Markdown remarkPlugins={[remarkBreaks]} components={components} skipHtml>
        {lyrics}
      </Markdown>
    </div>
  )
}
