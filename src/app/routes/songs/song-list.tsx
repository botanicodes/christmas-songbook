import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { OrnamentDivider } from '@/components/festive/ornament-divider'
import { Snowfall } from '@/components/festive/snowfall'
import { SongbookLogo } from '@/components/festive/songbook-logo'
import { PageLayout } from '@/components/layouts/page-layout'
import { ThemeToggle } from '@/components/theme/theme-toggle'
import { Badge } from '@/components/ui/badge'
import { getSongs } from '@/features/songs/api/get-songs'
import { SongList } from '@/features/songs/components/song-list'
import { SongSearch } from '@/features/songs/components/song-search'
import { SongsEmpty } from '@/features/songs/components/songs-empty'
import { searchSongs } from '@/features/songs/utils/search-songs'

export function SongListRoute() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const allSongs = getSongs()
  const songs = useMemo(() => searchSongs(allSongs, query), [allSongs, query])

  const setQuery = (value: string) =>
    setSearchParams(value ? { q: value } : {}, { replace: true, preventScrollReset: true })

  return (
    <>
      <Snowfall />
      <PageLayout
        eyebrow="Caroling with friends"
        title="Christmas Songbook"
        leading={<SongbookLogo className="size-9 shrink-0" />}
        actions={<ThemeToggle />}
      >
        <div className="flex flex-col gap-4">
          <SongSearch value={query} onChange={setQuery} />
          <div className="flex items-center gap-3">
            <OrnamentDivider className="flex-1" />
            <Badge variant="gold" aria-live="polite">
              {query ? `${songs.length} of ${allSongs.length}` : allSongs.length} carols
            </Badge>
            <OrnamentDivider className="flex-1" />
          </div>
          {songs.length > 0 ? <SongList songs={songs} query={query} /> : <SongsEmpty query={query} onClear={() => setQuery('')} />}
        </div>
      </PageLayout>
    </>
  )
}

export default SongListRoute
