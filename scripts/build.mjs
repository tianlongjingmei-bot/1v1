import { mkdtemp, readFile, rmdir, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { build } from 'vite'
import siteConfiguration from '../.figma/make/site.json' with { type: 'json' }

const { values } = parseArgs({ options: { base: { type: 'string' } } })
const site = new URL(process.env.SITE_URL || siteConfiguration.url)
if (site.protocol !== 'https:' || site.search || site.hash || site.username || site.password) {
  throw new Error('SITE_URL must be the public HTTPS homepage URL')
}
site.pathname = site.pathname.replace(/\/?$/, '/')
const base = values.base ?? site.pathname

await build({ base })

const ssrBuild = await build({
  configFile: false,
  plugins: [react()],
  base,
  build: { ssr: 'src/entry-server.tsx', write: false, copyPublicDir: false },
})
const ssrOutput = Array.isArray(ssrBuild) ? ssrBuild[0] : ssrBuild
const serverEntry = ssrOutput.output.find((item) => item.type === 'chunk' && item.isEntry)
if (!serverEntry) throw new Error('Missing server entry')

const temp = await mkdtemp('.tmp-prerender-')
const serverFile = join(process.cwd(), temp, 'entry.mjs')
try {
  await writeFile(serverFile, serverEntry.code)
  const { render } = await import(pathToFileURL(serverFile).href)
  const htmlPath = 'dist/index.html'
  let html = await readFile(htmlPath, 'utf8')
  if (!html.includes('<!-- app-html -->')) throw new Error('Missing prerender slot')
  html = html.replace('<!-- app-html -->', () => render())
  const canonical = site.href.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
  html = html.replace('</head>', () => `  <link rel="canonical" href="${canonical}">\n  </head>`)
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical}</loc></url></urlset>\n`)
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.href}sitemap.xml\n`)
  await writeFile(htmlPath, html)
} finally {
  await unlink(serverFile).catch((error) => { if (error.code !== 'ENOENT') throw error })
  await rmdir(temp)
}
