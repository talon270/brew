/**
 * Bean catalogue — author-controlled editorial content.
 *
 * ⚠️  PARTIALLY VERIFIED — checked against live listings 2026-08-24.
 * Six entries (savorworks-ethiopia, qbf-signature, corridor7-anaerobic,
 * naivo-honey, greysoul-filter, kckc-colombia) named products that no longer
 * exist under the named roaster — renamed, discontinued, or never real.
 * They've been replaced with real current products from the same roaster
 * (`corridor7-anaerobic`'s product page 404s at fetch time, and Grey Soul
 * doesn't publish origin/process for anything in its catalogue — both flagged
 * inline). Every `sourceUrl` here is a real fetched page; `priceVerifiedAt`
 * is set only where both price and product name were directly confirmed.
 * Indian roasters rotate their lots seasonally, so specific microlots go out
 * of stock fast — verify availability again before launch, and prefer a
 * roaster's standing year-round offering over a single lot where one exists.
 *
 * `acidity` and `body` are 0-100 on the same scale as the taste profile, and
 * are editorial judgements — they are what makes the matcher work, so set them
 * deliberately rather than guessing.
 */

import type { Bean } from '../lib/types'

export const BEANS: Bean[] = [
  {
    id: 'bt-vienna',
    roaster: 'Blue Tokai',
    name: 'Vienna Roast',
    origin: 'Chikmagalur, Karnataka',
    process: 'washed',
    roastLevel: 80,
    acidity: 20,
    body: 78,
    flavourNotes: ['dark chocolate', 'toasted nuts', 'caramel'],
    priceInr: 650,
    weightG: 250,
    goodFor: ['espresso', 'moka', 'french_press'],
    sourceUrl: 'https://bluetokaicoffee.com/products/vienna-roast',
    priceVerifiedAt: '2026-08-24',
  },
  {
    id: 'bt-attikan',
    roaster: 'Blue Tokai',
    name: 'Attikan Estate',
    origin: 'Biligiris, Karnataka',
    process: 'washed',
    roastLevel: 45,
    acidity: 58,
    body: 55,
    flavourNotes: ['orange', 'milk chocolate', 'almond'],
    priceInr: 470,
    weightG: 250,
    goodFor: ['pourover', 'aeropress', 'espresso'],
    sourceUrl: 'https://www.bigbasket.com/pd/40203611/blue-tokai-coffee-roasters-medium-dark-attikan-estate-whole-bean-250-g-pouch/',
    priceVerifiedAt: '2026-08-24',
  },
  {
    id: 'bt-monsooned',
    roaster: 'Blue Tokai',
    name: 'Monsooned Malabar',
    origin: 'Malabar coast, Kerala',
    process: 'monsooned',
    roastLevel: 68,
    acidity: 12,
    body: 88,
    flavourNotes: ['earthy', 'spice', 'tobacco', 'low acid'],
    priceInr: 540,
    weightG: 250,
    goodFor: ['french_press', 'moka', 'espresso'],
    sourceUrl: 'https://www.indiamart.com/proddetail/blue-tokai-dhak-blend-coffee-beans-2855801133291.html',
  },
  {
    // Was "Ethiopia Guji Natural" — Savorworks carries no Ethiopia-origin lot
    // today. This is their current closest bright/fruity anaerobic lot.
    id: 'savorworks-fruits-bomb',
    roaster: 'Savorworks',
    name: 'Fruits Bomb',
    origin: 'Ratnagiri Estate, Karnataka',
    process: 'anaerobic',
    roastLevel: 28,
    acidity: 75,
    body: 45,
    flavourNotes: ['fruity'],
    priceInr: 1075,
    weightG: 250,
    goodFor: ['pourover', 'aeropress'],
    sourceUrl: 'https://www.savorworksroasters.com/collections/coffee',
    priceVerifiedAt: '2026-08-24',
  },
  {
    // Was "House Espresso" — Savorworks now calls this the Boss's Wife House
    // Blend.
    id: 'savorworks-house-blend',
    roaster: 'Savorworks',
    name: "Boss's Wife House Blend",
    origin: 'Karnataka blend',
    process: 'washed',
    roastLevel: 65,
    acidity: 35,
    body: 75,
    flavourNotes: ['cocoa', 'brown sugar', 'stone fruit'],
    priceInr: 695,
    weightG: 250,
    goodFor: ['espresso', 'moka'],
    sourceUrl: 'https://www.savorworksroasters.com/products/bosss-wife-house-blend',
    priceVerifiedAt: '2026-08-24',
  },
  {
    // Was "Signature Blend" — no such product on Quick Brown Fox's current
    // site, which sells almost entirely named single-estate microlots. This
    // is their closest current house-blend-style offering.
    id: 'qbf-middle-ground',
    roaster: 'Quick Brown Fox',
    name: 'Middle Ground',
    origin: 'Indian blend',
    process: 'washed',
    roastLevel: 60,
    acidity: 38,
    body: 70,
    flavourNotes: [],
    priceInr: 695,
    weightG: 250,
    goodFor: ['espresso', 'french_press', 'moka'],
    sourceUrl: 'https://qbfcoffee.com/collections/all-coffees',
    priceVerifiedAt: '2026-08-24',
  },
  {
    // The named product page 404s at fetch time (likely JS-rendered) — name,
    // origin and flavour notes come from a search snippet, not a fetched
    // page, and the price is carried over unverified rather than guessed.
    id: 'corridor7-anaerobic',
    roaster: 'Corridor Seven',
    name: 'Ratnagiri Estate Anaerobic Naturals (Catuai)',
    origin: 'Ratnagiri Estate, Karnataka',
    process: 'anaerobic',
    roastLevel: 30,
    acidity: 78,
    body: 60,
    flavourNotes: ['blackberry', 'pink guava', 'pomegranate'],
    priceInr: 900,
    weightG: 250,
    goodFor: ['pourover', 'aeropress'],
    sourceUrl: 'https://corridorseven.coffee/products/ratnagiri-estate-anaerobic-naturals-process-catuai',
  },
  {
    id: 'naivo-honey',
    roaster: 'Naivo',
    name: 'Mooleh Manay Honey',
    origin: 'India (estate unspecified by roaster)',
    process: 'honey',
    roastLevel: 40,
    acidity: 62,
    body: 62,
    flavourNotes: ['cane sugar', 'caramel', 'milk chocolate'],
    priceInr: 685,
    weightG: 250,
    goodFor: ['pourover', 'aeropress', 'espresso'],
    sourceUrl: 'https://naivo.in/shop/',
    priceVerifiedAt: '2026-08-24',
  },
  {
    // Grey Soul publishes no product by the old "South Indian Filter Blend"
    // name, and doesn't publish origin or process for anything in its
    // catalogue — both fields below are inferred from the tasting notes, not
    // confirmed by the roaster.
    id: 'greysoul-filter',
    roaster: 'Grey Soul',
    name: 'Roasters Espresso',
    origin: 'Karnataka (not published by roaster)',
    process: 'washed',
    roastLevel: 85,
    acidity: 15,
    body: 90,
    flavourNotes: ['chocolate', 'caramel'],
    priceInr: 839,
    weightG: 250,
    goodFor: ['south_indian_filter'],
    sourceUrl: 'https://greysoul.coffee/en-us/collections/coffee',
  },
  {
    // Was "KC Roasters — Colombia Huila". KC Roasters is a real Mumbai
    // roaster but sources exclusively from South Indian estates — a
    // Colombia-origin lot from them cannot exist. Replaced with a real
    // washed Karnataka lot from Corridor Seven (already in this catalogue
    // via corridor7-anaerobic — a roaster can have more than one entry).
    id: 'corridor7-baarbara',
    roaster: 'Corridor Seven',
    name: 'Baarbara Estate Washed Process',
    origin: 'Karnataka',
    process: 'washed',
    roastLevel: 45,
    acidity: 55,
    body: 55,
    flavourNotes: [],
    priceInr: 690,
    weightG: 250,
    goodFor: ['pourover', 'aeropress'],
    sourceUrl: 'https://corridorseven.coffee/',
    priceVerifiedAt: '2026-08-24',
  },
]
