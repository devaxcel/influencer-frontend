// Build ke baad: index.html sirf home page hai (us ka canonical / hreflang / text).
// app.html  -> login, dashboard waghera (SPA routes): home wali cheezein nikal kar khali dhancha
// 404.html  -> jo address kisi route se na mile: Vercel isay asal "404" status ke saath deta hai
import { readFileSync, writeFileSync } from 'node:fs'

const home = readFileSync('dist/index.html', 'utf8')

function replaceRoot(html, inner) {
  const open = /<div\s+id="root"[^>]*>/i.exec(html)
  if (!open) throw new Error('spa-shell: <div id="root"> not found')
  const start = open.index + open[0].length
  const divs = /<\/?div\b/gi
  divs.lastIndex = start
  let depth = 1
  let match
  while ((match = divs.exec(html))) {
    depth += match[0][1] === '/' ? -1 : 1
    if (depth === 0) return html.slice(0, start) + inner + html.slice(match.index)
  }
  throw new Error('spa-shell: <div id="root"> is not closed')
}

const app = replaceRoot(home, '')
  .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
  .replace(/<link\s+rel="alternate"\s+hreflang="[^"]*"[^>]*>\s*/gi, '')
  .replace(/<script type="application\/ld\+json" id="ld-faq-home">[\s\S]*?<\/script>\s*/i, '')

const notFound = app
  .replace(/<title>[\s\S]*?<\/title>/i, '<title>Page not found | Influnexa</title>')
  .replace(/<\/head>/i, '  <meta name="robots" content="noindex, follow" />\n  </head>')

writeFileSync('dist/app.html', app)
writeFileSync('dist/404.html', notFound)
console.log('spa-shell: wrote dist/app.html and dist/404.html')
