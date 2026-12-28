import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const pages = [
  '/',
  '/products',
  '/products/infection-control',
  '/products/surgical',
  '/products/medical-equipment',
  '/products/wound-care',
  '/products/iv-infusion',
  '/products/catheterisation',
  '/products/respiratory',
  '/products/patient-care',
  '/about',
  '/contact',
  '/quote',
]

const phone = { viewport: { width: 360, height: 780 }, isMobile: true, hasTouch: true }

// WhatsApp buttons open wa.me in a new tab. Answer those requests locally so
// the tests check the message without needing the internet.
async function stubWhatsApp(ctx: BrowserContext) {
  await ctx.route(/^https:\/\/(wa\.me|api\.whatsapp\.com)\//, (route) =>
    route.fulfill({ contentType: 'text/html', body: '<title>WhatsApp</title>' }),
  )
}

test.beforeEach(async ({ context }) => stubWhatsApp(context))

async function settle(page: Page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.querySelectorAll('[data-reveal]').forEach((e) => e.classList.add('is-in')))
}

test.describe('every page', () => {
  for (const path of pages) {
    test(`${path}: no sideways scroll at 360px, no console errors, one h1`, async ({ browser }) => {
      const ctx = await browser.newContext(phone)
      const page = await ctx.newPage()
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(String(e)))
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
      await page.goto(path)
      await settle(page)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow, 'horizontal overflow in px').toBeLessThanOrEqual(0)
      await expect(page.locator('h1')).toHaveCount(1)
      expect(errors).toEqual([])
      await ctx.close()
    })

    test(`${path}: passes axe (WCAG 2.1 AA)`, async ({ page }) => {
      await page.goto(path)
      await settle(page)
      await page.waitForTimeout(400)
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
      const summary = results.violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.nodes[0]?.target.join(' ')}`)
      expect(summary).toEqual([])
    })
  }
})

test('unique titles and descriptions', async ({ page }) => {
  const seen = new Set<string>()
  for (const path of pages) {
    await page.goto(path)
    const title = await page.title()
    const description = await page.locator('meta[name="description"]').getAttribute('content')
    expect(seen.has(title), `duplicate title ${title}`).toBe(false)
    seen.add(title)
    expect(description?.length ?? 0).toBeGreaterThan(80)
  }
})

test.describe('search engines', () => {
  const domain = 'https://www.optima-industrial-solutions.com'
  const indexed = pages.filter((p) => p !== '/quote')

  test('every indexed page: brand in a short title, canonical on the domain, valid structured data', async ({ page }) => {
    for (const path of indexed) {
      await page.goto(path)
      const title = await page.title()
      expect(title, path).toContain('Optima Industrial Solutions')
      expect(title.length, `${path} title is ${title.length} chars`).toBeLessThanOrEqual(60)
      const description = (await page.locator('meta[name="description"]').getAttribute('content')) ?? ''
      expect(description.length, `${path} description`).toBeGreaterThanOrEqual(110)
      expect(description.length, `${path} description`).toBeLessThanOrEqual(160)
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', path === '/' ? `${domain}/` : `${domain}${path}`)
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /^index, follow/)

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents()
      const data = blocks.map((b) => JSON.parse(b))
      const graph = data.find((d) => d['@graph'])['@graph']
      const business = graph.find((n: { '@type': string }) => n['@type'] === 'LocalBusiness')
      expect(business.name).toBe('Optima Industrial Solutions Limited')
      expect(business.alternateName).toContain('Optima Industrial Solutions')
      expect(business.address.addressLocality).toBe('Kitwe')
      expect(business.logo.url).toBe(`${domain}/logo.png`)
      expect(graph.find((n: { '@type': string }) => n['@type'] === 'WebSite').name).toBe('Optima Industrial Solutions')
      if (path !== '/') {
        const crumbs = data.find((d) => d['@type'] === 'BreadcrumbList')
        expect(crumbs, `${path} breadcrumbs`).toBeTruthy()
        expect(crumbs.itemListElement.at(-1).item).toBe(`${domain}${path}`)
      }
    }
  })

  test('home page names the company in visible text', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('main')).toContainText('Optima Industrial Solutions')
    await page.goto('/about')
    await expect(page.locator('h1')).toContainText('Optima Industrial Solutions')
  })

  test('quote list is kept out of the index; sitemap, robots, logo and icons are served', async ({ page, request }) => {
    await page.goto('/quote')
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)

    const robots = await (await request.get('/robots.txt')).text()
    expect(robots).toContain(`Sitemap: ${domain}/sitemap-index.xml`)
    expect(robots).toContain('Disallow: /quote')

    const sitemap = await (await request.get('/sitemap-0.xml')).text()
    const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
    expect(locs).not.toContain(`${domain}/quote`)
    for (const path of indexed) expect(locs).toContain(path === '/' ? `${domain}/` : `${domain}${path}`)
    expect(sitemap).toContain('<lastmod>')

    for (const file of ['/logo.png', '/favicon.ico', '/favicon.svg', '/icon-192.png', '/icon-512.png', '/apple-touch-icon.png']) {
      const res = await request.get(file)
      expect(res.status(), file).toBe(200)
    }
    const manifest = await (await request.get('/site.webmanifest')).json()
    expect(manifest.name).toBe('Optima Industrial Solutions')
  })
})

test.describe('home page top', () => {
  test('white page under the blue header, new headline and WhatsApp Us first', async ({ page }) => {
    await page.goto('/')
    await settle(page)
    const bg = (sel: string) => page.locator(sel).evaluate((el) => getComputedStyle(el).backgroundColor)
    expect(await bg('[data-header]')).toBe('rgb(51, 51, 153)')
    expect(await bg('[data-hero]')).toBe('rgb(255, 255, 255)')
    await expect(page.locator('h1')).toHaveText(/Premium Medical Suppliers to the\s+Healthcare\s+Industry\./)
    const actions = page.locator('.hero__actions a')
    await expect(actions.first()).toHaveText('WhatsApp Us')
    await expect(actions.first()).toHaveAttribute('href', /^https:\/\/wa\.me\//)
    expect(await actions.first().evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(51, 51, 153)')
    await expect(actions.nth(1)).toHaveText('Start a quote list')
    await expect(actions.nth(1)).toHaveAttribute('href', '/products')
    await expect(page.getByText('Pick a Department to get a sneak peek.')).toBeVisible()
  })

  test('popular searches sit on one row that scrolls sideways without a scrollbar', async ({ browser }) => {
    for (const width of [360, 1280]) {
      const ctx = await browser.newContext({ viewport: { width, height: 800 } })
      const page = await ctx.newPage()
      await page.goto('/')
      const row = page.locator('[data-site-search-examples]')
      const tops = await row.locator('li').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)))
      expect(new Set(tops).size, `chips on one row at ${width}px`).toBe(1)
      const style = await row.evaluate((el) => ({ x: getComputedStyle(el).overflowX, bar: getComputedStyle(el).scrollbarWidth }))
      expect(style).toEqual({ x: 'auto', bar: 'none' })
      if (width === 360) expect(await row.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      expect(overflow).toBeLessThanOrEqual(0)
      await ctx.close()
    }
  })

  test('WhatsApp buttons are brand blue with the WhatsApp icon', async ({ page }) => {
    // The quote page's send button only shows once the list has something on it.
    await page.goto('/products/infection-control')
    await page.getByRole('button', { name: /Add to quote: Medical Examination Gloves/ }).click()
    for (const [path, name] of [
      ['/quote', 'Send on WhatsApp'],
      ['/contact', 'Send on WhatsApp'],
      ['/products/surgical', 'Ask on WhatsApp'],
    ]) {
      await page.goto(path)
      const button = page.locator('.btn--whatsapp', { hasText: name })
      await expect(button, path).toBeVisible()
      expect(await button.evaluate((el) => getComputedStyle(el).backgroundColor), path).toBe('rgb(51, 51, 153)')
      await expect(button.locator('svg.btn__icon')).toHaveCount(1)
    }
  })

  test('phones: the four circles sit small beside the headline', async ({ browser }) => {
    for (const width of [360, 390, 412]) {
      const ctx = await browser.newContext({ ...phone, viewport: { width, height: 800 } })
      const page = await ctx.newPage()
      await page.goto('/')
      await settle(page)
      const h1 = (await page.locator('.hero h1').boundingBox())!
      const visual = (await page.locator('.hero__visual').boundingBox())!
      expect(visual.width, `circles size at ${width}px`).toBeLessThan(160)
      expect(visual.x, 'circles to the right of the headline').toBeGreaterThan(h1.x + h1.width - 1)
      const middle = visual.y + visual.height / 2
      expect(middle).toBeGreaterThan(h1.y)
      expect(middle).toBeLessThan(h1.y + h1.height + 40)
      await expect(page.locator('.hero__badge #hero-mark')).toBeVisible()
      await ctx.close()
    }
  })

  test('no Google Maps links', async ({ page }) => {
    for (const path of ['/', '/contact']) {
      await page.goto(path)
      await expect(page.locator('a[href*="google.com/maps"]')).toHaveCount(0)
    }
  })

  test('search: suggestions while typing, Enter opens the filtered products page', async ({ browser }) => {
    const ctx = await browser.newContext(phone)
    const page = await ctx.newPage()
    await page.goto('/')
    await settle(page)
    await expect(page.locator('.site-search__examples a').first()).toHaveText(/Surgical gowns/)
    const input = page.getByRole('searchbox', { name: 'Search products' })
    await input.fill('medical gowns')
    const results = page.locator('[data-site-search-results] a')
    await expect(results.first()).toContainText('Gowns')
    await expect(page.locator('[data-site-search-status]')).toHaveText(/2 results/)
    await input.press('ArrowDown')
    await expect(results.first()).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(page.locator('[data-site-search-panel]')).toBeHidden()
    await input.fill('foley')
    await expect(results.filter({ hasText: 'Urinary Catheters' })).toHaveCount(1)
    await input.fill('stethoscope')
    await expect(page.locator('[data-site-search-all]')).toHaveText(/Ask us about “stethoscope” on WhatsApp/)
    await input.fill('medical gowns')
    await input.press('Enter')
    await expect(page).toHaveURL(/\/products\?q=medical\+gowns/)
    await expect(page.locator('[data-filter-item]:not([hidden])')).toHaveCount(2)
    await expect(page.locator('[data-filter-item]:not([hidden]) .plate__label').first()).toHaveText('Surgical Gowns')
    await ctx.close()
  })
})

test('products page leads with surgical wear, infection control, gloves and waste containers, two per row on phones', async ({ browser }) => {
  const ctx = await browser.newContext(phone)
  const page = await ctx.newPage()
  await page.goto('/products')
  await settle(page)
  const labels = await page.locator('[data-filter-item] .plate__label').allTextContents()
  expect(labels.slice(0, 4)).toEqual(['Surgical Gowns', 'Protective Gowns', 'Disinfection Products and Sterilisation Pouches', 'Medical Examination Gloves'])
  expect(labels).toHaveLength(60)
  const boxes = await page.locator('[data-filter-item]').evaluateAll((els) => els.slice(0, 4).map((e) => e.getBoundingClientRect().top))
  expect(boxes[0]).toBe(boxes[1])
  expect(boxes[2]).toBe(boxes[3])
  expect(boxes[2]).toBeGreaterThan(boxes[0])
  await page.goto('/products/surgical')
  await settle(page)
  await page.waitForTimeout(900)
  const cells = await page.locator('.plates__cell').evaluateAll((els) => els.slice(0, 2).map((e) => e.getBoundingClientRect().top))
  expect(cells[0]).toBe(cells[1])
  await ctx.close()
})

test('quote list: add from catalogue, count updates, edit and build the message', async ({ browser }) => {
  const ctx = await browser.newContext(phone)
  await stubWhatsApp(ctx)
  const page = await ctx.newPage()
  await page.goto('/products/infection-control')
  await settle(page)
  const gloves = page.getByRole('button', { name: /Add to quote: Medical Examination Gloves/ })
  await gloves.click()
  await expect(gloves).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('button', { name: /Add to quote: Sharps Disposal/ }).click()
  await expect(page.locator('.mobile-bar [data-quote-count]')).toHaveText('2')
  await page.getByRole('button', { name: /Add to quote: Surgical Masks/ }).click()
  await expect(page.locator('.mobile-bar [data-quote-count]')).toHaveText('3')

  await page.goto('/quote')
  await settle(page)
  await expect(page.locator('.qrow')).toHaveCount(3)
  await page.getByRole('button', { name: 'More' }).first().click()
  await page.getByLabel('Note for Medical Examination Gloves').fill('size M')
  await page.getByLabel('Your name').fill('Test Nurse')
  await page.getByLabel(/Hospital, clinic or company/).fill('Kitwe Clinic')
  await page.locator('summary').click()
  const message = await page.locator('[data-preview]').textContent()
  expect(message).toContain('- 2 x Medical Examination Gloves (size M)')
  expect(message).toContain('- 1 x Surgical Masks')
  expect(message).toContain('From: Test Nurse, Kitwe Clinic')

  // Removing an item
  await page.getByRole('button', { name: 'Remove Surgical Masks' }).click()
  await expect(page.locator('.qrow')).toHaveCount(2)
  await expect(page.locator('.mobile-bar [data-quote-count]')).toHaveText('2')

  // WhatsApp link carries the list
  const [popup] = await Promise.all([
    page.waitForEvent('popup'),
    page.getByRole('button', { name: 'Send on WhatsApp' }).click(),
  ])
  expect(decodeURIComponent(popup.url()).replaceAll('+', ' ')).toContain('Medical Examination Gloves (size M)')
  await ctx.close()
})

test('quote form asks for a name before sending', async ({ page }) => {
  await page.goto('/products/infection-control')
  await settle(page)
  await page.getByRole('button', { name: /Add to quote: Medical Examination Gloves/ }).click()
  await page.goto('/quote')
  await settle(page)
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click()
  await expect(page.getByText('Add your name so we know who the quote is for.')).toBeVisible()
  await expect(page.getByLabel('Your name')).toBeFocused()
})

test('products filter and search', async ({ page }) => {
  await page.goto('/products')
  await settle(page)
  const visible = page.locator('[data-filter-item]:not([hidden])')
  await expect(visible).toHaveCount(60)
  await page.getByRole('button', { name: 'Wound care', exact: true }).click()
  await expect(visible).toHaveCount(8)
  await expect(page).toHaveURL(/dept=wound-care/)
  await page.getByRole('button', { name: 'All', exact: true }).click()
  await page.getByLabel('Search products').fill('ventilator')
  await expect(visible).toHaveCount(2)
  await page.getByLabel('Search products').fill('foley')
  await expect(visible).toHaveCount(1)
  await page.getByLabel('Search products').fill('zzzz')
  await expect(page.getByText(/Nothing matches/)).toBeVisible()
  // A shared filtered link opens filtered
  await page.goto('/products?dept=surgical')
  await settle(page)
  await expect(visible).toHaveCount(6)
})

test('home department tabs work with mouse and keyboard', async ({ page }) => {
  await page.goto('/')
  await settle(page)
  const panel = (slug: string) => page.locator(`#panel-${slug}`)
  await expect(panel('infection-control')).toBeVisible()
  await expect(panel('surgical')).toBeHidden()
  await page.getByRole('tab', { name: /Surgical Consumables/ }).click()
  await expect(panel('surgical')).toBeVisible()
  await expect(panel('infection-control')).toBeHidden()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: /Medical Equipment/ })).toBeFocused()
  await expect(panel('medical-equipment')).toBeVisible()
})

test('client-side navigation keeps the header and quote count', async ({ page }) => {
  await page.goto('/products/infection-control')
  await settle(page)
  await page.getByRole('button', { name: /Add to quote: Medical Examination Gloves/ }).click()
  const header = await page.locator('[data-header]').elementHandle()
  await page.locator('.site-nav').getByRole('link', { name: 'About' }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator('h1')).toContainText('medical supplier')
  // Same header element survived the navigation
  expect(await header!.evaluate((el) => el.isConnected)).toBe(true)
  await expect(page.locator('[data-header] [data-quote-count]')).toHaveText('1')
  await expect(page.locator('.site-nav a[aria-current="page"]')).toHaveText('About')
})

test('mobile menu opens, traps nothing, closes on Escape', async ({ browser }) => {
  const ctx = await browser.newContext(phone)
  const page = await ctx.newPage()
  await page.goto('/')
  await settle(page)
  const button = page.getByRole('button', { name: 'Menu' })
  await button.click()
  await expect(button).toHaveAttribute('aria-expanded', 'true')
  await expect(page.locator('#site-menu').getByRole('link', { name: 'Wound care' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await button.click()
  await page.locator('#site-menu').getByRole('link', { name: 'Contact' }).click()
  await expect(page).toHaveURL(/\/contact$/)
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await ctx.close()
})

test('contact form validates and opens WhatsApp with the message', async ({ page }) => {
  await page.goto('/contact?topic=autoclave%20maintenance')
  await settle(page)
  await expect(page.getByLabel('What do you need?')).toHaveValue('About autoclave maintenance: ')
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click()
  await expect(page.getByText('Add your name so we know who to reply to.')).toBeVisible()
  await page.getByLabel('Your name').fill('Theatre Sister')
  await page.getByLabel('What do you need?').fill('Two IV stands')
  const [popup] = await Promise.all([page.waitForEvent('popup'), page.getByRole('button', { name: 'Send on WhatsApp' }).click()])
  expect(decodeURIComponent(popup.url()).replaceAll('+', ' ')).toContain('Two IV stands')
  await expect(page.getByText(/WhatsApp should now be open/)).toBeVisible()
})

test('hero mark morphs into a red cross on scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.waitForTimeout(1500)
  const fill = () => page.locator('#hero-mark [data-blade="1"]').getAttribute('fill')
  expect(await fill()).toBe('#006b3c')
  await page.mouse.wheel(0, 500)
  await page.waitForTimeout(400)
  expect(await fill()).toBe('#e30613')
})

test('header tucks away on scroll down and returns on scroll up', async ({ page }) => {
  await page.goto('/products')
  await settle(page)
  const header = page.locator('[data-header]')
  await page.mouse.wheel(0, 900)
  await expect(header).toHaveClass(/is-tucked/)
  await page.mouse.wheel(0, -200)
  await expect(header).not.toHaveClass(/is-tucked/)
})

test('department row on phones: active tab centred, marker and rail shown', async ({ browser }) => {
  const ctx = await browser.newContext(phone)
  const page = await ctx.newPage()
  await page.goto('/')
  await settle(page)
  const track = page.locator('.depts__tabs')
  await expect(page.locator('.depts__rail')).toBeVisible()
  await page.getByRole('tab', { name: /Wound Care Consumables/ }).click()
  await page.waitForTimeout(700)
  const centred = await page.evaluate(() => {
    const t = document.querySelector('.depts__tabs')!.getBoundingClientRect()
    const a = document.querySelector('#tab-wound-care')!.getBoundingClientRect()
    return Math.abs(a.left + a.width / 2 - (t.left + t.width / 2))
  })
  expect(centred).toBeLessThan(24)
  const marker = await page.locator('.depts__tabs .scroller__indicator').boundingBox()
  const tab = await page.locator('#tab-wound-care').boundingBox()
  expect(Math.abs(marker!.x - tab!.x)).toBeLessThan(2)
  expect(Math.abs(marker!.width - tab!.width)).toBeLessThan(2)
  // Each department photo stays inside its circle frame
  const lens = await page.locator('#panel-wound-care .dept-panel__lens').boundingBox()
  expect(lens!.width).toBeLessThan(130)
  await expect(track).toBeVisible()
  await ctx.close()
})

test('reduced motion: content is visible and nothing animates', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('/')
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => window.scrollTo(0, 1200))
  const hidden = await page.evaluate(
    () => [...document.querySelectorAll('[data-reveal]')].filter((e) => getComputedStyle(e).opacity === '0').length,
  )
  expect(hidden).toBe(0)
  await ctx.close()
})

test('every page has a link-preview card that loads', async ({ page, request }) => {
  for (const path of pages) {
    await page.goto(path)
    const image = await page.locator('meta[property="og:image"]').getAttribute('content')
    const width = await page.locator('meta[property="og:image:width"]').getAttribute('content')
    expect(image, `${path} og:image`).toMatch(/^https?:\/\/.+\/og\/[a-z-]+\.jpg$/)
    expect(width).toBe('1200')
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/)
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')
    // Fetch the card from this server (the absolute host may not exist locally).
    const res = await request.get(new URL(image!).pathname)
    expect(res.status(), `${path} card`).toBe(200)
    expect(res.headers()['content-type']).toContain('image/jpeg')
    expect((await res.body()).length).toBeLessThan(300_000)
  }
})

test('photos and captions stay inside their boxes on phones', async ({ browser }) => {
  for (const width of [360, 390, 412]) {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, isMobile: true, hasTouch: true })
    const page = await ctx.newPage()
    for (const path of ['/', '/products', '/products/infection-control', '/products/medical-equipment']) {
      await page.goto(path)
      await settle(page)
      // Load every lazy image before measuring.
      await page.evaluate(async () => {
        for (const img of document.querySelectorAll('img')) {
          img.loading = 'eager'
          if (!img.complete) await new Promise((r) => img.addEventListener('load', r, { once: true }))
        }
      })
      await page.waitForTimeout(950) // let reveal zoom settle
      const spills = await page.evaluate(() => {
        const out: string[] = []
        const inside = (a: DOMRect, b: DOMRect) =>
          a.left >= b.left - 1 && a.right <= b.right + 1 && a.top >= b.top - 1 && a.bottom <= b.bottom + 1
        for (const well of document.querySelectorAll('.plate__well, .flow__img, .cssd__img')) {
          const img = well.querySelector('img')
          if (img && !inside(img.getBoundingClientRect(), well.getBoundingClientRect()))
            out.push(`img in ${well.className}: ${img.getAttribute('alt')}`)
        }
        for (const card of document.querySelectorAll('.flow__station, .plate, .cssd__card')) {
          for (const child of card.children)
            if (!inside(child.getBoundingClientRect(), card.getBoundingClientRect()))
              out.push(`${child.className} spills out of ${card.className}`)
        }
        return out
      })
      expect(spills, `${path} at ${width}px`).toEqual([])
    }
    await ctx.close()
  }
})
