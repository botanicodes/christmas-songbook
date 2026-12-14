import { useLocalStorage } from '@/hooks/use-local-storage'

export const LYRICS_SIZES = [1, 1.125, 1.25, 1.5, 1.75, 2.125] as const
const DEFAULT_INDEX = 2

/** Lyrics text size, remembered per device. Returns a rem value plus step controls. */
export function useLyricsSize() {
  const [index, setIndex] = useLocalStorage('songbook-lyrics-size', DEFAULT_INDEX)
  const safeIndex = Math.min(Math.max(index, 0), LYRICS_SIZES.length - 1)

  return {
    size: LYRICS_SIZES[safeIndex],
    canDecrease: safeIndex > 0,
    canIncrease: safeIndex < LYRICS_SIZES.length - 1,
    decrease: () => setIndex(Math.max(safeIndex - 1, 0)),
    increase: () => setIndex(Math.min(safeIndex + 1, LYRICS_SIZES.length - 1)),
  }
}
