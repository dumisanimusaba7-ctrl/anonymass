import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'

// The public address of the site. Vercel serves it on www; the bare domain
// and the .vercel.app address both redirect there. Canonical links, the
// sitemap, structured data and link previews must all use this exact address,
// or Search Console reports "page with redirect". PUBLIC_SITE_URL overrides it
// (for a staging copy, for example).
const site = (process.env.PUBLIC_SITE_URL || 'https://www.optima-industrial-solutions.com').replace(/\/$/, '')

if (process.env.VERCEL) console.log(`[optima] Canonical URLs, sitemap and link previews use ${site}`)

export default defineConfig({
  site,
  trailingSlash: 'never',
  integrations: [
    sitemap({
      // The quote list is personal to each visitor and is not indexed.
      filter: (page) => !/\/quote\/?$/.test(page),
      lastmod: new Date(),
    }),
  ],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  build: { inlineStylesheets: 'auto' },
})
