/// <reference types="vitest/config" />
import fs from 'node:fs'
import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

import { songsPlugin } from './vite/songs-plugin'

/**
 * Static hosts (GitHub Pages) don't know about client-side routes, so a
 * refresh on /songs/silent-night would 404. Serving the app as 404.html too
 * lets the router take over on any deep link.
 */
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      fs.copyFileSync(path.join(outDir, 'index.html'), path.join(outDir, '404.html'))
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // "/" for a custom domain; set VITE_BASE_PATH=/repo-name/ for user.github.io/repo-name/
  base: process.env.VITE_BASE_PATH ?? '/',
  plugins: [songsPlugin(), react(), tailwindcss(), spaFallback()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/testing/setup-tests.ts',
    css: false,
  },
})
