// Generates public/robots.txt and public/sitemap.xml from VITE_SITE_URL.
import { writeFileSync } from 'node:fs'
import { loadEnv } from 'vite'

const env = loadEnv('production', process.cwd(), 'VITE_')
const site = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || '').replace(/\/$/, '')

if (!site) {
  writeFileSync('public/robots.txt', 'User-agent: *\nAllow: /\n')
  console.warn('[seo] VITE_SITE_URL is not set: wrote robots.txt without a sitemap and skipped sitemap.xml.')
} else {
  writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`)
  writeFileSync(
    'public/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
  )
  console.log(`[seo] wrote robots.txt and sitemap.xml for ${site}`)
}
