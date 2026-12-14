import { useEffect } from 'react'

type Shortcuts = {
  onPrevious?: () => void
  onNext?: () => void
  onClose?: () => void
}

/** ← / → move between songs, Esc goes back to the list. Ignored while typing. */
export function useSongShortcuts({ onPrevious, onNext, onClose }: Shortcuts) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
      const target = event.target as HTMLElement | null
      if (target?.closest('input, textarea, [contenteditable="true"]')) return

      if (event.key === 'ArrowLeft' && onPrevious) onPrevious()
      else if (event.key === 'ArrowRight' && onNext) onNext()
      else if (event.key === 'Escape' && onClose) onClose()
      else return
      event.preventDefault()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onPrevious, onNext, onClose])
}
