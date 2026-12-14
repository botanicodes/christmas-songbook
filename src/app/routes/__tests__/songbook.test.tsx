import { renderApp, screen } from '@/testing/test-utils'

describe('songbook', () => {
  it('shows the song list at the base URL', async () => {
    const { router } = renderApp('/')
    expect(await screen.findByRole('heading', { name: 'Christmas Songbook' })).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Songs' }).querySelectorAll('li').length).toBeGreaterThan(20)
    expect(router.state.location.pathname).toBe('/')
  })

  it('also shows the song list at /songs without redirecting', async () => {
    const { router } = renderApp('/songs?q=silent')
    expect(await screen.findByRole('link', { name: /silent night/i })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/songs')
    expect(router.state.location.search).toBe('?q=silent')
  })

  it('filters songs by title or lyric', async () => {
    const { user } = renderApp('/')
    const search = await screen.findByRole('searchbox', { name: /search songs/i })

    await user.type(search, 'upsot')
    const list = screen.getByRole('list', { name: 'Songs' })
    expect(list.querySelectorAll('li')).toHaveLength(1)
    expect(screen.getByRole('link', { name: /jingle bells/i })).toBeInTheDocument()

    await user.clear(search)
    await user.type(search, 'no such carol')
    expect(screen.getByText('No carols found')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Show all songs' }))
    expect(screen.getByRole('list', { name: 'Songs' }).querySelectorAll('li').length).toBeGreaterThan(20)
  })

  it('opens a song, moves to the next one, and returns to the search', async () => {
    const { user, router } = renderApp('/?q=silent')
    await user.click(await screen.findByRole('link', { name: /silent night/i }))

    expect(await screen.findByRole('heading', { name: 'Silent Night' })).toBeInTheDocument()
    expect(screen.getByText(/all is calm/i)).toBeInTheDocument()

    const next = screen.getByRole('link', { name: /^next song:/i })
    const nextTitle = next.textContent ?? ''
    await user.click(next)
    expect(await screen.findByRole('heading', { name: nextTitle })).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /close and return/i }))
    await screen.findByRole('searchbox')
    expect(router.state.location.pathname).toBe('/')
    expect(router.state.location.search).toBe('?q=silent')
  })

  it('supports arrow keys and Escape on a song', async () => {
    const { user, router } = renderApp('/songs/silent-night')
    await screen.findByRole('heading', { name: 'Silent Night' })

    await user.keyboard('{ArrowRight}')
    expect(router.state.location.pathname).not.toBe('/songs/silent-night')
    await user.keyboard('{ArrowLeft}')
    expect(router.state.location.pathname).toBe('/songs/silent-night')
    await user.keyboard('{Escape}')
    expect(router.state.location.pathname).toBe('/')
  })

  it('redirects old song ids to the new address', async () => {
    const { router } = renderApp('/songs/ohholynight')
    expect(await screen.findByRole('heading', { name: 'Oh Holy Night' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/songs/oh-holy-night')
  })

  it('shows a friendly page for unknown songs', async () => {
    renderApp('/songs/not-a-real-song')
    expect(await screen.findByText('Lost in the snow')).toBeInTheDocument()
  })

  it('remembers the lyric text size', async () => {
    const { user } = renderApp('/songs/silent-night')
    await screen.findByRole('heading', { name: 'Silent Night' })
    await user.click(screen.getByRole('button', { name: 'Larger text' }))
    expect(window.localStorage.getItem('songbook-lyrics-size')).toBe('3')
  })
})
