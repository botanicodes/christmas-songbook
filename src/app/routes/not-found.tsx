import { Link } from 'react-router'

import { SongbookLogo } from '@/components/festive/songbook-logo'
import { Button } from '@/components/ui/button'
import { paths } from '@/config/paths'

export function NotFoundRoute({ message = 'That page isn’t in the songbook.' }: { message?: string }) {
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
      <SongbookLogo className="size-14" />
      <h1 className="font-heading text-2xl font-semibold">Lost in the snow</h1>
      <p className="text-muted-foreground">{message}</p>
      <Button asChild variant="festive" size="touch">
        <Link to={paths.songs.getHref()}>Back to all songs</Link>
      </Button>
    </div>
  )
}

export default NotFoundRoute
