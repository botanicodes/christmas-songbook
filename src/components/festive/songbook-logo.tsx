import { cn } from '@/lib/utils'

/** A little star-topped tree. Also used as the favicon (public/favicon.svg). */
export function SongbookLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8', className)}>
      <path d="M16 3.2l1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3 1.6.6-3.4-2.5-2.4 3.4-.5z" className="fill-gold" />
      <path d="M16 11l-6 8h3.2L8 26h16l-5.2-7H22z" className="fill-evergreen" />
      <rect x="14.2" y="26" width="3.6" height="3.5" rx="0.8" className="fill-[oklch(0.45_0.07_55)]" />
      <circle cx="13.5" cy="21.5" r="1.1" className="fill-cranberry" />
      <circle cx="18.6" cy="23.6" r="1.1" className="fill-gold" />
      <circle cx="17.2" cy="17.4" r="0.9" className="fill-cranberry" />
    </svg>
  )
}
