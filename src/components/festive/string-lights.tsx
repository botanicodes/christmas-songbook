import { useId } from 'react'

import { cn } from '@/lib/utils'

const BULB_COLORS = ['var(--cranberry)', 'var(--gold)', 'var(--evergreen)', 'oklch(0.74 0.14 235)'] as const
/** Distance between bulbs in px; the wire droops once per bulb. */
const SPACING = 28
/** Enough bulbs to cover very wide screens; extras are clipped. */
const COUNT = 96

/** A strand of twinkling holiday lights, used as a decorative header border. */
export function StringLights({ className }: { className?: string }) {
  const patternId = useId()

  return (
    <div aria-hidden="true" className={cn('pointer-events-none relative h-5 overflow-hidden', className)}>
      <svg className="text-foreground/25 absolute inset-x-0 top-0 h-2.5 w-full">
        <defs>
          <pattern id={patternId} width={SPACING} height="10" patternUnits="userSpaceOnUse">
            <path d={`M0 1 Q ${SPACING / 2} 9 ${SPACING} 1`} fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="10" fill={`url(#${patternId})`} />
      </svg>
      <div className="flex">
        {Array.from({ length: COUNT }, (_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length]
          return (
            <span key={i} className="flex shrink-0 justify-center" style={{ width: SPACING }}>
              <span
                className="motion-safe:animate-twinkle mt-1.5 block h-3 w-2 rounded-t-sm rounded-b-full"
                style={{
                  backgroundColor: color,
                  boxShadow: `0 0 7px 1px color-mix(in oklch, ${color}, transparent 45%)`,
                  animationDelay: `${(i * 0.37) % 2.4}s`,
                }}
              />
            </span>
          )
        })}
      </div>
    </div>
  )
}
