#!/usr/bin/env node
// Creates a new song file:  npm run new-song -- "Little Drummer Boy"
import fs from 'node:fs'
import path from 'node:path'

const title = process.argv.slice(2).join(' ').trim()
if (!title) {
  console.error('Usage: npm run new-song -- "Song Title"')
  process.exit(1)
}

const slug = title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[̀-ͯ]/g, '')
  .replace(/['’!,.?]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')

const file = path.join('src', 'content', 'songs', `${slug}.md`)
if (fs.existsSync(file)) {
  console.error(`${file} already exists.`)
  process.exit(1)
}

fs.writeFileSync(
  file,
  `---
title: ${JSON.stringify(title)}
---

First line of the first verse
Second line of the first verse

> Chorus lines start with "> "
> so they stand out while singing

Next verse after a blank line
`,
)
console.log(`Created ${file}. Add the lyrics, then run "npm run dev" to see it.`)
