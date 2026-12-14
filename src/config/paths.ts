/** Central route definitions so links and the router never drift apart. */
export const paths = {
  home: {
    path: '/',
    getHref: () => '/',
  },
  songs: {
    path: '/songs',
    getHref: (query?: string) => (query ? `/songs?q=${encodeURIComponent(query)}` : '/songs'),
  },
  song: {
    path: '/songs/:slug',
    getHref: (slug: string) => `/songs/${slug}`,
  },
} as const
