/** Central route definitions so links and the router never drift apart. */
export const paths = {
  songs: {
    /** The song list lives at the base URL. */
    path: '/',
    /** Also served at /songs (no redirect) so older bookmarks keep working. */
    legacyPath: '/songs',
    getHref: (query?: string) => (query ? `/?q=${encodeURIComponent(query)}` : '/'),
  },
  song: {
    path: '/songs/:slug',
    getHref: (slug: string) => `/songs/${slug}`,
  },
} as const
