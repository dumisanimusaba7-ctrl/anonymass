import type { ImageMetadata } from 'astro'

import medicalEquipment from '../assets/products/medical-equipment.jpg'
import monitorsUltrasound from '../assets/products/monitors-ultrasound.jpg'
import radiology from '../assets/products/radiology.jpg'
import surgicalInstruments from '../assets/products/surgical-instruments.jpg'
import anaesthesia from '../assets/products/anaesthesia.jpg'
import operatingTable from '../assets/products/operating-table.jpg'
import patientPositioning from '../assets/products/patient-positioning.jpg'
import theatreSeating from '../assets/products/theatre-seating.jpg'
import ivStandsTrolleys from '../assets/products/iv-stands-trolleys.jpg'
import surgicalWear from '../assets/products/surgical-wear.jpg'
import hospitalFurniture from '../assets/products/hospital-furniture.jpg'
import patientTrolleys from '../assets/products/patient-trolleys.jpg'
import firstAid from '../assets/products/first-aid.jpg'
import packingTable from '../assets/products/packing-table.jpg'
import pouchSealer from '../assets/products/pouch-sealer.jpg'
import autoclave from '../assets/products/autoclave.jpg'
import sterileShelving from '../assets/products/sterile-shelving.jpg'
import stainlessFurniture from '../assets/products/stainless-furniture.jpg'
import medicalFridges from '../assets/products/medical-fridges.jpg'
import gloves from '../assets/products/gloves.jpg'
import gauzeBandages from '../assets/products/gauze-bandages.jpg'
import infectionControl from '../assets/products/infection-control.jpg'
import wasteContainers from '../assets/products/waste-containers.jpg'
import uniforms from '../assets/products/uniforms.jpg'
import shoes from '../assets/products/shoes.jpg'
import labGlassware from '../assets/products/lab-glassware.jpg'

export interface Category {
  slug: string
  name: string
  /** What the catalogue photo shows, in plain words. */
  shown: string
  image: ImageMetadata
  alt: string
  /** Item-level lists, where the company profile gives them. */
  items?: string[]
  /** A service attached to this category, where the profile states one. */
  service?: string
  /** Everyday words people search with, limited to what the profile shows. */
  keywords?: string[]
}

export interface Department {
  slug: string
  name: string
  short: string
  summary: string
  intro: string
  image: ImageMetadata
  alt: string
  /**
   * How the photo sits in a round frame: `contain` for cut-outs on white
   * (kept clear of the curved edge), `cover` for full photos (filled edge to
   * edge, so no rectangle shows inside the circle).
   */
  fit: 'contain' | 'cover'
  categories: Category[]
}

export const departments: Department[] = [
  {
    slug: 'diagnostics',
    name: 'Diagnostics and Monitoring',
    short: 'Diagnostics',
    summary: 'Patient monitors, ultrasound, ECG and radiology equipment.',
    intro:
      'Bedside and theatre monitoring, ultrasound scanning and imaging. If you are replacing a unit, add the make and model to your quote list so we can quote the right equipment.',
    image: medicalEquipment,
    alt: 'Ultrasound scanner, patient monitor and ECG machine',
    fit: 'contain',
    categories: [
      {
        slug: 'medical-equipment',
        name: 'Medical Equipment',
        shown: 'Ultrasound scanner on a trolley, multi-parameter patient monitor and a 12-lead ECG machine.',
        image: medicalEquipment,
        alt: 'Ultrasound scanner, patient monitor and ECG machine',
        keywords: ['ecg', 'ultrasound', 'patient monitor'],
      },
      {
        slug: 'patient-monitors-ultrasound',
        name: 'Patient Monitors and Ultrasound',
        shown: 'Cart-based ultrasound system with probes, and a portable patient monitor with a carry handle.',
        image: monitorsUltrasound,
        alt: 'Cart-based ultrasound system and a portable patient monitor',
        keywords: ['patient monitor', 'scanner'],
      },
      {
        slug: 'radiology',
        name: 'Radiology Products',
        shown: 'C-arm X-ray system with its viewing monitors.',
        image: radiology,
        alt: 'C-arm X-ray system with a monitor cart',
        keywords: ['x-ray', 'xray', 'c-arm'],
      },
    ],
  },
  {
    slug: 'theatre',
    name: 'Theatre and Surgery',
    short: 'Theatre',
    summary: 'Instruments, anaesthesia products, operating tables and theatre seating.',
    intro:
      'From the instrument tray to the table. Instruments, anaesthesia consumables, tables, positioning, seating and the stands and trolleys around them.',
    image: surgicalInstruments,
    alt: 'Rows of stainless steel surgical instruments',
    fit: 'cover',
    categories: [
      {
        slug: 'surgical-instruments',
        name: 'Surgical Instruments',
        shown: 'Forceps, scissors, needle holders, retractors and clamps in stainless steel.',
        image: surgicalInstruments,
        alt: 'Rows of stainless steel surgical instruments',
      },
      {
        slug: 'anaesthesia',
        name: 'Anaesthesia Products',
        shown: 'Breathing bags, breathing circuits, face masks, filters and airway connectors.',
        image: anaesthesia,
        alt: 'Anaesthesia breathing bags, circuits, a face mask and connectors',
      },
      {
        slug: 'operating-tables',
        name: 'Operating Tables',
        shown: 'Electric operating table on a stainless column with a hand control.',
        image: operatingTable,
        alt: 'Operating table with a black mattress on a stainless steel column',
      },
      {
        slug: 'patient-positioning',
        name: 'Patient Positioning',
        shown: 'Positioning system with head, arm and shoulder supports for the operating table.',
        image: patientPositioning,
        alt: 'Patient positioning system with head and arm supports',
      },
      {
        slug: 'theatre-seating',
        name: 'Stools and Chairs',
        shown: 'Surgeon chair with arm supports, and a height-adjustable stool on castors.',
        image: theatreSeating,
        alt: 'Blue surgeon chair with arm supports next to a black stool',
      },
      {
        slug: 'iv-stands-trolleys',
        name: 'IV Stands and Instrument Trolleys',
        shown: 'IV stand on a five-castor base, and a stainless Mayo instrument trolley.',
        image: ivStandsTrolleys,
        alt: 'IV stand and stainless steel Mayo instrument trolley',
      },
      {
        slug: 'surgical-wear',
        name: 'Surgical Wear',
        shown: 'Surgical gowns, bouffant caps and shoe covers.',
        image: surgicalWear,
        alt: 'Blue surgical gowns, a cap and shoe covers',
        keywords: ['medical gowns', 'surgical gowns', 'theatre gowns', 'caps', 'bouffant', 'shoe covers', 'ppe'],
      },
    ],
  },
  {
    slug: 'wards',
    name: 'Wards and Patient Care',
    short: 'Wards',
    summary: 'Hospital beds, trolleys, plinths, wheelchairs and first aid.',
    intro: 'Furniture and equipment for wards, emergency rooms and consulting rooms, plus first aid kits for any workplace.',
    image: hospitalFurniture,
    alt: 'Hospital bed, emergency trolley, IV stand, wheelchair and scale',
    fit: 'contain',
    categories: [
      {
        slug: 'hospital-furniture',
        name: 'Hospital Furniture',
        shown: 'Hospital bed with side rails, emergency trolley with drawers, IV stand, wheelchair and a height and weight scale.',
        image: hospitalFurniture,
        alt: 'Hospital bed, emergency trolley, IV stand, wheelchair and scale',
        keywords: ['hospital beds', 'wheelchairs', 'emergency trolley', 'scale'],
      },
      {
        slug: 'patient-trolleys-plinths',
        name: 'Patient Trolleys and Plinths',
        shown: 'Three-section examination plinth, and a patient transfer trolley with side rails.',
        image: patientTrolleys,
        alt: 'Examination plinth above a patient transfer trolley',
        keywords: ['stretchers', 'examination couch', 'examination bed'],
      },
      {
        slug: 'first-aid',
        name: 'First Aid Kits and Cabinets',
        shown: 'First aid bags in two sizes, an opened kit and a wall-mounted first aid cabinet.',
        image: firstAid,
        alt: 'Red first aid bags, an open kit and a wall cabinet',
        keywords: ['first aid box'],
      },
    ],
  },
  {
    slug: 'sterile-services',
    name: 'Sterile Services and Storage',
    short: 'Sterile services',
    summary: 'Packing tables, pouch sealers, autoclaves, sterile shelving and medical fridges.',
    intro:
      'Equipment for each step of a sterile services department, from the packing bench to the storage shelf. We also install autoclaves and maintain them.',
    image: autoclave,
    alt: 'Floor-standing autoclave with a control panel',
    fit: 'cover',
    categories: [
      {
        slug: 'packing-tables',
        name: 'Packing Tables',
        shown: 'Stainless packing table with an overhead shelf, wrap holder and wire undershelf.',
        image: packingTable,
        alt: 'Stainless steel packing table with shelves',
      },
      {
        slug: 'pouch-sealers',
        name: 'Pouch Sealers',
        shown: 'Continuous heat sealer for sterilisation pouches, with a roller feed.',
        image: pouchSealer,
        alt: 'Continuous heat sealer with pouch rolls',
      },
      {
        slug: 'autoclaves',
        name: 'Autoclaves',
        shown: 'Floor-standing steam autoclave with a touch control panel.',
        image: autoclave,
        alt: 'Floor-standing autoclave with a control panel',
        keywords: ['steriliser', 'sterilizer', 'sterilisation'],
        service: 'Installation and maintenance',
      },
      {
        slug: 'sterile-storage-shelving',
        name: 'Sterile Storage and Shelving',
        shown: 'Wire shelving units on castors for sterile stock.',
        image: sterileShelving,
        alt: 'Rows of wire shelving units on castors',
      },
      {
        slug: 'stainless-furniture',
        name: 'Stainless Furniture',
        shown: 'Wall run of glass-fronted stainless steel storage cabinets.',
        image: stainlessFurniture,
        alt: 'Glass-fronted stainless steel cabinets holding sterile stock',
      },
      {
        slug: 'medical-fridges',
        name: 'Medical Fridges',
        shown: 'Tall and under-counter medical fridges, with solid and glass doors.',
        image: medicalFridges,
        alt: 'Four medical fridges of different sizes',
        keywords: ['vaccine fridge', 'refrigerator', 'pharmacy fridge'],
      },
    ],
  },
  {
    slug: 'consumables',
    name: 'Consumables and PPE',
    short: 'Consumables',
    summary: 'Gloves, gauze, bandages, infection control, waste bins, uniforms and shoes.',
    intro: 'The stock that runs out first. Gloves, dressings, disinfectants, waste containers, uniforms and theatre shoes.',
    image: gloves,
    alt: 'Box of powder-free latex gloves with a glove beside it',
    fit: 'contain',
    categories: [
      {
        slug: 'gloves',
        name: 'Gloves',
        shown: 'Powder-free latex examination gloves, boxed.',
        image: gloves,
        alt: 'Box of powder-free latex gloves with a glove beside it',
        keywords: ['examination gloves', 'latex', 'ppe'],
      },
      {
        slug: 'gauze-bandages',
        name: 'Medical Gauze and Bandages',
        shown: 'Gauze rolls, gauze swabs, bandages and sterile dressing packs.',
        image: gauzeBandages,
        alt: 'Gauze roll, swabs, bandages and dressing packs',
        keywords: ['dressings', 'swabs', 'wound care'],
      },
      {
        slug: 'infection-control',
        name: 'Infection Control',
        shown: 'Chlorine disinfectant and detergent tablets, a spray bottle and test strips.',
        image: infectionControl,
        alt: 'Tubs of disinfectant tablets, a spray bottle and test strips',
        keywords: ['disinfectant', 'chlorine', 'detergent', 'sanitation', 'cleaning'],
      },
      {
        slug: 'medical-waste-containers',
        name: 'Medical Waste Containers',
        shown: 'Pedal-operated bin marked for medical waste, with the biohazard symbol.',
        image: wasteContainers,
        alt: 'Yellow pedal bin with a biohazard symbol',
        keywords: ['waste bins', 'pedal bin', 'biohazard', 'clinical waste'],
      },
      {
        slug: 'uniforms',
        name: 'Uniforms and Scrubs',
        shown: 'Scrub tops and trousers in several colours.',
        image: uniforms,
        alt: 'Six health workers in scrubs of different colours',
        keywords: ['scrubs', 'nurse uniforms'],
      },
      {
        slug: 'theatre-shoes',
        name: 'Theatre Shoes',
        shown: 'Slip-on theatre clogs in several colours and prints.',
        image: shoes,
        alt: 'Theatre clogs in green, yellow, pink, blue, brown, grey and prints',
        keywords: ['clogs'],
      },
    ],
  },
  {
    slug: 'laboratory',
    name: 'Laboratory Ware and Chemicals',
    short: 'Laboratory',
    summary: 'Lab chemicals, glassware and plasticware, listed item by item.',
    intro:
      'Chemicals in bulk and by grade, with the glass and plastic ware to measure, mix, filter and store them. Tick what you need and it goes on your quote list.',
    image: labGlassware,
    alt: 'Laboratory flasks and a Schott bottle holding blue and red liquids',
    fit: 'cover',
    categories: [
      {
        slug: 'lab-chemicals',
        name: 'Lab Chemicals',
        shown: 'Bulk chemicals and laboratory grades.',
        image: labGlassware,
        alt: 'Laboratory flasks and bottles',
        items: [
          'Bulk chemicals',
          'Lab chemicals, AR/CP grade',
          'Lab chemicals, HPLC grade',
          'Powders and indicators',
        ],
      },
      {
        slug: 'lab-glassware',
        name: 'Lab Glassware',
        shown: 'Bottles, flasks, beakers, pipettes, burettes and more.',
        image: labGlassware,
        alt: 'Laboratory flasks and bottles',
        items: [
          'Amber Schott bottle, GL45 cap',
          'Schott bottle, GL45 cap',
          'Glass beakers with spout',
          'Erlenmeyer flasks, glass',
          'Graduated pipettes',
          'Glass filter funnels',
          'Glass filtration sets',
          'Glass burettes',
          'Glass measuring cylinders',
          'Glass measuring jugs',
          'Glass reagent bottles',
          'Glass volumetric flasks',
          'Watch glasses',
          'Glass test tubes',
          'Glass stirring rods',
        ],
      },
      {
        slug: 'lab-plasticware',
        name: 'Lab Plasticware',
        shown: 'Funnels, beakers, flasks, cylinders, jugs and bottles in plastic.',
        image: labGlassware,
        alt: 'Laboratory flasks and bottles',
        items: [
          'Plastic analytical funnels',
          'Plastic beakers with spout',
          'Plastic Erlenmeyer flasks',
          'Plastic measuring cylinders',
          'Plastic measuring jugs',
          'Plastic reagent bottles',
          'Plastic volumetric flasks',
          'Schott bottle caps, GL45',
          'Wash bottles',
        ],
      },
    ],
  },
]

export const allCategories = departments.flatMap((d) => d.categories.map((c) => ({ ...c, department: d })))

export const categoryCount = allCategories.length

export const labItemCount = departments
  .find((d) => d.slug === 'laboratory')!
  .categories.reduce((n, c) => n + (c.items?.length ?? 0), 0)

export const departmentBySlug = (slug: string) => departments.find((d) => d.slug === slug)

/** Categories shown first on the products page, in this order. The rest follow in catalogue order. */
export const featuredSlugs = ['surgical-wear', 'infection-control', 'gloves', 'medical-waste-containers']

/** Products page order: the featured categories, then everything else. */
export const productsPageOrder = [
  ...featuredSlugs.map((slug) => allCategories.find((c) => c.slug === slug)!),
  ...allCategories.filter((c) => !featuredSlugs.includes(c.slug)),
]

/** Everything a search looks through for one category. */
export const searchText = (c: (typeof allCategories)[number]) =>
  [c.name, c.shown, c.department.name, ...(c.items ?? []), ...(c.keywords ?? [])].join(' ').toLowerCase()
