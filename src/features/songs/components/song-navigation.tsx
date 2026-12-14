import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { Link } from 'react-router'

import { Button } from '@/components/ui/button'
import { paths } from '@/config/paths'

import type { AdjacentSongs } from '../types'

type SongNavigationProps = AdjacentSongs & {
  /** Router state to carry along (keeps the search for the back button). */
  state?: unknown
}

/** Previous / next song buttons, sized for thumbs. */
export function SongNavigation({ previous, next, state }: SongNavigationProps) {
  return (
    <nav aria-label="Song navigation" className="grid grid-cols-2 gap-2">
      {previous ? (
        <Button asChild variant="outline" size="touch" className="justify-start">
          <Link to={paths.song.getHref(previous.slug)} state={state} aria-label={`Previous song: ${previous.title}`}>
            <ChevronLeftIcon data-icon="inline-start" />
            <span className="truncate">{previous.title}</span>
          </Link>
        </Button>
      ) : (
        <span />
      )}
      {next ? (
        <Button asChild variant="festive" size="touch" className="justify-end">
          <Link to={paths.song.getHref(next.slug)} state={state} aria-label={`Next song: ${next.title}`}>
            <span className="truncate">{next.title}</span>
            <ChevronRightIcon data-icon="inline-end" />
          </Link>
        </Button>
      ) : (
        <span />
      )}
    </nav>
  )
}
