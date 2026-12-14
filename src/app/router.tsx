import { createBrowserRouter, Navigate, type RouteObject } from 'react-router'

import { RouteError } from '@/components/errors/route-error'
import { paths } from '@/config/paths'

import { RootLayout } from './routes/root'

export const routes: RouteObject[] = [
  {
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      { path: paths.home.path, element: <Navigate to={paths.songs.getHref()} replace /> },
      {
        path: paths.songs.path,
        lazy: async () => ({ Component: (await import('./routes/songs/song-list')).SongListRoute }),
      },
      {
        path: paths.song.path,
        lazy: async () => ({ Component: (await import('./routes/songs/song')).SongRoute }),
      },
      {
        path: '*',
        lazy: async () => ({ Component: (await import('./routes/not-found')).NotFoundRoute }),
      },
    ],
  },
]

export function createAppRouter() {
  // basename lets the app live at a sub-path (e.g. user.github.io/christmas-songbook/) via VITE_BASE_PATH.
  return createBrowserRouter(routes, { basename: import.meta.env.BASE_URL.replace(/\/$/, '') || '/' })
}
