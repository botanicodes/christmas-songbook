# 🎄 Christmas Songbook

Lyrics for caroling with friends. Pick a song from the list, sing along, and move between songs with the big **previous / next** buttons at the bottom of the screen.

Built with React 19, Vite, TypeScript, Tailwind CSS v4 and [shadcn/ui](https://ui.shadcn.com), organized after [bulletproof-react](https://github.com/alan2207/bulletproof-react).

## Features

- Search by **title or lyric** ("which one says *upsot*?"); the search is kept in the URL, so "close" returns to the same results
- Big previous/next buttons within thumb reach, plus <kbd>←</kbd> <kbd>→</kbd> and <kbd>Esc</kbd> on a keyboard
- **Night caroling mode** (dark theme) and adjustable lyric text size, both remembered per device
- Keeps the phone screen awake while lyrics are open
- All songs ship with the page, so it keeps working if the signal drops mid-carol
- Old links from the Angular version (e.g. `/songs/ohholynight`) redirect to the new addresses

## Getting started

```bash
nvm use        # Node 24 (see .nvmrc)
npm install
npm run dev    # http://localhost:5173
```

| Script               | What it does                                    |
| -------------------- | ----------------------------------------------- |
| `npm run dev`        | Local dev server with hot reload                |
| `npm run build`      | Type-check and build to `dist/`                 |
| `npm run preview`    | Serve the production build locally              |
| `npm test`           | Run the tests once (`npm run test:watch` to watch) |
| `npm run lint`       | Lint, including the architecture import rules   |
| `npm run new-song -- "Title"` | Create a new song file from a template |

## Adding or editing a song

Every song is one Markdown file in [`src/content/songs/`](src/content/songs). The file name becomes the address: `silent-night.md` → `/songs/silent-night`.

```bash
npm run new-song -- "Little Drummer Boy"
# → src/content/songs/little-drummer-boy.md
```

```md
---
title: Little Drummer Boy
aliases: [drummer-boy]   # optional: old addresses that should redirect here
description: A drummer boy's gift   # optional: shown in the song list instead of the first line
---

Come they told me, pa rum pum pum pum
A newborn King to see, pa rum pum pum pum

> Lines starting with "> " are a chorus
> and get highlighted while singing

## Verse 3        ← optional small label above a verse

Little baby, pa rum pum pum pum
```

- A **blank line** starts a new verse; each line break is kept as written.
- `*italics*` shows softer (good for echo parts), `**bold**` shows in the accent color.
- To label a verse or refrain, put it in bold on the line above: `**Verse 2**` (or `> **Refrain**` inside a chorus).
- The song list shows `description` (`summary` also works) under the title. Without one, it shows the first lyric line, skipping labels.
- The list is sorted by title automatically.

You can add songs right on GitHub (**Add file → Create new file** in `src/content/songs/`). Committing to `main` deploys the site. If a song file is missing its title or has broken frontmatter, the build fails with a message naming the file, and the live site stays as it was.

## Project structure

Organized after bulletproof-react, scaled to a small app. Code flows one way: **shared → features → app**.

```
src/
├── app/                 # Application layer: providers, router, route screens
│   ├── index.tsx        #   <App /> (providers + router)
│   ├── provider.tsx     #   Theme + tooltip providers
│   ├── router.tsx       #   Route table (lazy-loaded routes)
│   └── routes/          #   Screens that compose features
├── components/          # Shared components (no feature knowledge)
│   ├── ui/              #   shadcn/ui primitives, themed (see below)
│   ├── festive/         #   Christmas pieces: StringLights, Snowfall, OrnamentDivider, SongbookLogo
│   ├── layouts/         #   PageLayout (sticky header + thumb-reach footer)
│   ├── theme/           #   ThemeProvider + day/night toggle
│   └── errors/          #   Route error screen
├── config/paths.ts      # All route paths in one place
├── content/songs/       # 🎵 One Markdown file per song
├── features/songs/      # Everything song-specific
│   ├── api/             #   getSongs / getSong / getAdjacentSongs
│   ├── components/      #   SongList, SongSearch, SongLyrics, SongNavigation, …
│   ├── hooks/           #   useLyricsSize, useSongShortcuts
│   ├── types/
│   └── utils/           #   parse-song (frontmatter), search-songs
├── hooks/               # Shared hooks: useLocalStorage, useWakeLock
├── lib/utils.ts         # cn() class helper
└── testing/             # Test setup + renderApp() helper
vite/songs-plugin.ts     # Parses song Markdown at build time
```

Following bulletproof-react's guidance:

- **Import boundaries are enforced by the linter** (`.oxlintrc.json`): shared code can't import features or the app layer, and features can't import the app layer or each other.
- **No barrel `index.ts` files.** Import modules directly so Vite can tree-shake and split code. For example, the Markdown renderer only loads on the lyrics screen.
- Absolute imports with `@/` and kebab-case file names.

> Linting uses [oxlint](https://oxc.rs) rather than ESLint, because typescript-eslint doesn't support TypeScript 7 yet.

## The Christmas theme

The look comes from CSS variables in [`src/index.css`](src/index.css), so every shadcn component picks it up automatically.

| Token | Light (snowy page) | Dark (night caroling) |
| --- | --- | --- |
| `primary` | evergreen | gold |
| `destructive` / festive | cranberry | cranberry |
| `ring` | gold | gold |
| `background` | warm snow | midnight pine |

The festive palette is also available as Tailwind colors: `bg-evergreen`, `text-cranberry`, `border-gold`, `bg-snow`.

Additions to the shadcn components:

- `Button`: `variant="festive"` (cranberry with a gold glow), plus `size="touch"` and `size="icon-touch"` for 44px phone targets
- `Badge`: `variant="holly" | "berry" | "gold"`

Fonts: **Fraunces** for headings, **Lora** for lyrics, **Geist** for the interface. Snowfall and twinkling lights turn off for anyone who has *reduce motion* switched on.

Add more shadcn components with `npx shadcn@latest add <component>`. They'll pick up the theme automatically.

## Deployment

[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) runs on every push and pull request:

1. `npm ci` → lint → test → build
2. On `main` only: publish `dist/` to GitHub Pages

Pull requests get the same checks without deploying, so a broken song file gets caught before it goes live.

**One-time setup** (replaces the old manual copy to the `gh-pages` branch):

1. Merge this work into `main`.
2. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Re-run the workflow (Actions tab → *Build & deploy* → *Run workflow*) or push any commit.
4. The custom domain stays in **Settings → Pages → Custom domain**. A `CNAME` file isn't needed with Actions deploys.
5. Once the site is live, the `gh-pages` branch and the `christmas-songbook-pages` folder can be deleted.

Hosting at `https://<user>.github.io/christmas-songbook/` instead of a custom domain? Add a repository variable `VITE_BASE_PATH` = `/christmas-songbook/` (**Settings → Secrets and variables → Actions → Variables**).

Deep links like `/songs/silent-night` work on GitHub Pages because the build also writes the app as `404.html`.

### Other free hosts

GitHub Pages is a good fit and needs nothing new. If you want **preview links for every pull request** (handy when a friend proposes a new song), [Cloudflare Pages](https://pages.cloudflare.com) or [Netlify](https://www.netlify.com) do that on their free tiers. Connect the repo with build command `npm run build` and output folder `dist`.
