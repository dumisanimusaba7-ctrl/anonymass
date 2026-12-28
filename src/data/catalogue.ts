// Products as listed in the company's brochures (December 2026).
import type { ImageMetadata } from 'astro'

import pHeroInfection from '../assets/products/hero-infection.jpg'
import pProtectiveGowns from '../assets/products/protective-gowns.jpg'
import pDisinfection from '../assets/products/disinfection.jpg'
import pExaminationGloves from '../assets/products/examination-gloves.jpg'
import pSurgicalGloves from '../assets/products/surgical-gloves.jpg'
import pWasteBins from '../assets/products/waste-bins.jpg'
import pSharpsContainers from '../assets/products/sharps-containers.jpg'
import pSurgicalMasks from '../assets/products/surgical-masks.jpg'
import pN95Respirators from '../assets/products/n95-respirators.jpg'
import pFaceShields from '../assets/products/face-shields.jpg'
import pSafetyGoggles from '../assets/products/safety-goggles.jpg'
import pHeroSurgical from '../assets/products/hero-surgical.jpg'
import pSurgicalGowns from '../assets/products/surgical-gowns.jpg'
import pSurgicalDrapes from '../assets/products/surgical-drapes.jpg'
import pSurgicalInstruments from '../assets/products/surgical-instruments.jpg'
import pSutureMaterials from '../assets/products/suture-materials.jpg'
import pSterilisationProducts from '../assets/products/sterilisation-products.jpg'
import pOtherSurgical from '../assets/products/other-surgical.jpg'
import pHeroEquipment from '../assets/products/hero-equipment.jpg'
import pMonitor from '../assets/products/monitor.jpg'
import pVentilator from '../assets/products/ventilator.jpg'
import pAnaesthesia from '../assets/products/anaesthesia.jpg'
import pUltrasound from '../assets/products/ultrasound.jpg'
import pHospitalBed from '../assets/products/hospital-bed.jpg'
import pVaccineFreezer from '../assets/products/vaccine-freezer.jpg'
import pHeroWound from '../assets/products/hero-wound.jpg'
import pAdvancedDressings from '../assets/products/advanced-dressings.jpg'
import pAntimicrobialDressings from '../assets/products/antimicrobial-dressings.jpg'
import pTraditionalWoundCare from '../assets/products/traditional-wound-care.jpg'
import pFixationProducts from '../assets/products/fixation-products.jpg'
import pSpecialisedCare from '../assets/products/specialised-care.jpg'
import pWoundCleansing from '../assets/products/wound-cleansing.jpg'
import pNpwt from '../assets/products/npwt.jpg'
import pSupportAccessories from '../assets/products/support-accessories.jpg'
import pHeroIv from '../assets/products/hero-iv.jpg'
import pIvCatheters from '../assets/products/iv-catheters.jpg'
import pInfusionSets from '../assets/products/infusion-sets.jpg'
import pIvFluids from '../assets/products/iv-fluids.jpg'
import pNeedleSyringeSets from '../assets/products/needle-syringe-sets.jpg'
import pInfusionAccessories from '../assets/products/infusion-accessories.jpg'
import pFluidManagement from '../assets/products/fluid-management.jpg'
import pSecurementFixation from '../assets/products/securement-fixation.jpg'
import pIvOther from '../assets/products/iv-other.jpg'
import pHeroCatheter from '../assets/products/hero-catheter.jpg'
import pUrinaryCatheters from '../assets/products/urinary-catheters.jpg'
import pInsertionSets from '../assets/products/insertion-sets.jpg'
import pExternalCatheters from '../assets/products/external-catheters.jpg'
import pSuprapubicCatheters from '../assets/products/suprapubic-catheters.jpg'
import pCatheterAccessories from '../assets/products/catheter-accessories.jpg'
import pIntermittentCatheters from '../assets/products/intermittent-catheters.jpg'
import pCentralVenousCatheters from '../assets/products/central-venous-catheters.jpg'
import pCatheterOther from '../assets/products/catheter-other.jpg'
import pHeroRespiratory from '../assets/products/hero-respiratory.jpg'
import pOxygenTherapy from '../assets/products/oxygen-therapy.jpg'
import pRespiratorySupport from '../assets/products/respiratory-support.jpg'
import pAirwayManagement from '../assets/products/airway-management.jpg'
import pVentilationAccessories from '../assets/products/ventilation-accessories.jpg'
import pRespiratoryHygiene from '../assets/products/respiratory-hygiene.jpg'
import pTracheostomyCare from '../assets/products/tracheostomy-care.jpg'
import pSuctionClearance from '../assets/products/suction-clearance.jpg'
import pRespiratoryDisposables from '../assets/products/respiratory-disposables.jpg'
import pHeroPatient from '../assets/products/hero-patient.jpg'
import pEmergencyKits from '../assets/products/emergency-kits.jpg'
import pMaternityKits from '../assets/products/maternity-kits.jpg'
import pCatheterisationKits from '../assets/products/catheterisation-kits.jpg'
import pCircumcisionKits from '../assets/products/circumcision-kits.jpg'
import pPatientCareEssentials from '../assets/products/patient-care-essentials.jpg'
import pPatientCareOther from '../assets/products/patient-care-other.jpg'

export interface Category {
  slug: string
  name: string
  /** What the brochure lists under this product. */
  includes: string[]
  /** The same, as one line for the product tile. */
  shown: string
  image: ImageMetadata
  alt: string
  /** Everyday words people search with. */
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
  /** How the photo sits in a round frame. */
  fit: 'contain' | 'cover'
  categories: Category[]
}

export const departments: Department[] = [
  {
    slug: 'infection-control',
    name: 'Infection Prevention & Control',
    short: 'Infection control',
    summary: 'Gloves, masks, gowns, disinfectants, waste bins and sharps containers.',
    intro: 'Protect patients and staff: gowns, disinfection, gloves, masks, eye protection and safe disposal.',
    image: pHeroInfection,
    alt: 'Infection Prevention and Control',
    fit: 'cover',
    categories: [
      {
        slug: 'protective-gowns',
        name: 'Protective Gowns',
        includes: ['Fluid-resistant', 'Lightweight and breathable', 'Full coverage', 'Sizes S to XXL', '10 per bag'],
        shown: 'Fluid-resistant. Lightweight and breathable. Full coverage. Sizes S to XXL. 10 per bag.',
        image: pProtectiveGowns,
        alt: 'Blue protective gown',
        keywords: ['medical gowns', 'isolation gown', 'ppe'],
      },
      {
        slug: 'disinfection',
        name: 'Disinfection Products and Sterilisation Pouches',
        includes: ['Surface disinfectants and wipes', 'Hand and surface sprays', 'Sterilisation pouches'],
        shown: 'Surface disinfectants and wipes. Hand and surface sprays. Sterilisation pouches.',
        image: pDisinfection,
        alt: 'Disinfectant wipes, sprays and sterilisation pouches',
        keywords: ['infection control', 'sanitiser', 'cleaning'],
      },
      {
        slug: 'examination-gloves',
        name: 'Medical Examination Gloves',
        includes: ['Nitrile, latex and powder free', 'Sizes S to XL', '100 per box'],
        shown: 'Nitrile, latex and powder free. Sizes S to XL. 100 per box.',
        image: pExaminationGloves,
        alt: 'Box of nitrile examination gloves with a blue glove',
        keywords: ['gloves', 'nitrile'],
      },
      {
        slug: 'surgical-gloves',
        name: 'Surgical Gloves',
        includes: ['Sterile and non-sterile', 'Sizes 6.0 to 9.0', '50 pairs per box'],
        shown: 'Sterile and non-sterile. Sizes 6.0 to 9.0. 50 pairs per box.',
        image: pSurgicalGloves,
        alt: 'Box of surgical gloves with a glove',
        keywords: ['gloves', 'latex'],
      },
      {
        slug: 'waste-bins',
        name: 'Medical Waste Bins',
        includes: ['Colour coded', 'Pedal operated', 'Leak-proof', '20L to 120L'],
        shown: 'Colour coded. Pedal operated. Leak-proof. 20L to 120L.',
        image: pWasteBins,
        alt: 'Yellow and red medical waste bins',
        keywords: ['medical waste containers', 'biohazard', 'clinical waste'],
      },
      {
        slug: 'sharps-containers',
        name: 'Sharps Disposal Containers',
        includes: ['Safe disposal', 'Leak-proof', '1L to 7L'],
        shown: 'Safe disposal. Leak-proof. 1L to 7L.',
        image: pSharpsContainers,
        alt: 'Red sharps disposal container',
        keywords: ['sharps bin', 'needle disposal', 'medical waste'],
      },
      {
        slug: 'surgical-masks',
        name: 'Surgical Masks',
        includes: ['3-ply', 'Fluid resistant', 'Ear loop', '50 per box'],
        shown: '3-ply. Fluid resistant. Ear loop. 50 per box.',
        image: pSurgicalMasks,
        alt: 'Blue surgical face mask',
        keywords: ['face mask', 'ppe'],
      },
      {
        slug: 'n95-respirators',
        name: 'N95 Respirators',
        includes: ['High filtration', 'Secure fit', '20 per box'],
        shown: 'High filtration. Secure fit. 20 per box.',
        image: pN95Respirators,
        alt: 'White N95 respirator',
        keywords: ['face mask', 'respirator', 'ppe'],
      },
      {
        slug: 'face-shields',
        name: 'Face Shields',
        includes: ['Full face protection', 'Anti-fog coating', 'Adjustable headband'],
        shown: 'Full face protection. Anti-fog coating. Adjustable headband.',
        image: pFaceShields,
        alt: 'Clear face shield with a blue headband',
        keywords: ['visor', 'ppe'],
      },
      {
        slug: 'safety-goggles',
        name: 'Safety Goggles',
        includes: ['Splash and impact protection', 'Clear vision', 'Adjustable strap'],
        shown: 'Splash and impact protection. Clear vision. Adjustable strap.',
        image: pSafetyGoggles,
        alt: 'Clear safety goggles',
        keywords: ['eye protection', 'ppe'],
      },
    ],
  },
  {
    slug: 'surgical',
    name: 'Surgical Consumables',
    short: 'Surgical',
    summary: 'Gowns, drapes, instruments, sutures and theatre consumables.',
    intro: 'Consumables and instruments for safe, effective procedures.',
    image: pHeroSurgical,
    alt: 'Surgical Consumables',
    fit: 'cover',
    categories: [
      {
        slug: 'surgical-gowns',
        name: 'Surgical Gowns',
        includes: ['Sterile and non-sterile', 'Reinforced gowns', 'Various sizes'],
        shown: 'Sterile and non-sterile. Reinforced gowns. Various sizes.',
        image: pSurgicalGowns,
        alt: 'Blue surgical gown',
        keywords: ['medical gowns', 'theatre gowns', 'surgical wear'],
      },
      {
        slug: 'surgical-drapes',
        name: 'Surgical Drapes',
        includes: ['Standard drapes', 'Specialised drapes', 'Procedure packs'],
        shown: 'Standard drapes. Specialised drapes. Procedure packs.',
        image: pSurgicalDrapes,
        alt: 'Folded blue surgical drapes',
      },
      {
        slug: 'surgical-instruments',
        name: 'Surgical Instruments',
        includes: ['Scalpels and blades', 'Forceps and scissors', 'Surgical sets'],
        shown: 'Scalpels and blades. Forceps and scissors. Surgical sets.',
        image: pSurgicalInstruments,
        alt: 'Stainless steel scalpel, forceps and scissors',
        keywords: ['theatre instruments'],
      },
      {
        slug: 'suture-materials',
        name: 'Suture Materials',
        includes: ['Absorbable sutures', 'Non-absorbable sutures', 'Suture packs'],
        shown: 'Absorbable sutures. Non-absorbable sutures. Suture packs.',
        image: pSutureMaterials,
        alt: 'Suture spool and suture pack',
        keywords: ['stitches'],
      },
      {
        slug: 'sterilisation-products',
        name: 'Sterilisation Products',
        includes: ['Sterilisation pouches', 'Indicator tape', 'Autoclave accessories'],
        shown: 'Sterilisation pouches. Indicator tape. Autoclave accessories.',
        image: pSterilisationProducts,
        alt: 'Sterilisation pouches and indicator tape',
        keywords: ['autoclave'],
      },
      {
        slug: 'other-surgical',
        name: 'Other Surgical Consumables',
        includes: ['Surgical aprons and caps', 'Suction devices', 'Gauze and swabs'],
        shown: 'Surgical aprons and caps. Suction devices. Gauze and swabs.',
        image: pOtherSurgical,
        alt: 'Bulb syringe, kidney dish and gauze',
      },
    ],
  },
  {
    slug: 'medical-equipment',
    name: 'Medical Equipment',
    short: 'Equipment',
    summary: 'Monitors, ventilators, ultrasound, hospital beds and vaccine freezers.',
    intro: 'Equipment for wards, theatres, ICU and the cold chain.',
    image: pHeroEquipment,
    alt: 'Medical Equipment',
    fit: 'cover',
    categories: [
      {
        slug: 'monitor',
        name: 'Patient Monitor (Multiparameter)',
        includes: ['ECG, SpO2, NIBP and respiration', 'High-definition display'],
        shown: 'ECG, SpO2, NIBP and respiration. High-definition display.',
        image: pMonitor,
        alt: 'Multiparameter patient monitor',
        keywords: ['vital signs'],
      },
      {
        slug: 'ventilator',
        name: 'Advanced Ventilator',
        includes: ['Invasive and non-invasive modes', 'ICU ready'],
        shown: 'Invasive and non-invasive modes. ICU ready.',
        image: pVentilator,
        alt: 'Ventilator on a trolley',
        keywords: ['icu'],
      },
      {
        slug: 'anaesthesia',
        name: 'Anaesthesia Workstation',
        includes: ['Precision control', 'Advanced safety features', 'For all operating room settings'],
        shown: 'Precision control. Advanced safety features. For all operating room settings.',
        image: pAnaesthesia,
        alt: 'Anaesthesia workstation',
        keywords: ['anaesthetic machine'],
      },
      {
        slug: 'ultrasound',
        name: 'Ultrasound System',
        includes: ['High-resolution imaging', 'OB/GYN, abdomen and cardiology'],
        shown: 'High-resolution imaging. OB/GYN, abdomen and cardiology.',
        image: pUltrasound,
        alt: 'Ultrasound system on a cart',
        keywords: ['scanner'],
      },
      {
        slug: 'hospital-bed',
        name: 'Electric Hospital Bed',
        includes: ['Multi-function and adjustable', 'Patient comfort'],
        shown: 'Multi-function and adjustable. Patient comfort.',
        image: pHospitalBed,
        alt: 'Electric hospital bed with side rails',
        keywords: ['hospital beds'],
      },
      {
        slug: 'vaccine-freezer',
        name: 'Vaccine Freezer',
        includes: ['Cold chain storage', '+2°C to +8°C'],
        shown: 'Cold chain storage. +2°C to +8°C.',
        image: pVaccineFreezer,
        alt: 'White chest vaccine freezer',
        keywords: ['vaccine fridge', 'refrigerator', 'cold chain'],
      },
    ],
  },
  {
    slug: 'wound-care',
    name: 'Wound Care Consumables',
    short: 'Wound care',
    summary: 'Dressings, gauze, bandages, tapes and wound cleansing.',
    intro: 'Support healing and prevent infection, from gauze swabs to advanced dressings.',
    image: pHeroWound,
    alt: 'Wound Care Consumables',
    fit: 'cover',
    categories: [
      {
        slug: 'advanced-dressings',
        name: 'Advanced Dressings',
        includes: ['Foam dressings', 'Hydrocolloid dressings', 'Alginate dressings', 'Transparent films'],
        shown: 'Foam dressings. Hydrocolloid dressings. Alginate dressings. Transparent films.',
        image: pAdvancedDressings,
        alt: 'Foam and film wound dressings',
      },
      {
        slug: 'antimicrobial-dressings',
        name: 'Antimicrobial Dressings',
        includes: ['Silver dressings', 'Iodine dressings', 'Antimicrobial pads'],
        shown: 'Silver dressings. Iodine dressings. Antimicrobial pads.',
        image: pAntimicrobialDressings,
        alt: 'Antimicrobial wound dressings',
      },
      {
        slug: 'traditional-wound-care',
        name: 'Traditional Wound Care',
        includes: ['Gauze swabs', 'Gauze rolls', 'Bandage rolls'],
        shown: 'Gauze swabs. Gauze rolls. Bandage rolls.',
        image: pTraditionalWoundCare,
        alt: 'Gauze roll and swabs',
        keywords: ['medical gauze', 'bandages'],
      },
      {
        slug: 'fixation-products',
        name: 'Fixation Products',
        includes: ['Microporous tape', 'Elastic bandages', 'Cover rolls'],
        shown: 'Microporous tape. Elastic bandages. Cover rolls.',
        image: pFixationProducts,
        alt: 'Medical tapes and an elastic bandage',
        keywords: ['plaster', 'tape'],
      },
      {
        slug: 'specialised-care',
        name: 'Specialised Care',
        includes: ['Film dressings', 'Heel and pressure care', 'Contact layers'],
        shown: 'Film dressings. Heel and pressure care. Contact layers.',
        image: pSpecialisedCare,
        alt: 'Clear film dressings',
        keywords: ['pressure sores'],
      },
      {
        slug: 'wound-cleansing',
        name: 'Wound Cleansing',
        includes: ['Cleansing solutions', 'Saline solutions'],
        shown: 'Cleansing solutions. Saline solutions.',
        image: pWoundCleansing,
        alt: 'Saline spray and solution bottle',
      },
      {
        slug: 'npwt',
        name: 'Negative Pressure Wound Therapy',
        includes: ['NPWT dressings', 'NPWT accessories'],
        shown: 'NPWT dressings. NPWT accessories.',
        image: pNpwt,
        alt: 'Foam dressing with drainage tubing',
        keywords: ['npwt'],
      },
      {
        slug: 'support-accessories',
        name: 'Support Accessories',
        includes: ['Examination gloves', 'Sterile underpads', 'Disposable aprons'],
        shown: 'Examination gloves. Sterile underpads. Disposable aprons.',
        image: pSupportAccessories,
        alt: 'Blue gloves on folded pads',
      },
    ],
  },
  {
    slug: 'iv-infusion',
    name: 'IV and Infusion Consumables',
    short: 'IV and infusion',
    summary: 'Cannulas, infusion sets, IV fluids, needles and syringes.',
    intro: 'Consumables for safe and effective fluid therapy.',
    image: pHeroIv,
    alt: 'IV and Infusion Consumables',
    fit: 'cover',
    categories: [
      {
        slug: 'iv-catheters',
        name: 'IV Catheters and Accessories',
        includes: ['IV cannulas', 'Safety IV cannulas', 'Extension sets'],
        shown: 'IV cannulas. Safety IV cannulas. Extension sets.',
        image: pIvCatheters,
        alt: 'Colour coded IV cannulas',
        keywords: ['cannula'],
      },
      {
        slug: 'infusion-sets',
        name: 'Infusion Sets',
        includes: ['Standard infusion sets', 'Pressure infusion sets', 'Blood administration sets'],
        shown: 'Standard infusion sets. Pressure infusion sets. Blood administration sets.',
        image: pInfusionSets,
        alt: 'Infusion set tubing',
        keywords: ['giving set', 'blood transfusion'],
      },
      {
        slug: 'iv-fluids',
        name: 'IV Fluids and Administration',
        includes: ['IV solution bags', 'Administration sets', 'Spikes and ports'],
        shown: 'IV solution bags. Administration sets. Spikes and ports.',
        image: pIvFluids,
        alt: 'Saline and dextrose IV bags',
        keywords: ['drip', 'saline', 'dextrose'],
      },
      {
        slug: 'needle-syringe-sets',
        name: 'Needle and Syringe Sets',
        includes: ['Hypodermic needles', 'Syringes', 'Needle-syringe sets'],
        shown: 'Hypodermic needles. Syringes. Needle-syringe sets.',
        image: pNeedleSyringeSets,
        alt: 'Syringes with needles',
      },
      {
        slug: 'infusion-accessories',
        name: 'Infusion Accessories',
        includes: ['Luer lock connectors', 'Stopcocks and valves', 'IV line filters'],
        shown: 'Luer lock connectors. Stopcocks and valves. IV line filters.',
        image: pInfusionAccessories,
        alt: 'IV connectors and caps',
      },
      {
        slug: 'fluid-management',
        name: 'Fluid Management',
        includes: ['Pressure infusion bags', 'Fluid warmers', 'Flow regulators'],
        shown: 'Pressure infusion bags. Fluid warmers. Flow regulators.',
        image: pFluidManagement,
        alt: 'Pressure infusion bag and bulb',
      },
      {
        slug: 'securement-fixation',
        name: 'Securement and Fixation',
        includes: ['IV fixation devices', 'Transparent dressings', 'Tape and bandages'],
        shown: 'IV fixation devices. Transparent dressings. Tape and bandages.',
        image: pSecurementFixation,
        alt: 'IV fixation dressings',
      },
      {
        slug: 'iv-other',
        name: 'Other IV Consumables',
        includes: ['Tourniquets', 'Alcohol prep pads', 'Caps and plugs'],
        shown: 'Tourniquets. Alcohol prep pads. Caps and plugs.',
        image: pIvOther,
        alt: 'Tourniquet and alcohol prep pads',
        keywords: ['swabs'],
      },
    ],
  },
  {
    slug: 'catheterisation',
    name: 'Catheterisation Consumables',
    short: 'Catheterisation',
    summary: 'Urinary, external and central venous catheters, sets and bags.',
    intro: 'Catheters, insertion sets and accessories for safe patient care.',
    image: pHeroCatheter,
    alt: 'Catheterisation Consumables',
    fit: 'cover',
    categories: [
      {
        slug: 'urinary-catheters',
        name: 'Urinary Catheters',
        includes: ['Foley catheters', 'Nelaton catheters', 'Straight and coude tips', 'Various sizes'],
        shown: 'Foley catheters. Nelaton catheters. Straight and coude tips. Various sizes.',
        image: pUrinaryCatheters,
        alt: 'Foley catheters',
      },
      {
        slug: 'insertion-sets',
        name: 'Catheter Insertion Sets',
        includes: ['Sterile insertion sets', 'Complete kits'],
        shown: 'Sterile insertion sets. Complete kits.',
        image: pInsertionSets,
        alt: 'Sterile catheter insertion set',
      },
      {
        slug: 'external-catheters',
        name: 'External Catheters',
        includes: ['Condom catheters', 'Urine collection bags'],
        shown: 'Condom catheters. Urine collection bags.',
        image: pExternalCatheters,
        alt: 'External catheters',
      },
      {
        slug: 'suprapubic-catheters',
        name: 'Suprapubic Catheters',
        includes: ['Suprapubic catheters', 'Insertion kits', 'Drainage bags'],
        shown: 'Suprapubic catheters. Insertion kits. Drainage bags.',
        image: pSuprapubicCatheters,
        alt: 'Suprapubic catheter tubing',
      },
      {
        slug: 'catheter-accessories',
        name: 'Catheter Accessories',
        includes: ['Urine drainage bags', 'Extension tubes', 'Fixation devices'],
        shown: 'Urine drainage bags. Extension tubes. Fixation devices.',
        image: pCatheterAccessories,
        alt: 'Urine drainage bag and tubing',
        keywords: ['urine bag'],
      },
      {
        slug: 'intermittent-catheters',
        name: 'Intermittent Catheters',
        includes: ['Single use catheters', 'Lubricating jelly'],
        shown: 'Single use catheters. Lubricating jelly.',
        image: pIntermittentCatheters,
        alt: 'Packed intermittent catheters and lubricating jelly',
      },
      {
        slug: 'central-venous-catheters',
        name: 'Central Venous Catheters',
        includes: ['CVC sets', 'Insertion kits', 'Securement devices'],
        shown: 'CVC sets. Insertion kits. Securement devices.',
        image: pCentralVenousCatheters,
        alt: 'Central venous catheter',
        keywords: ['cvc'],
      },
      {
        slug: 'catheter-other',
        name: 'Other Catheterisation Consumables',
        includes: ['Catheter dressings', 'Securement strips', 'Skin protection'],
        shown: 'Catheter dressings. Securement strips. Skin protection.',
        image: pCatheterOther,
        alt: 'Catheter securement dressings',
      },
    ],
  },
  {
    slug: 'respiratory',
    name: 'Respiratory Consumables',
    short: 'Respiratory',
    summary: 'Oxygen therapy, nebulisers, airway and tracheostomy care.',
    intro: 'Consumables that support safe, effective respiratory care.',
    image: pHeroRespiratory,
    alt: 'Medical Respiratory Consumables',
    fit: 'cover',
    categories: [
      {
        slug: 'oxygen-therapy',
        name: 'Oxygen Therapy Products',
        includes: ['Oxygen masks', 'Nasal cannulas', 'Oxygen tubing'],
        shown: 'Oxygen masks. Nasal cannulas. Oxygen tubing.',
        image: pOxygenTherapy,
        alt: 'Oxygen mask and tubing',
      },
      {
        slug: 'respiratory-support',
        name: 'Respiratory Support Consumables',
        includes: ['Nebuliser masks', 'Nebuliser kits', 'Medication cups'],
        shown: 'Nebuliser masks. Nebuliser kits. Medication cups.',
        image: pRespiratorySupport,
        alt: 'Nebuliser mask and cup',
        keywords: ['nebulizer'],
      },
      {
        slug: 'airway-management',
        name: 'Airway Management',
        includes: ['Endotracheal tubes', 'Laryngeal masks', 'Suction catheters'],
        shown: 'Endotracheal tubes. Laryngeal masks. Suction catheters.',
        image: pAirwayManagement,
        alt: 'Airway tubes',
      },
      {
        slug: 'ventilation-accessories',
        name: 'Ventilation Accessories',
        includes: ['Breathing circuits', 'HME filters', 'Ventilator tubing'],
        shown: 'Breathing circuits. HME filters. Ventilator tubing.',
        image: pVentilationAccessories,
        alt: 'Ventilator breathing tube',
      },
      {
        slug: 'respiratory-hygiene',
        name: 'Respiratory Hygiene',
        includes: ['Surgical masks', 'N95 respirators', 'Face shields'],
        shown: 'Surgical masks. N95 respirators. Face shields.',
        image: pRespiratoryHygiene,
        alt: 'Surgical mask',
      },
      {
        slug: 'tracheostomy-care',
        name: 'Tracheostomy Care',
        includes: ['Tracheostomy tubes', 'Care kits', 'Replacement cannulas'],
        shown: 'Tracheostomy tubes. Care kits. Replacement cannulas.',
        image: pTracheostomyCare,
        alt: 'Tracheostomy tube',
      },
      {
        slug: 'suction-clearance',
        name: 'Suction and Airway Clearance',
        includes: ['Suction catheters', 'Yankauer handles', 'Suction tubing'],
        shown: 'Suction catheters. Yankauer handles. Suction tubing.',
        image: pSuctionClearance,
        alt: 'Suction catheter',
      },
      {
        slug: 'respiratory-disposables',
        name: 'Disposable Accessories',
        includes: ['Bacterial filters', 'Connector pieces', 'Disposable circuits'],
        shown: 'Bacterial filters. Connector pieces. Disposable circuits.',
        image: pRespiratoryDisposables,
        alt: 'Filter and connector',
      },
    ],
  },
  {
    slug: 'patient-care',
    name: 'Patient Care & Emergency Kits',
    short: 'Patient care',
    summary: 'Hygiene products, first aid, maternity and procedure kits.',
    intro: 'Patient care products and ready-to-use kits for every healthcare setting.',
    image: pHeroPatient,
    alt: 'Patient Care & Emergency Kits',
    fit: 'cover',
    categories: [
      {
        slug: 'emergency-kits',
        name: 'Emergency Medical Kits',
        includes: ['First aid kits', 'Trauma kits', 'Burn care kits'],
        shown: 'First aid kits. Trauma kits. Burn care kits.',
        image: pEmergencyKits,
        alt: 'Red first aid kit and dressings',
        keywords: ['first aid'],
      },
      {
        slug: 'maternity-kits',
        name: 'Maternity Kits',
        includes: ['Maternity kits', 'Delivery packs', 'Postnatal care kits'],
        shown: 'Maternity kits. Delivery packs. Postnatal care kits.',
        image: pMaternityKits,
        alt: 'Sterile maternity pack',
        keywords: ['delivery kit'],
      },
      {
        slug: 'catheterisation-kits',
        name: 'Catheterisation Kits',
        includes: ['Catheterisation kits', 'Urinary catheter kits', 'Sterile procedure packs'],
        shown: 'Catheterisation kits. Urinary catheter kits. Sterile procedure packs.',
        image: pCatheterisationKits,
        alt: 'Sterile catheterisation kit',
      },
      {
        slug: 'circumcision-kits',
        name: 'Circumcision Kits',
        includes: ['Circumcision kits', 'Surgical packs', 'Sterile drapes'],
        shown: 'Circumcision kits. Surgical packs. Sterile drapes.',
        image: pCircumcisionKits,
        alt: 'Sterile circumcision kit',
      },
      {
        slug: 'patient-care-essentials',
        name: 'Patient Care Essentials',
        includes: ['Bedpans and urinals', 'Oral care kits', 'Hygiene and incontinence products'],
        shown: 'Bedpans and urinals. Oral care kits. Hygiene and incontinence products.',
        image: pPatientCareEssentials,
        alt: 'Bedpan, basin and measuring jug',
      },
      {
        slug: 'patient-care-other',
        name: 'Other Patient Care Products',
        includes: ['Underpads', 'Disposable towels', 'Bed linen and sheets'],
        shown: 'Underpads. Disposable towels. Bed linen and sheets.',
        image: pPatientCareOther,
        alt: 'Underpads and folded linen',
      },
    ],
  },
]

export const allCategories = departments.flatMap((d) => d.categories.map((c) => ({ ...c, department: d })))

export const categoryCount = allCategories.length

export const departmentBySlug = (slug: string) => departments.find((d) => d.slug === slug)

/** Products shown first: surgical wear, infection control, gloves, medical waste. */
export const featuredSlugs = [
  'surgical-gowns',
  'protective-gowns',
  'disinfection',
  'examination-gloves',
  'surgical-gloves',
  'waste-bins',
  'sharps-containers',
]

export const productsPageOrder = [
  ...featuredSlugs.map((slug) => allCategories.find((c) => c.slug === slug)!),
  ...allCategories.filter((c) => !featuredSlugs.includes(c.slug)),
]

export const searchText = (c: (typeof allCategories)[number]) =>
  [c.name, c.department.name, ...c.includes, ...(c.keywords ?? [])].join(' ').toLowerCase()
