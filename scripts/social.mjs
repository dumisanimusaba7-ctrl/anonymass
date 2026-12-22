// Regenerates the link-preview cards (public/og/*.jpg) and PNG icons.
// Usage: node scripts/social.mjs   (set CHROMIUM_PATH if Playwright's browser is elsewhere)
//
// Each card is 1200×630 JPEG, well under WhatsApp's preview size limit.
import { chromium } from 'playwright'
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'

const cards = [
  { id: 'home', title: 'Ward, theatre and lab supplies', sub: 'Build a quote list and send it on WhatsApp.', a: 'lab-glassware.jpg', fit: 'cover', b: 'monitors-ultrasound.jpg' },
  { id: 'products', title: 'Every category, one quote list', sub: 'Diagnostics, theatre, wards, sterile services, consumables and lab ware.', a: 'hospital-furniture.jpg', b: 'gloves.jpg' },
  { id: 'diagnostics', title: 'Diagnostics and monitoring', sub: 'Patient monitors, ultrasound, ECG and radiology equipment.', a: 'medical-equipment.jpg', b: 'radiology.jpg' },
  { id: 'theatre', title: 'Theatre and surgery', sub: 'Instruments, anaesthesia products, operating tables and theatre seating.', a: 'surgical-instruments.jpg', fit: 'cover', b: 'anaesthesia.jpg' },
  { id: 'wards', title: 'Wards and patient care', sub: 'Hospital beds, trolleys, plinths, wheelchairs and first aid.', a: 'hospital-furniture.jpg', b: 'first-aid.jpg' },
  { id: 'sterile-services', title: 'Sterile services and storage', sub: 'Packing tables, pouch sealers, autoclaves, sterile shelving and fridges.', a: 'autoclave.jpg', b: 'packing-table.jpg' },
  { id: 'consumables', title: 'Consumables and PPE', sub: 'Gloves, gauze, infection control, waste bins, uniforms and shoes.', a: 'gloves.jpg', b: 'gauze-bandages.jpg' },
  { id: 'laboratory', title: 'Laboratory ware and chemicals', sub: 'Chemicals, glassware and plasticware, listed item by item.', a: 'lab-glassware.jpg', fit: 'cover' },
  { id: 'sterile-room', title: 'From the packing table to the sterile store', sub: 'Autoclave supply, installation and maintenance.', a: 'autoclave.jpg', b: 'pouch-sealer.jpg' },
  { id: 'about', title: 'A medical supplier in Kitwe', sub: 'Optima Industrial Solutions Limited, Light Industrial Area, Kitwe, Zambia.' },
  { id: 'contact', title: 'Call, message or visit', sub: '+260 966 897076 · +260 770 905057' },
]

const root = fileURLToPath(new URL('..', import.meta.url))
const template = pathToFileURL(`${root}scripts/social.html`).href
mkdirSync(`${root}public/og`, { recursive: true })

const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const { id, ...params } of cards) {
  await page.goto(`${template}?${new URLSearchParams(params)}`)
  await page.evaluate(() => document.fonts.ready)
  await page.waitForLoadState('networkidle')
  await page.screenshot({ path: `${root}public/og/${id}.jpg`, type: 'jpeg', quality: 86 })
}

// Square icons: the mark on indigo, as in the company profile.
// logo.png is the logo named in the structured data (Google needs ≥112px).
const icons = { 'logo.png': 512, 'icon-512.png': 512, 'icon-192.png': 192, 'apple-touch-icon.png': 180 }
for (const [file, size] of Object.entries(icons)) {
  await page.setViewportSize({ width: size, height: size })
  await page.goto(`${template}?icon=${size}`)
  await page.screenshot({ path: `${root}public/${file}`, clip: { x: 0, y: 0, width: size, height: size } })
}

// favicon.ico with 16, 32 and 48px images (Google shows the favicon in results
// and asks for a multiple of 48px). Rendered from favicon.svg.
const small = await browser.newPage()
const pngs = []
for (const size of [16, 32, 48]) {
  await small.setViewportSize({ width: size, height: size })
  await small.setContent(`<body style="margin:0"><img src="${pathToFileURL(root + 'public/favicon.svg').href}" width="${size}" height="${size}"></body>`)
  await small.waitForTimeout(150)
  pngs.push({ size, data: await small.screenshot({ clip: { x: 0, y: 0, width: size, height: size }, omitBackground: true }) })
}
writeFileSync(`${root}public/favicon.ico`, ico(pngs))
await browser.close()
console.log(`wrote ${cards.length} cards to public/og/, plus ${Object.keys(icons).join(', ')} and favicon.ico`)

/** Minimal .ico writer: PNG-compressed entries, supported by all browsers. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i
    header.writeUInt8(size >= 256 ? 0 : size, at)
    header.writeUInt8(size >= 256 ? 0 : size, at + 1)
    header.writeUInt8(0, at + 2) // palette
    header.writeUInt8(0, at + 3) // reserved
    header.writeUInt16LE(1, at + 4) // colour planes
    header.writeUInt16LE(32, at + 6) // bits per pixel
    header.writeUInt32LE(data.length, at + 8)
    header.writeUInt32LE(offset, at + 12)
    offset += data.length
  })
  return Buffer.concat([header, ...images.map((i) => i.data)])
}
