// Builds the printable A4 catalogue: catalogue/Optima-Industrial-Solutions-Catalogue.pdf
//   node scripts/catalogue.mjs
// Products, names and contacts come from src/data, the same files the website
// uses. Set CHROMIUM_PATH to use an existing Chrome or Chromium.
import { chromium } from '@playwright/test'
import { mkdirSync, writeFileSync, unlinkSync } from 'node:fs'
import { pathToFileURL, fileURLToPath } from 'node:url'
import QRCode from 'qrcode'
import { createServer } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const file = (p) => pathToFileURL(root + p.replace(/^\//, '')).href
const SITE = 'https://www.optima-industrial-solutions.com'
const OUT = 'catalogue/Optima-Industrial-Solutions-Catalogue.pdf'

// NOT from the 2024 company profile: these product groups come from a
// consumables list the company shared in December 2026. Confirm they are all
// supplied before sending the catalogue out, or set the flag to false.
const INCLUDE_ORDER_FORM = true
const orderForm = [
  ['Syringes and Needles', ['Disposable syringes', 'Hypodermic needles', 'Insulin syringes']],
  ['Gloves', ['Examination gloves', 'Surgical gloves', 'Sterile gloves']],
  ['PPE', ['Face masks', 'Respirators', 'Gowns', 'Aprons', 'Caps', 'Shoe covers']],
  ['Wound Care', ['Gauze', 'Cotton wool', 'Bandages', 'Dressings', 'Plaster']],
  ['IV and Infusion', ['IV cannulas', 'Infusion sets', 'Blood transfusion sets', 'IV giving sets']],
  ['Catheters', ['Foley catheters', 'Urine bags', 'Suction catheters']],
  ['Diagnostic', ['Blood lancets', 'Test strips', 'Specimen containers']],
  ['Laboratory', ['Test tubes', 'Pipettes', 'Slides', 'Sample collection tubes']],
  ['Surgical', ['Surgical blades', 'Sutures', 'Drapes', 'Surgical packs']],
  ['Infection Control', ['Disinfectants', 'Antiseptics', 'Sterilisation pouches']],
  ['Respiratory', ['Oxygen masks', 'Nasal cannulas', 'Nebuliser kits']],
  ['General Hospital', ['Kidney dishes', 'Disposable cups', 'Underpads']],
]

const vite = await createServer({ root, configFile: false, logLevel: 'error', server: { middlewareMode: true } })
const { departments } = await vite.ssrLoadModule('/src/data/catalogue.ts')
const { address, company, emails, fax, phones, whatsapp, whatsappLink } = await vite.ssrLoadModule('/src/data/site.ts')
const { BLADES, BLADE_COLOURS, toPath } = await vite.ssrLoadModule('/src/scripts/mark-geometry.ts')
await vite.close()

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const img = (name) => file(`src/assets/products/${name}`)
const mark = (size) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 100 100">${BLADES.map((p, i) => `<path d="${toPath(p)}" fill="${BLADE_COLOURS[i]}" stroke="${BLADE_COLOURS[i]}" stroke-width="4" stroke-linejoin="round"/>`).join('')}</svg>`
const qr = async (text) => await QRCode.toString(text, { type: 'svg', margin: 1, color: { dark: '#000066', light: '#ffffff' } })

const bySlug = Object.fromEntries(departments.map((d) => [d.slug, d]))
const surgicalWear = bySlug.theatre.categories.find((c) => c.slug === 'surgical-wear')
// Same priority as the website's products page.
const first = ['surgical-wear', 'infection-control', 'gloves', 'medical-waste-containers']
const all = [surgicalWear, ...bySlug.consumables.categories]
const consumables = {
  ...bySlug.consumables,
  categories: [...first.map((s) => all.find((c) => c.slug === s)), ...all.filter((c) => !first.includes(c.slug))],
}
const theatre = { ...bySlug.theatre, categories: bySlug.theatre.categories.filter((c) => c !== surgicalWear) }
const lab = bySlug.laboratory

const sections = [consumables, theatre, bySlug['sterile-services'], bySlug.diagnostics, bySlug.wards, lab]
sections.forEach((d, i) => (d.no = i + 1))

// The design follows the 2024 company profile: indigo pages, the stethoscope
// corner with its red and ice wave, photo circles, sky label bars on white
// plates and full-page photography.
const brandImg = (name) => file(`catalogue/brand/${name}`)
const sectionNames = [...sections.map((d) => d.name), ...(INCLUDE_ORDER_FORM ? ['Consumables Order Form'] : [])]

const lockup = (size = 11) =>
  `<div class="lockup" style="font-size:${size}pt">${mark('2.05em')}<span>Optima Industrial<br>Solutions Limited</span></div>`
// The profile's cover wave: an ice band with a red band inside it.
const ribbon = (cls = '') =>
  `<svg class="ribbon ${cls}" viewBox="0 0 210 14" preserveAspectRatio="none"><path d="M0 8C40 15 70 12 105 7S175 0 210 5" fill="none" stroke="#ccecff" stroke-width="5"/><path d="M0 8C40 15 70 12 105 7S175 0 210 5" fill="none" stroke="#e30613" stroke-width="2.2"/></svg>`

let pageNo = 1
const page = (body, { cls = '', chrome = true } = {}) => {
  pageNo++
  return `
  <section class="page ${cls}">
    ${chrome ? `<header>${lockup(10)}<a href="${SITE}">optima-industrial-solutions.com</a></header>` : ''}
    <main>${body}</main>
    ${chrome ? `${ribbon('foot-ribbon')}<footer><a href="${whatsappLink('Hello Optima, I would like a quote for:')}">WhatsApp ${whatsapp.display}</a><span>${pageNo}</span></footer>` : ''}
  </section>`
}

const title = (d, intro = d.intro) =>
  `<div class="title"><span>${d.no}</span><h2>${esc(d.name)}</h2><p>${esc(intro)}</p></div>`

const plate = (d, c, cls = '') => {
  const ref = `${d.no}.${d.categories.indexOf(c) + 1}`
  return `
  <article class="plate ${cls}">
    <h3><span>${esc(c.name)}</span><b>${ref}</b></h3>
    <div class="well"><img src="${file(c.image)}" alt=""></div>
    <p>${esc(c.shown)}${c.service ? ` <strong>${esc(c.service)}.</strong>` : ''}</p>
  </article>`
}
const plates = (d, list = d.categories, cls = '') => list.map((c) => plate(d, c, cls)).join('')

const cover = `
  <section class="page cover">
    <svg class="corner" viewBox="0 0 108 64">
      <defs><clipPath id="steth"><path d="M0 0H98V43.4C80 44 66 50 48 52.8S20 56.5 0 52Z"/></clipPath></defs>
      <path d="M0 0H106.6V48.8C84 50.5 68 57 50 60.4S17 64 0 60Z" fill="#ccecff"/>
      <path d="M0 0H102.6V46.4C82 48 67 54 49 57S18 61 0 56.4Z" fill="#e30613"/>
      <image href="${brandImg('stethoscope.jpg')}" x="0" y="0" width="98" height="58" preserveAspectRatio="xMidYMid slice" clip-path="url(#steth)"/>
    </svg>
    <div class="cover__lockup">${lockup(21)}</div>
    <div class="circles">
      <span class="lens a"><img src="${img('lab-glassware.jpg')}" alt=""></span>
      <span class="lens b"><img src="${brandImg('ambulance-interior.jpg')}" alt=""></span>
      <span class="lens c contain"><img src="${img('uniforms.jpg')}" alt=""></span>
      <span class="lens d contain"><img src="${img('first-aid.jpg')}" alt=""></span>
    </div>
    <div class="cover__title">
      <h1>Product<br>Catalogue</h1>
      <p>Medical Supplies</p>
    </div>
    ${ribbon('cover-ribbon')}
    <p class="cover__foot">Premium Medical Suppliers to the Healthcare Industry.</p>
  </section>`

const thumbs = [
  'gloves.jpg', 'surgical-instruments.jpg', 'autoclave.jpg', 'medical-equipment.jpg', 'hospital-furniture.jpg', 'lab-glassware.jpg', 'gauze-bandages.jpg',
]
const contentPages = [3, 4, 5, 6, 6, 7, 8]
const about = page(
  `
  <p class="statement">Medical Equipment, Consumables, Hospital Furniture, and Laboratory Supplies.</p>
  <p class="about">${esc(company.legalName)} works from ${esc(address.street)}, ${esc(address.town)}. We also install autoclaves and maintain them.</p>
  <ol class="toc">${sectionNames
    .map((n, i) => `<li><span class="thumb"><img src="${img(thumbs[i])}" alt=""></span><b>${i + 1}</b><span class="name">${esc(n)}</span><span class="pg">Page ${contentPages[i]}</span></li>`)
    .join('')}</ol>
  <div class="order">
    <h4>How to order</h4>
    <ol>
      <li>Note the reference number, for example 1.3, and the quantity you need.</li>
      <li>Send the list on WhatsApp to ${whatsapp.display} or email ${emails[0]}.</li>
      <li>We reply with prices and availability. Then you decide what to order.</li>
    </ol>
  </div>`,
  { cls: 'light' },
)

// Consumables: the four lead products large, the other three beneath.
const lead = consumables.categories.slice(0, 4)
const p3 = page(
  `${title(consumables, 'Surgical wear, infection control, gloves and waste containers first, then dressings, uniforms and theatre shoes.')}
   <div class="two lead">${plates(consumables, lead)}</div>
   <div class="three low">${plates(consumables, consumables.categories.slice(4))}</div>`,
)
const p4 = page(`${title(theatre)}<div class="two tall">${plates(theatre)}</div>`)
const sterile = bySlug['sterile-services']
const p5 = page(
  `${title(sterile)}<div class="three upright">${plates(sterile)}</div>
   <a class="service" href="${whatsappLink('Hello Optima, I would like to book an autoclave visit for: ')}"><b>Autoclave installation and maintenance</b><span>WhatsApp ${whatsapp.display} to book a visit.</span></a>`,
)
const diag = bySlug.diagnostics
const wards = bySlug.wards
const feature = (d) => `<div class="feature">${plate(d, d.categories[0], 'main')}${plate(d, d.categories[1])}${plate(d, d.categories[2])}</div>`
const p6 = page(
  `${title(diag, 'Bedside and theatre monitoring, ultrasound scanning and imaging. Replacing a unit? Tell us the make and model.')}${feature(diag)}
   ${title(wards)}${feature(wards)}`,
  { cls: 'paired' },
)

const tick = (name) => `<li><i></i><span>${esc(name)}</span><u></u></li>`
const p7 = page(
  `<div class="labphoto"><img src="${file(lab.image)}" alt=""></div>
   <div class="labpanel">
     ${lockup(10)}
     <div class="title"><span>${lab.no}</span><h2>Laboratoryware<br>and Chemicals</h2><p>Tick what you need and write the quantity.</p></div>
     ${lab.categories.map((c, i) => `<h4><span>${esc(c.name)}</span><b>${lab.no}.${i + 1}</b></h4><ul class="ticks">${c.items.map(tick).join('')}</ul>`).join('')}
     <footer><a href="${whatsappLink('Hello Optima, I would like a quote for:')}">WhatsApp ${whatsapp.display}</a><span>7</span></footer>
   </div>`,
  { cls: 'lab', chrome: false },
)

const p8 = INCLUDE_ORDER_FORM
  ? page(
      `<div class="title"><span>7</span><h2>Consumables Order Form</h2><p>Tick what you need, write the quantity, then send a photo of this page on WhatsApp.</p></div>
       <div class="fields"><span>Hospital or clinic</span><span>Contact person</span><span>Phone</span><span>Date</span></div>
       <div class="form">${orderForm.map(([g, items]) => `<div><h4>${esc(g)}</h4><ul class="ticks">${items.map(tick).join('')}</ul></div>`).join('')}</div>`,
      { cls: 'light' },
    )
  : ''

const back = `
  <section class="page back">
    <div class="back__photo"><img src="${brandImg('ambulance-stretcher.jpg')}" alt=""></div>
    ${ribbon('back-ribbon')}
    <div class="back__body">
      <div class="back__contact">
        ${lockup(18)}
        <p>${address.lines.map(esc).join('<br>')}</p>
        <p>${phones.map((p) => `<a href="${p.href}">${p.display}</a>`).join('<br>')}<br>Fax ${fax.display}</p>
        <p>${emails.map((e) => `<a href="mailto:${e}">${e}</a>`).join('<br>')}</p>
      </div>
      <div class="qrs">
        <a href="${whatsappLink('Hello Optima, I would like a quote for:')}"><span>${await qr(whatsappLink('Hello Optima, I would like a quote for:'))}</span><b>WhatsApp us</b></a>
        <a href="${SITE}/products"><span>${await qr(`${SITE}/products`)}</span><b>Browse online</b></a>
      </div>
    </div>
    <p class="back__web"><a href="${SITE}">www.optima-industrial-solutions.com</a></p>
  </section>`

const jost = file('node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2')
const saira = (w) => file(`node_modules/@fontsource/saira-extra-condensed/files/saira-extra-condensed-latin-${w}-normal.woff2`)

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8">
<title>Optima Industrial Solutions: Product Catalogue</title>
<style>
@font-face{font-family:Jost;src:url(${jost});font-weight:100 900}
@font-face{font-family:Saira;src:url(${saira(600)});font-weight:600}
@font-face{font-family:Saira;src:url(${saira(700)});font-weight:700}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Jost,sans-serif;color:#14143a;font-size:9.5pt;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}
a{color:inherit;text-decoration:none}
h1,h2,h3,h4{font-family:Saira,sans-serif;font-weight:600;line-height:1}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;background:#333399;color:#fff}
.page:last-child{break-after:auto}
.light{background:#fff;color:#14143a}

.lockup{display:flex;align-items:center;gap:.6em;font-family:Saira;font-weight:600;text-transform:uppercase;letter-spacing:.03em;line-height:1.02;color:#fff}
.lockup svg{flex:none}
header{position:absolute;left:14mm;right:14mm;top:8mm;display:flex;justify-content:space-between;align-items:center}
header>a{font-size:8pt;color:#ccecff}
.light header{top:0;left:0;right:0;background:#333399;padding:7mm 14mm}
main{position:absolute;left:14mm;right:14mm;top:24mm;height:241mm}
.light main{top:34mm;height:231mm}
.ribbon{display:block;position:absolute;left:0;width:210mm;height:14mm}
.foot-ribbon{bottom:14mm}
footer{position:absolute;left:14mm;right:14mm;bottom:6mm;display:flex;justify-content:space-between;align-items:center;font-size:9pt}
footer a{font-weight:600}
footer span{font-family:Saira;font-weight:600;font-size:14pt}
.light .foot-ribbon{display:none}
.light footer{left:0;right:0;bottom:0;background:#333399;color:#fff;padding:5mm 14mm}

.title{display:grid;grid-template-columns:auto 1fr;column-gap:4mm;align-items:start;margin-bottom:5mm}
.title>span{font-family:Saira;font-weight:700;font-size:54pt;line-height:.82;color:#ccecff;grid-row:span 2}
.title h2{font-size:27pt}
.title p{font-size:9pt;color:#dfe0f6;margin-top:1.2mm;max-width:155mm}
.light .title>span{color:#5b9bd5}
.light .title h2{color:#000066}
.light .title p{color:#4d5174}

.plate{background:#fff;color:#14143a;display:flex;flex-direction:column;min-height:0;min-width:0}
.plate h3{display:flex;justify-content:space-between;align-items:center;gap:2mm;background:#5b9bd5;color:#fff;font-size:15pt;padding:2.2mm 3mm 1.8mm;border:.8mm solid #fff;border-width:.8mm .8mm 0}
.plate h3 b{font-weight:600;font-size:11pt;flex:none}
.well{flex:1;min-height:0;position:relative}
.well img{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:calc(100% - 7mm);height:calc(100% - 5mm);object-fit:contain}
.plate p{font-size:8.2pt;line-height:1.35;color:#000066;padding:0 3mm 2.6mm}
.two,.three{display:grid;gap:4mm}
.two{grid-template-columns:repeat(2,minmax(0,1fr))}
.three{grid-template-columns:repeat(3,minmax(0,1fr))}
.lead{grid-template-rows:repeat(2,71mm)}
.low{grid-template-rows:56mm;margin-top:4mm}
.low h3{font-size:12pt}
.tall{grid-template-rows:repeat(3,69mm)}
.upright{grid-template-rows:repeat(2,86mm)}
.upright h3{font-size:12.5pt;min-height:12mm}
.service{display:grid;gap:1mm;margin-top:4mm;background:#000066;padding:5mm 6mm}
.service b{font-family:Saira;font-weight:600;font-size:19pt;line-height:1.1}
.service span{color:#ccecff}
.feature{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);grid-template-rows:repeat(2,43mm);gap:4mm}
.feature .main{grid-row:span 2}
.feature .plate:not(.main) h3{font-size:10.5pt;padding:1.4mm 2mm 1.2mm}
.feature .plate:not(.main) h3 b{font-size:9pt}
.feature .plate:not(.main) p{display:none}
.paired .title{margin:0 0 4mm}
.paired .feature{margin-bottom:6mm}

.cover .corner{position:absolute;left:0;top:0;width:108mm;height:64mm}
.cover__lockup{position:absolute;right:12mm;top:18mm}
.circles{position:absolute;inset:0}
.lens{position:absolute;border-radius:50%;overflow:hidden;background:#fff;border:1.8mm solid #ccecff}
.lens img{width:100%;height:100%;object-fit:cover}
.lens.contain img{object-fit:contain;padding:9%}
.lens.a{width:112mm;height:112mm;left:38mm;top:66mm}
.lens.b{width:66mm;height:66mm;left:134mm;top:62mm}
.lens.c{width:70mm;height:70mm;left:117mm;top:130mm}
.lens.d{width:64mm;height:64mm;left:50mm;top:158mm}
.cover__title{position:absolute;right:14mm;bottom:34mm;text-align:right}
.cover__title h1{font-size:62pt;font-weight:700;line-height:.9;text-transform:uppercase;letter-spacing:.01em}
.cover__title p{font-family:Saira;font-size:22pt;font-weight:600;color:#ccecff;margin-top:2mm}
.cover-ribbon{bottom:17mm}
.cover__foot{position:absolute;left:14mm;bottom:8mm;font-size:11pt}

.statement{font-family:Saira;font-weight:600;font-size:31pt;line-height:1.02;color:#000066;max-width:165mm}
.about{margin-top:4mm;color:#4d5174;max-width:150mm}
.toc{list-style:none;margin-top:7mm}
.toc li{display:grid;grid-template-columns:19mm 9mm 1fr auto;align-items:center;column-gap:3mm;padding:1.2mm 0;border-bottom:.3mm solid #d8dbe8}
.thumb{width:19mm;height:14mm;position:relative;overflow:hidden}
.thumb img{width:100%;height:100%;object-fit:contain}
.toc b{font-family:Saira;font-size:19pt;color:#5b9bd5}
.toc .name{font-family:Saira;font-weight:600;font-size:16pt;color:#000066}
.toc .pg{font-size:8.5pt;color:#4d5174}
.order{margin-top:8mm;background:#333399;color:#fff;padding:5mm 7mm 6mm}
.order h4{font-size:19pt;margin-bottom:2mm}
.order ol{padding-left:5mm;display:grid;gap:1.4mm}
.order li::marker{color:#ccecff;font-weight:600}

.lab main{left:0;right:0;top:0;height:297mm}
.labphoto{position:absolute;left:0;top:0;width:96mm;height:297mm}
.labphoto img{width:100%;height:100%;object-fit:cover;object-position:33% 50%}
.labpanel{position:absolute;right:0;top:0;width:114mm;height:297mm;background:#000066;padding:9mm 9mm 0}
.labpanel .title{margin:8mm 0 3mm}
.labpanel h4{display:flex;justify-content:space-between;align-items:center;background:#5b9bd5;border:.8mm solid #fff;font-size:13pt;padding:1mm 3mm .8mm;margin:3mm 0 1.4mm}
.labpanel h4 b{font-weight:600;font-size:10.5pt}
.labpanel footer{left:9mm;right:9mm}
.ticks{list-style:none}
.ticks li{display:flex;align-items:flex-end;gap:2.4mm;font-size:8.6pt;line-height:1.2;height:5.6mm}
.ticks i{width:3mm;height:3mm;border:.35mm solid currentColor;flex:none;align-self:center;margin-top:.8mm}
.ticks span{flex:1}
.ticks u{width:14mm;border-bottom:.3mm solid #8a8fc4;text-decoration:none;flex:none}

.fields{display:grid;grid-template-columns:1fr 1fr;gap:6mm 8mm;margin:2mm 0 7mm}
.fields span{border-bottom:.3mm solid #aeb2cc;padding-bottom:1mm;font-size:8.5pt;color:#4d5174}
.form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5mm 5mm}
.form h4{background:#5b9bd5;color:#fff;font-size:12.5pt;padding:1.4mm 2.5mm 1.2mm;margin-bottom:1mm}
.form .ticks li{height:5.8mm;color:#14143a}
.form .ticks i{border-color:#333399}
.form .ticks u{width:10mm;border-color:#aeb2cc}

.back__photo{position:absolute;left:0;top:0;width:210mm;height:150mm}
.back__photo img{width:100%;height:100%;object-fit:cover}
.back-ribbon{top:141mm}
.back__body{position:absolute;left:14mm;right:14mm;top:165mm;display:grid;grid-template-columns:1fr auto;gap:8mm}
.back__contact{display:grid;gap:5mm;align-content:start;font-size:10.5pt}
.qrs{display:grid;gap:5mm;justify-items:center;align-content:start}
.qrs a{display:grid;gap:1.5mm;justify-items:center}
.qrs span{width:38mm;height:38mm;background:#fff;padding:1.5mm}
.qrs svg{width:100%;height:100%}
.qrs b{font-weight:600;font-size:9pt}
.back__web{position:absolute;left:14mm;bottom:10mm;font-family:Saira;font-size:20pt;font-weight:600}
</style></head><body>${cover}${about}${p3}${p4}${p5}${p6}${p7}${p8}${back}</body></html>`

mkdirSync(`${root}catalogue`, { recursive: true })
const tmp = `${root}catalogue/.build.html`
writeFileSync(tmp, html)
const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {})
try {
  const tab = await browser.newPage({ viewport: { width: 794, height: 1123 } })
  await tab.goto(pathToFileURL(tmp).href, { waitUntil: 'networkidle' })
  await tab.emulateMedia({ media: 'print' })
  await tab.evaluate(() => document.fonts.ready)
  const problems = await tab.evaluate(() => {
    const out = []
    document.querySelectorAll('.page').forEach((page, i) => {
      const main = page.querySelector('main')
      if (main && !page.classList.contains('lab')) {
        const bottom = Math.max(...[...main.children].map((c) => c.getBoundingClientRect().bottom))
        const over = bottom - main.getBoundingClientRect().bottom
        if (over > 1) out.push(`page ${i + 1} overflows by ${Math.round(over)}px`)
      }
      const panel = page.querySelector('.labpanel')
      if (panel) {
        const last = panel.querySelector('ul:last-of-type').getBoundingClientRect().bottom
        const foot = panel.querySelector('footer').getBoundingClientRect().top
        if (last > foot - 2) out.push(`lab list runs into the footer by ${Math.round(last - foot)}px`)
      }
      page.querySelectorAll('h3').forEach((h) => h.scrollWidth > h.clientWidth + 1 && out.push(`label too wide: ${h.textContent}`))
    })
    return [...out, ...[...document.images].filter((i) => !i.naturalWidth).map((i) => `missing image ${i.src}`)]
  })
  if (problems.length) throw new Error(problems.join('; '))
  await tab.pdf({ path: root + OUT, preferCSSPageSize: true, printBackground: true })
  console.log(`wrote ${OUT}`)
} finally {
  await browser.close()
  unlinkSync(tmp)
}
