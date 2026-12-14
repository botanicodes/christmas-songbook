import { AArrowDownIcon, AArrowUpIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

type LyricsSizeControlProps = {
  canDecrease: boolean
  canIncrease: boolean
  onDecrease: () => void
  onIncrease: () => void
}

export function LyricsSizeControl({ canDecrease, canIncrease, onDecrease, onIncrease }: LyricsSizeControlProps) {
  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Smaller text" disabled={!canDecrease} onClick={onDecrease}>
            <AArrowDownIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Smaller text</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Larger text" disabled={!canIncrease} onClick={onIncrease}>
            <AArrowUpIcon />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Larger text</TooltipContent>
      </Tooltip>
    </>
  )
}
