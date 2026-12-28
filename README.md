# Optima Industrial Solutions website

Website for **Optima Industrial Solutions Limited, Medical Supplies** (Kitwe, Zambia), built from the 2024 company profile and the Alldit Anti-AI-Slop Guide.

Visitors browse the range, add products to a **quote list**, and send that list to Optima on **WhatsApp or by email**. There is no server, database or account system: the list lives in the visitor's browser until they send it.

## Product range

The site lists the products in the company's December 2026 brochures (8 departments, 60 products), in `src/data/catalogue.ts`; photos in `src/assets/products/` are cut from those brochures. Sections below that mention the 2024 range, laboratory items or a sterile services page describe the earlier version. The printed catalogue (`scripts/catalogue.mjs`) still uses the 2024 range, kept in `catalogue/data-2024.ts` and `catalogue/photos/`.

## Pages

| Page | Path | What it does |
| --- | --- | --- |
| Home | `/` | Hero, department explorer, lab list, sterile services teaser, live quote list preview, contact details |
| Products | `/products` | All 28 categories with department filter and search (shareable as `?dept=…&q=…`) |
| Departments | `/products/diagnostics`, `theatre`, `wards`, `sterile-services`, `consumables`, `laboratory` | Catalogue plates with "Add to quote"; the laboratory page lists all 28 items as tick boxes |
| Sterile services | `/sterile-services` | The four steps of a sterile services room (pack, seal, sterilise, store), plus autoclave installation and maintenance |
| About | `/about` | Company details and the range by department |
| Contact | `/contact` | Phones, WhatsApp, emails, fax, address, directions, enquiry form (opens WhatsApp or email) |
| Quote list | `/quote` | Quantities, notes, contact details; send on WhatsApp or email, copy or print |
| 404 | any unknown path | Links back to products and home |

## Brand decisions

- **Colours** are sampled from the profile PDF: indigo `#333399` (cover), navy `#000066` (lab panel), sky blue `#5B9BD5` (catalogue label bars), ice blue `#CCECFF` and red (cover wave), and the four logo blade colours. The red is darkened very slightly to `#E30613` so it passes WCAG AA as text. Catalogue label bars keep the exact sky blue but use navy text, because white on that blue fails contrast.
- **Type**: Saira Extra Condensed for headings (closest free match to the tall, rounded wordmark) and Jost for body text (a geometric face in the spirit of the Century Gothic used in the profile). Both are self-hosted.
- **Logo**: the four-blade mark is redrawn as an SVG from a 400 dpi render of the profile, keeping its 90° symmetry. It always sits on indigo, as in the profile.
- **Signature element**: the logo blades. They assemble when the home page opens and morph into a red medical cross as you scroll. The header mark turns a quarter each time you change page.
- **WhatsApp buttons are brand blue.** Every button that opens WhatsApp is filled indigo (`#333399`) with the WhatsApp icon: "WhatsApp Us", the "Send on WhatsApp" buttons, "Ask on WhatsApp", "Book an autoclave visit" and the WhatsApp cell of the phone bar.
- **Red means "get a quote".** Red is kept for the quote list itself: "Open my quote list" and the quote counter. Elsewhere red appears at most once per screen: a white-on-red highlight (the hero's "Healthcare") or plain red text on light backgrounds.
- **Blue bar, white page.** The header (logo and menu) stays brand indigo; everything under it is white. The logo mark has a white and a yellow blade that vanish on white, so wherever it appears on a white page it sits on an indigo disc, as it always does in the company profile. Red text is never placed directly on indigo, where it fails contrast. Error messages use a darker red so they are not confused with actions.
- **Brand devices reused**: circular photo "lenses" with an ice-blue rim (profile cover), sky-blue label bars over product photos (profile catalogue pages), and the red-and-ice wave (cover), used once, on top of the footer.

### Anti-AI-Slop Guide checklist

- Tokens defined first (`src/styles/global.css`): colours, type scale, radius scale, spacing, motion.
- No gradients, glows, coloured shadows, blur, glass or aurora backgrounds anywhere.
- No pulsing or "Live"/"New" badges. The only red badge is the quote count, and it only shows when the list has items.
- No badge above the H1, no thick one-sided card borders, no row of three identical icon cards.
- Small radius scale (4/8/12px). Circles are used only for the brand lens device.
- Real product photos from the company profile, no stock or generated imagery, no emoji icons. Round frames fit each photo: cut-outs sit clear of the curved edge, full photos fill it.
- No invented numbers, names or testimonials. Every count on the site is computed from the catalogue data.
- Copy has no buzzwords or em dashes ("Solutions" appears only in the legal company name).
- WCAG 2.1 AA verified with axe on every page. LCP image has `fetchpriority="high"`. Custom favicon and a link-preview card for every page.

### Motion

All motion is tied to something the visitor does, and every piece is switched off under `prefers-reduced-motion`.

- Hero: a product search sits at the top (its placeholder types a few example searches once, then rests on "medical gowns"); the headline rises in word by word on arrival and a red highlight sweeps in behind "Healthcare"; the logo blades assemble, then morph into a red medical cross as you scroll, while the three photo circles drift at different depths.
- Header: slides away while you scroll down to read and comes back as soon as you scroll up (or tab into it).
- Page transitions (Astro view transitions): a thin red progress bar runs along the top, the header stays put, content fades up, and a department's photo and title morph into the department page header.
- Department explorer: an indigo marker slides to the chosen department, the row scrolls it into the middle on phones, the panel height eases between departments, and the photo opens with a circular wipe.
- Horizontal rows on phones (departments, product filters): snap to items, the active item centres itself, and a rail under the row shows where you are and that there is more.
- Products filter: tiles slide to their new positions (FLIP) instead of jumping.
- Add to quote: the plus turns into a drawn tick, a red dot flies to the quote counter, the counter bumps, and phones that support it give a short haptic tick.
- Buttons: on devices with a mouse the hover colour wipes in from the left.
- Scroll reveal: one type (fade and 12px rise), played once; product photos settle from a slight zoom as they appear.
- Sterile services: a progress line fills as you scroll and each step lights up when reached.
- Mobile menu: circular wipe from the menu button; the hamburger morphs into a cross.

## Before launch: please confirm

1. **WhatsApp number.** WhatsApp buttons go to **+260 966 897076**. Confirm that number is on WhatsApp, or change `whatsapp` in `src/data/site.ts`.
2. **Email address.** The profile prints `info@optimaindustrialcom.com`. That may be missing a dot (`optimaindustrial.com`). It is used exactly as printed in `src/data/site.ts`.
3. **Photo quality.** The product photos were extracted from the PDF and some are small (about 130 to 600px wide). The site never upscales them, but original photos would look sharper. Drop replacements into `src/assets/products/` with the same file names.
4. **Catalogue labels.** Two photos in the PDF carry the wrong heading. The IV stand and Mayo trolley (page 6, labelled "Autoclaves") are shown as "IV stands and instrument trolleys". The pouch sealers (page 7, labelled "Patient trolleys and plinths") are shown as "Pouch sealers". "Hospital funiture" is spelled correctly on the site.
5. **Not stated in the profile, so not on the site:** opening hours, years trading, prices, delivery areas, brands carried. Add them to the data files if you want them shown.
6. **Domain.** The site is built for `https://www.optima-industrial-solutions.com` (set in `astro.config.mjs`). If the address ever changes, set `PUBLIC_SITE_URL` in Vercel and redeploy.

## Editing content

- **Products, departments and lab items:** `src/data/catalogue.ts`
- **Which products lead the products page:** `featuredSlugs` in `src/data/catalogue.ts` (now Surgical Wear, Infection Control, Gloves, Medical Waste Containers; the rest follow in catalogue order)
- **Words the search understands:** the `keywords` on each category in `src/data/catalogue.ts` (for example "medical gowns" finds Surgical Wear). The examples under the home search box are in `src/components/SiteSearch.astro`
- **Company name, address, phones, emails, WhatsApp:** `src/data/site.ts`
- **Product photos:** `src/assets/products/` (Astro resizes them and serves WebP automatically)
- **Colours, type and spacing:** the tokens at the top of `src/styles/global.css`
- **Printable catalogue:** `node scripts/catalogue.mjs` rebuilds `catalogue/Optima-Industrial-Solutions-Catalogue.pdf` from the same data as the website. Its "Consumables Order Form" page lists products that are not in the 2024 company profile; confirm them, or set `INCLUDE_ORDER_FORM = false` in the script
- **Link-preview cards and PNG icons:** edit `scripts/social.mjs` / `scripts/social.html`, then run `node scripts/social.mjs`

## Develop, test, deploy

Requires Node 22.23.4 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-checks, then builds the static site into dist/
npm run preview    # serves dist/
npm test           # Playwright: layout at 360px, axe accessibility, quote list, filters, menu, forms, motion
```

The tests need a Chromium browser. Run `npx playwright install chromium` once, or set `CHROMIUM_PATH` to an existing Chrome or Chromium.

**Deploy (Vercel):** import the repository in Vercel. `vercel.json` sets the build (`npm run build`, output `dist`), clean URLs without trailing slashes, and cache headers. Vercel deploys `main` to production. No services, keys or databases are needed.

### Link previews

Every page has its own preview card (1200×630 JPEG in `public/og/`) plus Open Graph and Twitter tags, so a link shared on WhatsApp, Facebook, LinkedIn or X shows a picture, title and description.

- Previews use the site's full address, `https://www.optima-industrial-solutions.com` (the build log prints `[optima] Canonical URLs, sitemap and link previews use …`).
- Share the **www** address. Vercel's preview and deployment URLs are behind Vercel login by default, so WhatsApp and Facebook cannot read them and show no preview.
- Apps cache previews. To refresh after a change, paste the link into the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) and press **Scrape Again**. WhatsApp uses the same cache. For LinkedIn use the [Post Inspector](https://www.linkedin.com/post-inspector/).
- To change the cards, edit the list at the top of `scripts/social.mjs` (or the layout in `scripts/social.html`) and run `node scripts/social.mjs`.

## Google Search Console and ranking for "Optima Industrial Solutions"

### What the site already does

- **One address for everything.** Vercel serves the site on `www.optima-industrial-solutions.com`; the bare domain and `optima-industrial-solutions.vercel.app` redirect there (308). Every canonical link, sitemap entry, structured-data URL and preview card uses the www address, so Google sees one copy of each page.
- **The name in the places Google weighs most.** Every page title starts or ends with "Optima Industrial Solutions" and stays under 60 characters. The home page title leads with it, the home page text and About heading say it in full, and the header reads "Optima / Industrial Solutions".
- **Structured data** (JSON-LD on every page): a `LocalBusiness` with the legal name, other names (Optima Industrial Solutions, Optima Medical Supplies...), logo, address in Kitwe, Copperbelt Province, phones, fax, email and the six product departments; a `WebSite` named "Optima Industrial Solutions" (this is the site name Google shows above results); a `WebPage` per page; and a `BreadcrumbList` on every inner page.
- **Indexing files.** `/sitemap-index.xml` (also served at `/sitemap.xml`) lists the 11 public pages with a last-modified date. `/robots.txt` points to it. The personal quote list (`/quote`) and the 404 page are `noindex`.
- **Logo and icons** for search results and phones: `logo.png` (512px), `favicon.ico` (16, 32, 48px), `favicon.svg`, 192 and 512px icons, `apple-touch-icon.png` and `site.webmanifest`.
- **Speed.** Static pages, about 13KB of JavaScript, WebP photos at the right size, and the two fonts the first screen needs are preloaded.

### Steps only you can do (about 20 minutes)

0. **Fix the bare domain's DNS first (Namecheap).** `optima-industrial-solutions.com` (without www) has two `A` records: Vercel's `216.150.1.1` and `162.255.119.179`, Namecheap's own redirect/parking service. Because of the second one, Vercel cannot issue a security certificate for the bare domain, so `https://optima-industrial-solutions.com` shows a certificate error about half the time. In Namecheap → **Domain List → Manage → Advanced DNS**, delete the `A` record (or "URL Redirect Record") for host `@` that points to `162.255.119.179`, and keep only `A @ 216.150.1.1` and `CNAME www 768b9af90a4be845.vercel-dns-016.com.`. Within an hour Vercel's **Domains** page should show both domains as valid, and the bare domain will redirect to www.
1. **Verify the domain in Search Console.** Go to [search.google.com/search-console](https://search.google.com/search-console), **Add property → Domain**, enter `optima-industrial-solutions.com`. Google gives you a `TXT` record. Add it where the domain's DNS is managed (Vercel → **Domains → optima-industrial-solutions.com → DNS Records** if Vercel manages it, otherwise at your registrar), then press **Verify**. A Domain property covers www, the bare domain and http/https together.
   - *Alternative:* choose **URL prefix** with `https://www.optima-industrial-solutions.com/`, pick **HTML tag**, copy only the `content="..."` value, add it in Vercel as the environment variable `PUBLIC_GOOGLE_SITE_VERIFICATION` (Production), redeploy, then press **Verify**.
2. **Submit the sitemap.** In Search Console → **Sitemaps**, enter `sitemap-index.xml` and submit.
3. **Request indexing of the home page.** Paste `https://www.optima-industrial-solutions.com/` into the URL Inspection bar at the top and press **Request indexing**. Repeat for `/about`, `/contact` and `/products`.
4. **Create or claim a Google Business Profile** at [business.google.com](https://business.google.com) named **Optima Industrial Solutions Limited**, category *Medical supply store*, with exactly the address and phone on the website (Plot No. 1051, Accra Road, Light Industrial Area, Kitwe; +260 966 897076) and the website `https://www.optima-industrial-solutions.com`. For a search of the company name, this profile is what fills the panel on the right of Google and the map results.
5. **Bing (optional, 5 minutes).** In [Bing Webmaster Tools](https://www.bing.com/webmasters) choose **Import from Google Search Console**. Bing also feeds DuckDuckGo and Yahoo.
6. **Link to the site from the company's other pages.** Put `https://www.optima-industrial-solutions.com` on the company's Facebook, LinkedIn and WhatsApp Business profiles, email signatures and the PDF profile. Then add those profile links to `socialProfiles` in `src/data/site.ts`; they are published as `sameAs` in the structured data, which tells Google these are all the same Optima.

### What to expect

No one can promise a #1 position, but for the exact company name a site with matching title, domain, structured data and a verified Business Profile normally ranks first once Google has indexed it, usually within a few days to two weeks of step 3. Other companies called "Optima Industrial Solutions" exist (in the Philippines, Malaysia and Sweden), so people searching from Zambia, or adding "Kitwe" or "Zambia", will see this site first soonest. Check progress in Search Console under **Performance → Search results**, filtered by query.

## Project structure

```
src/
  data/           catalogue.ts (departments, categories, items), site.ts (contact details)
  assets/products catalogue photos from the company profile
  components/     Header, Footer, MobileBar, Mark (logo), Plate, AddToQuote, LabList, QuotePreview, Breadcrumbs
  layouts/        Base.astro (SEO, social tags, LocalBusiness structured data, view transitions)
  pages/          index, products/index, products/[department], sterile-services, about, contact, quote, 404, robots.txt
  scripts/        quote store and UI, hero mark morph, department explorer, catalogue filter, reveal, motion helpers
  styles/         global.css (tokens and shared components)
scripts/          link-preview card and icon generator
tests/            Playwright suite
```
