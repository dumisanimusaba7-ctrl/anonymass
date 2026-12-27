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
const badge = (mm) => `<span class="badge" style="width:${mm}mm;height:${mm}mm">${mark('64%')}</span>`
const wave = `<svg class="wave" viewBox="0 0 1440 60" preserveAspectRatio="none"><path d="M0 18C360 58 760-6 1440 30" fill="none" stroke="#ccecff" stroke-width="16"/><path d="M0 18C360 58 760-6 1440 30" fill="none" stroke="#e30613" stroke-width="7"/></svg>`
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

const plate = (c, ref) => `
  <article class="plate">
    <h3>${esc(c.name)}</h3>
    <div class="well"><img src="${file(c.image)}" alt=""></div>
    <p><b>${ref}</b> ${esc(c.shown)}${c.service ? ` <em>${esc(c.service)}</em>` : ''}</p>
  </article>`

const head = (d, intro = d.intro) => `
  <div class="dept"><h2><span>${d.no}</span>${esc(d.name)}</h2><p>${esc(intro)}</p></div>`

const grid = (d, tail = '') => `<div class="grid">${d.categories.map((c, i) => plate(c, `${d.no}.${i + 1}`)).join('')}${tail}</div>`

let pageNo = 1
const page = (body) => {
  pageNo++
  return `
  <section class="page">
    <header>${badge(10)}<div><b>OPTIMA</b><span>Industrial Solutions</span></div><a href="${SITE}">www.optima-industrial-solutions.com</a></header>
    <main>${body}</main>
    <footer><span>WhatsApp <a href="${whatsappLink('Hello Optima, I would like a quote for:')}">${whatsapp.display}</a></span><span>Quote by reference number</span><span>${pageNo}</span></footer>
  </section>`
}

const cover = `
  <section class="page cover">
    <div class="cover__brand">${mark(74)}<div><b>OPTIMA</b><span>Industrial Solutions Limited</span></div></div>
    <h1>Medical Supplies Catalogue</h1>
    <p class="cover__tag">Premium Medical Suppliers to the <mark>Healthcare</mark> Industry.</p>
    <p class="cover__range">Medical Equipment, Consumables, Hospital Furniture, and Laboratory Supplies.</p>
    <div class="lenses">
      <span class="lens a"><img src="${img('lab-glassware.jpg')}" alt=""></span>
      <span class="lens b"><img src="${img('surgical-instruments.jpg')}" alt=""></span>
      <span class="lens c contain"><img src="${img('hospital-furniture.jpg')}" alt=""></span>
      <span class="lens d contain"><img src="${img('monitors-ultrasound.jpg')}" alt=""></span>
    </div>
    ${wave}
    <div class="cover__foot">
      <span>${esc(address.lines.join(', '))}</span>
      <span>WhatsApp ${whatsapp.display} · www.optima-industrial-solutions.com</span>
    </div>
  </section>`

const contents = [...sections.map((d) => d.name), ...(INCLUDE_ORDER_FORM ? ['Consumables Order Form'] : [])]
const contentPages = [3, 4, 5, 6, 6, 7, 8]
const about = page(`
  <div class="dept"><h2>About Optima</h2>
  <p>${esc(company.legalName)} works from ${esc(address.street)}, ${esc(address.town)}. We supply medical equipment, hospital furniture, consumables and laboratoryware, and we install and maintain autoclaves.</p></div>
  <h4>In this catalogue</h4>
  <ol class="toc">${contents.map((n, i) => `<li><span>${esc(n)}</span><i></i><b>${contentPages[i]}</b></li>`).join('')}</ol>
  <h4>How to order</h4>
  <ol class="steps">
    <li><b>Pick your items.</b> Note the reference number (for example 1.3) and the quantity you need.</li>
    <li><b>Send us the list.</b> WhatsApp ${whatsapp.display}, email ${emails[0]}, or build it on our website.</li>
    <li><b>Get your quote.</b> We reply with prices and availability. Then you decide what to order.</li>
  </ol>
  <p class="note">Prices are not printed here: every order starts with a quote. Photos show typical items in each group.</p>`)

const tailNote = (cols) => `<aside class="more" style="grid-column:span ${cols}"><b>Need a size or type that is not shown?</b><span>Send us the item name, size and quantity on WhatsApp.</span></aside>`
const p3 = page(head(consumables, 'Surgical wear, infection control, gloves, waste containers, dressings, uniforms and theatre shoes.') + grid(consumables, tailNote(2)))
const banner = (title, text, message) =>
  `<a class="banner" href="${whatsappLink(message)}"><b>${title}</b><span>${text}</span><em>WhatsApp ${whatsapp.display}</em></a>`
const p4 = page(
  `<div class="roomy">${head(theatre)}${grid(theatre)}</div>` +
    banner('Equipping a theatre?', 'Send us your list with reference numbers and quantities and we quote it together.', 'Hello Optima, I would like a quote for theatre equipment:'),
)
const p5 = page(
  `<div class="roomy">${head(bySlug['sterile-services'])}${grid(bySlug['sterile-services'])}</div>` +
    banner('Autoclave installation and maintenance', 'We supply autoclaves, install them and maintain them. Ask us to book a visit.', 'Hello Optima, I would like to book an autoclave visit for: '),
)
const p6 = page(head(bySlug.diagnostics) + grid(bySlug.diagnostics) + head(bySlug.wards) + grid(bySlug.wards))

const tick = (name) => `<li><i></i><span>${esc(name)}</span><u></u></li>`
const p7 = page(`
  ${head(lab, 'Tick the items you need and write the quantity on the line.')}
  <div class="labphoto"><img src="${file(lab.image)}" alt=""></div>
  <div class="labcols">${lab.categories.map((c, i) => `<div><h4>${lab.no}.${i + 1} ${esc(c.name)}</h4><ul class="ticks">${c.items.map(tick).join('')}</ul></div>`).join('')}</div>`)

const p8 = INCLUDE_ORDER_FORM
  ? page(`
  <div class="dept"><h2><span>7</span>Consumables Order Form</h2><p>Tick what you need, write the quantity, then send a photo of this page to ${whatsapp.display} on WhatsApp.</p></div>
  <div class="fields"><span>Hospital or clinic</span><span>Contact person</span><span>Phone</span><span>Date</span></div>
  <div class="form">${orderForm.map(([g, items]) => `<div><h4>${esc(g)}</h4><ul class="ticks">${items.map(tick).join('')}</ul></div>`).join('')}</div>`)
  : ''

const back = `
  <section class="page back">
    <div class="cover__brand">${mark(60)}<div><b>OPTIMA</b><span>Industrial Solutions Limited</span></div></div>
    <h2>Send us your list</h2>
    <div class="qrs">
      <a href="${whatsappLink('Hello Optima, I would like a quote for:')}"><span>${await qr(whatsappLink('Hello Optima, I would like a quote for:'))}</span><b>Scan to WhatsApp us</b></a>
      <a href="${SITE}/products"><span>${await qr(`${SITE}/products`)}</span><b>Scan to browse online</b></a>
    </div>
    <dl>
      <div><dt>Visit</dt><dd>${address.lines.map(esc).join('<br>')}</dd></div>
      <div><dt>Mobile</dt><dd>${phones.map((p) => `<a href="${p.href}">${p.display}</a>`).join('<br>')}</dd></div>
      <div><dt>Fax</dt><dd>${fax.display}</dd></div>
      <div><dt>Email</dt><dd>${emails.map((e) => `<a href="mailto:${e}">${e}</a>`).join('<br>')}</dd></div>
    </dl>
    ${wave}
    <p class="back__web"><a href="${SITE}">www.optima-industrial-solutions.com</a></p>
  </section>`

const jost = file('node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2')
const saira = (w) => file(`node_modules/@fontsource/saira-extra-condensed/files/saira-extra-condensed-latin-${w}-normal.woff2`)

const html = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8">
<title>Optima Industrial Solutions: Medical Supplies Catalogue</title>
<style>
@font-face{font-family:Jost;src:url(${jost});font-weight:100 900}
@font-face{font-family:Saira;src:url(${saira(600)});font-weight:600}
@font-face{font-family:Saira;src:url(${saira(700)});font-weight:700}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Jost,sans-serif;color:#14143a;font-size:9.5pt;line-height:1.45;-webkit-print-color-adjust:exact;print-color-adjust:exact}
a{color:inherit;text-decoration:none}
h1,h2,h3,h4{font-family:Saira,sans-serif;font-weight:700;color:#000066;line-height:1.05}
.page{width:210mm;height:297mm;position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column;background:#fff}
.page:last-child{break-after:auto}
.badge{display:inline-grid;place-items:center;border-radius:50%;background:#333399;flex:none}
header{display:flex;align-items:center;gap:3mm;margin:0 14mm;padding:8mm 0 3mm;border-bottom:.3mm solid #d8dbe8}
header div{display:grid;line-height:1}
header b{font-family:Saira;font-size:15pt;letter-spacing:.06em;color:#333399}
header span{font-size:7.5pt;color:#4d5174}
header>a{margin-left:auto;font-size:8pt;color:#4d5174}
main{flex:1;min-height:0;padding:6mm 14mm 0}
footer{display:flex;justify-content:space-between;background:#333399;color:#fff;padding:4mm 14mm;font-size:8.5pt}
footer a{font-weight:600}
.dept{margin-bottom:5mm}
.dept h2{font-size:25pt;display:flex;align-items:center;gap:3mm}
.dept h2 span{display:inline-grid;place-items:center;width:9mm;height:9mm;border-radius:50%;background:#333399;color:#fff;font-size:13pt}
.dept p{color:#4d5174;max-width:165mm;margin-top:1.5mm}
.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4mm;margin-bottom:6mm}
.plate{border:.3mm solid #d8dbe8;border-radius:2.5mm;overflow:hidden;display:flex;flex-direction:column}
.plate h3{background:#5b9bd5;font-size:11.5pt;font-weight:600;padding:2mm 2.5mm 1.6mm;min-height:12mm;display:flex;align-items:center}
.well{height:40mm;position:relative;border-bottom:.3mm solid #d8dbe8}
.well img{position:absolute;inset:0;margin:auto;max-width:calc(100% - 5mm);max-height:calc(100% - 5mm)}
.plate p{font-size:8.3pt;color:#4d5174;padding:2mm 2.5mm 2.5mm;line-height:1.35}
.plate p b{color:#000066}
.roomy .well{height:54mm}
.banner{display:grid;gap:1.5mm;background:#333399;color:#fff;border-radius:2.5mm;padding:6mm 7mm}
.banner b{font-family:Saira;font-size:18pt;line-height:1.1}
.banner span{color:#e6e7f5}
.banner em{font-style:normal;font-weight:600;margin-top:1mm}
.plate em{color:#000066;font-style:normal;font-weight:600}
.more{border:.3mm dashed #aeb2cc;border-radius:2.5mm;display:flex;flex-direction:column;justify-content:center;gap:2mm;padding:6mm;color:#4d5174}
.more b{font-family:Saira;font-size:15pt;color:#000066}
h4{font-size:13pt;margin:0 0 2mm}
.toc{list-style:none;margin-bottom:10mm}
.toc li{display:flex;align-items:baseline;gap:2mm;font-size:11.5pt;padding:2.2mm 0}
.toc i{flex:1;border-bottom:.3mm dotted #aeb2cc}
.toc b{color:#333399}
.steps{padding-left:5mm;font-size:10.5pt;display:grid;gap:3mm;max-width:160mm}
.steps li::marker{font-family:Saira;font-weight:700;font-size:14pt;color:#333399}
.note{margin-top:9mm;padding:4mm 5mm;background:#e4eefa;border-radius:2mm;color:#000066}
.labphoto{height:62mm;border-radius:2.5mm;overflow:hidden;margin-bottom:6mm}
.labphoto img{width:100%;height:100%;object-fit:cover}
.labcols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6mm}
.labcols h4,.form h4{border-bottom:.5mm solid #5b9bd5;padding-bottom:1mm}
.ticks{list-style:none}
.ticks li{display:flex;align-items:flex-start;gap:2mm;padding:1.25mm 0;font-size:8.8pt;line-height:1.25}
.ticks i{width:3.2mm;height:3.2mm;margin-top:.3mm;border:.35mm solid #333399;border-radius:.6mm;flex:none}
.ticks span{flex:1}
.ticks u{width:10mm;border-bottom:.3mm solid #aeb2cc;text-decoration:none;flex:none;height:3.6mm;align-self:flex-end}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:5mm 8mm;margin-bottom:6mm}
.fields span{border-bottom:.3mm solid #aeb2cc;padding-bottom:1mm;font-size:8.5pt;color:#4d5174}
.form{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4mm 6mm}
.form h4{font-size:11.5pt}
.form .ticks li{padding:.9mm 0}
.cover,.back{background:#333399;color:#fff;padding:18mm 16mm}
.cover h1,.back h2{color:#fff}
.cover__brand{display:flex;align-items:center;gap:4mm}
.cover__brand div{display:grid;line-height:1.1}
.cover__brand b{font-family:Saira;font-size:27pt;letter-spacing:.06em}
.cover__brand span{font-size:10pt;color:#d5d6f2}
.cover h1{font-size:58pt;line-height:.95;margin-top:16mm;max-width:150mm}
.cover__tag{font-size:16pt;margin-top:6mm}
.cover__tag mark{background:#e30613;color:#fff;padding:0 1.5mm}
.cover__range{margin-top:3mm;color:#d5d6f2;font-size:10.5pt}
.lenses{position:relative;height:118mm;margin-top:10mm}
.lens{position:absolute;border-radius:50%;overflow:hidden;background:#fff;border:2mm solid #ccecff}
.lens img{width:100%;height:100%;object-fit:cover}
.lens.contain img{object-fit:contain;padding:17%}
.lens.a{width:96mm;height:96mm;right:0;top:0}
.lens.b{width:64mm;height:64mm;left:2mm;top:12mm}
.lens.c{width:50mm;height:50mm;left:50mm;top:66mm}
.lens.d{width:40mm;height:40mm;right:8mm;top:80mm}
.wave{position:absolute;left:0;right:0;bottom:30mm;width:100%;height:12mm}
.cover__foot{position:absolute;left:16mm;right:16mm;bottom:12mm;display:grid;gap:1.5mm;font-size:10pt}
.back h2{font-size:36pt;margin:14mm 0 8mm}
.qrs{display:flex;gap:10mm;margin-bottom:12mm}
.qrs a{display:grid;gap:3mm;justify-items:center}
.qrs span{width:52mm;height:52mm;background:#fff;border-radius:3mm;padding:2mm}
.qrs svg{width:100%;height:100%}
.back dl{display:grid;grid-template-columns:1fr 1fr;gap:7mm 10mm;font-size:11.5pt}
.back dt{font-size:9pt;color:#d5d6f2;margin-bottom:1mm}
.back__web{position:absolute;left:16mm;bottom:14mm;font-family:Saira;font-size:20pt;font-weight:600}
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
  const problems = await tab.evaluate(() => [
    ...[...document.querySelectorAll('main')].flatMap((m, i) => (m.scrollHeight > m.clientHeight + 1 ? [`page ${i + 2} overflows by ${m.scrollHeight - m.clientHeight}px`] : [])),
    ...[...document.images].filter((i) => !i.naturalWidth).map((i) => `missing image ${i.src}`),
  ])
  if (problems.length) throw new Error(problems.join('; '))
  await tab.pdf({ path: root + OUT, preferCSSPageSize: true, printBackground: true })
  console.log(`wrote ${OUT}`)
} finally {
  await browser.close()
  unlinkSync(tmp)
}
