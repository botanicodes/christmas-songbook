import { useEffect } from 'react'

/**
 * Keeps the phone screen from dimming while `enabled` (e.g. while lyrics are
 * on screen). Browsers drop the lock when the tab is hidden, so it is
 * re-requested when the page becomes visible again. No-op where unsupported.
 */
export function useWakeLock(enabled = true) {
  useEffect(() => {
    if (!enabled || !('wakeLock' in navigator)) return

    let sentinel: WakeLockSentinel | undefined
    let cancelled = false

    const request = async () => {
      try {
        const lock = await navigator.wakeLock.request('screen')
        if (cancelled) await lock.release()
        else sentinel = lock
      } catch {
        // Denied (low battery, no user gesture yet, …). Not worth surfacing.
      }
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') void request()
    }

    void request()
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVisibilityChange)
      void sentinel?.release()
    }
  }, [enabled])
}
