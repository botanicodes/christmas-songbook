import { useCallback, useEffect, useState } from 'react'

/** useState that survives reloads. Falls back to memory if storage is unavailable (private mode). */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored === null ? initialValue : (JSON.parse(stored) as T)
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage full or blocked: keep the in-memory value.
    }
  }, [key, value])

  const set = useCallback((next: T | ((prev: T) => T)) => setValue(next), [])
  return [value, set] as const
}
