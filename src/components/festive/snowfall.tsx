import type { CSSProperties } from 'react'

import { cn } from '@/lib/utils'

type Flake = { left: number; size: number; duration: number; delay: number; drift: number; opacity: number }

// Deterministic pseudo-random flakes so renders (and tests) are stable.
function makeFlakes(count: number): Flake[] {
  let seed = 7
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280
    return seed / 233280
  }
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    size: 3 + rand() * 5,
    duration: 9 + rand() * 12,
    delay: -rand() * 20,
    drift: (rand() - 0.5) * 6,
    opacity: 0.35 + rand() * 0.5,
  }))
}

const FLAKES = makeFlakes(36)

/** Gentle falling snow behind the page. Hidden for people who prefer reduced motion. */
export function Snowfall({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('motion-safe-only pointer-events-none fixed inset-0 -z-10 overflow-hidden motion-reduce:hidden', className)}
    >
      {FLAKES.map((flake, i) => (
        <span
          key={i}
          className="animate-snowfall absolute -top-4 block rounded-full bg-sky-200 dark:bg-white"
          style={
            {
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              '--drift': `${flake.drift}rem`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  )
}
