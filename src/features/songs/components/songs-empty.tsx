import { SnowflakeIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'

export function SongsEmpty({ query, onClear }: { query: string; onClear: () => void }) {
  return (
    <Empty className="bg-card rounded-2xl border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SnowflakeIcon />
        </EmptyMedia>
        <EmptyTitle className="font-heading text-lg">No carols found</EmptyTitle>
        <EmptyDescription>Nothing matches “{query}” in a title or a lyric.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={onClear}>
          Show all songs
        </Button>
      </EmptyContent>
    </Empty>
  )
}
