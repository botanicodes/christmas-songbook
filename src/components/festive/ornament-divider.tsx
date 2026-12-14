import { SparkleIcon } from 'lucide-react'

import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

/** A thin rule with a gold star in the middle, like a carol book flourish. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('flex items-center gap-3', className)}>
      <Separator className="bg-gold/40 flex-1" />
      <SparkleIcon className="text-gold size-4 fill-current" />
      <Separator className="bg-gold/40 flex-1" />
    </div>
  )
}
