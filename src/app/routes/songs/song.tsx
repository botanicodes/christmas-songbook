import { XIcon } from 'lucide-react'
import { useCallback } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router'

import { OrnamentDivider } from '@/components/festive/ornament-divider'
import { PageLayout } from '@/components/layouts/page-layout'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Button } from '@/components/ui/button'
import { paths } from '@/config/paths'
import { getAdjacentSongs, getSong, getSongByAlias } from '@/features/songs/api/get-songs'
import { LyricsSizeControl } from '@/features/songs/components/lyrics-size-control'
import { SongLyrics } from '@/features/songs/components/song-lyrics'
import { SongNavigation } from '@/features/songs/components/song-navigation'
import { useLyricsSize } from '@/features/songs/hooks/use-lyrics-size'
import { useSongShortcuts } from '@/features/songs/hooks/use-song-shortcuts'
import { useWakeLock } from '@/hooks/use-wake-lock'

import { NotFoundRoute } from '../not-found'

type SongLocationState = { query?: string } | null

export function SongRoute() {
  const { slug = '' } = useParams()
  const location = useLocation()
  const navigate = useNavigate()
  const lyricsSize = useLyricsSize()
  const song = getSong(slug)

  // Keep the screen awake while lyrics are showing.
  useWakeLock(Boolean(song))

  const state = location.state as SongLocationState
  const backHref = paths.songs.getHref(state?.query)
  const { previous, next } = song ? getAdjacentSongs(song.slug) : {}

  useSongShortcuts({
    onPrevious: useCallback(() => previous && navigate(paths.song.getHref(previous.slug), { state }), [previous, navigate, state]),
    onNext: useCallback(() => next && navigate(paths.song.getHref(next.slug), { state }), [next, navigate, state]),
    onClose: useCallback(() => navigate(backHref), [navigate, backHref]),
  })

  if (!song) {
    // Links from the old site used different ids; send them to the right song.
    const aliased = getSongByAlias(slug)
    if (aliased) return <Navigate to={paths.song.getHref(aliased.slug)} replace />
    return <NotFoundRoute message="We couldn’t find that song. It may have been renamed." />
  }

  return (
    <PageLayout
      eyebrow="Christmas Songbook"
      title={song.title}
      actions={
        <>
          <LyricsSizeControl
            canDecrease={lyricsSize.canDecrease}
            canIncrease={lyricsSize.canIncrease}
            onDecrease={lyricsSize.decrease}
            onIncrease={lyricsSize.increase}
          />
          <ThemeToggle />
          <Button asChild variant="secondary" size="icon-touch" className="ml-1 rounded-full">
            <Link to={backHref} aria-label="Close and return to all songs">
              <XIcon />
            </Link>
          </Button>
        </>
      }
      footer={<SongNavigation previous={previous} next={next} state={state} />}
      className="py-8"
    >
      <article aria-label={`Lyrics for ${song.title}`}>
        <SongLyrics lyrics={song.lyrics} size={lyricsSize.size} />
        <OrnamentDivider className="mx-auto mt-4 max-w-48" />
      </article>
    </PageLayout>
  )
}

export default SongRoute
