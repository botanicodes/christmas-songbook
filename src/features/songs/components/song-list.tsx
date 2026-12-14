import { ChevronRightIcon } from 'lucide-react'
import { Link } from 'react-router'

import { paths } from '@/config/paths'

import type { Song } from '../types'

type SongListProps = {
  songs: Song[]
  /** Current search, carried to the song page so "back" returns to the same results. */
  query?: string
}

function firstLine(lyrics: string) {
  return lyrics.split('\n').find((line) => line.trim() && !line.startsWith('#'))?.replace(/^>\s*/, '') ?? ''
}

export function SongList({ songs, query }: SongListProps) {
  return (
    <ul className="bg-card divide-border divide-y overflow-hidden rounded-2xl border shadow-sm" aria-label="Songs">
      {songs.map((song) => (
        <li key={song.slug}>
          <Link
            to={paths.song.getHref(song.slug)}
            state={query ? { query } : undefined}
            className="group hover:bg-accent/60 focus-visible:bg-accent/60 flex min-h-16 items-center gap-3 px-4 py-3 outline-none transition-colors"
          >
            <span className="min-w-0 flex-1">
              <span className="font-heading group-hover:text-accent-foreground block truncate text-lg font-medium">
                {song.title}
              </span>
              <span className="text-muted-foreground font-lyrics block truncate text-sm italic">{firstLine(song.lyrics)}</span>
            </span>
            <ChevronRightIcon
              aria-hidden="true"
              className="text-muted-foreground group-hover:text-cranberry size-5 shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  )
}
