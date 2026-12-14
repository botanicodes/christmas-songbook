import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

import { SongbookLogo } from '@/components/festive/songbook-logo'
import { Button } from '@/components/ui/button'
import { paths } from '@/config/paths'

/** Shown when a route throws, e.g. a song file with broken frontmatter. */
export function RouteError() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : 'Something went wrong.'

  return (
    <div role="alert" className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <SongbookLogo className="size-14" />
      <h1 className="font-heading text-2xl font-semibold">A string of lights went out</h1>
      <p className="text-muted-foreground text-sm break-words">{message}</p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={() => window.location.reload()}>
          Try again
        </Button>
        <Button asChild variant="festive">
          <Link to={paths.songs.getHref()}>All songs</Link>
        </Button>
      </div>
    </div>
  )
}
