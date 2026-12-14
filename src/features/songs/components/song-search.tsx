import { SearchIcon, XIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type SongSearchProps = {
  value: string
  onChange: (value: string) => void
}

export function SongSearch({ value, onChange }: SongSearchProps) {
  return (
    <div role="search" className="relative">
      <SearchIcon aria-hidden="true" className="text-muted-foreground pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2" />
      <Input
        type="search"
        aria-label="Search songs by title or lyrics"
        placeholder="Search titles or lyrics…"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        enterKeyHint="search"
        autoComplete="off"
        className="bg-card dark:bg-card h-12 rounded-xl pr-12 pl-11 text-base shadow-sm md:text-base [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <Button
          variant="ghost"
          size="icon"
          aria-label="Clear search"
          className="absolute top-1/2 right-2 -translate-y-1/2"
          onClick={() => onChange('')}
        >
          <XIcon />
        </Button>
      )}
    </div>
  )
}
