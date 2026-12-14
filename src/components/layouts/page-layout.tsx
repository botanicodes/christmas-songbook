import type { ReactNode } from 'react'

import { StringLights } from '@/components/festive/string-lights'
import { cn } from '@/lib/utils'

type PageLayoutProps = {
  /** Page heading shown in the header. */
  title: ReactNode
  /** Small line above the title (e.g. "Christmas Songbook"). */
  eyebrow?: ReactNode
  /** Left side of the header, e.g. a back button. */
  leading?: ReactNode
  /** Right side of the header, e.g. theme or text-size controls. */
  actions?: ReactNode
  /** Sticky bar at the bottom of the screen, within thumb reach on phones. */
  footer?: ReactNode
  children: ReactNode
  className?: string
}

export function PageLayout({ title, eyebrow, leading, actions, footer, children, className }: PageLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="bg-background/85 sticky top-0 z-20 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-2xl items-center gap-2 px-3 pt-[max(0.5rem,env(safe-area-inset-top))] pb-1 sm:px-4">
          {leading}
          <div className="min-w-0 flex-1">
            {eyebrow && (
              <p className="text-muted-foreground truncate text-[0.7rem] font-medium tracking-[0.2em] uppercase">{eyebrow}</p>
            )}
            <h1 className="font-heading truncate text-xl leading-tight font-semibold sm:text-2xl">{title}</h1>
          </div>
          {actions && <div className="flex shrink-0 items-center gap-0.5">{actions}</div>}
        </div>
        <StringLights />
      </header>

      <main className={cn('mx-auto w-full max-w-2xl flex-1 px-4 py-4 sm:px-6', className)}>{children}</main>

      {footer && (
        <footer className="bg-background/90 sticky bottom-0 z-20 border-t backdrop-blur-md">
          <div className="mx-auto w-full max-w-2xl px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:px-4">
            {footer}
          </div>
        </footer>
      )}
    </div>
  )
}
