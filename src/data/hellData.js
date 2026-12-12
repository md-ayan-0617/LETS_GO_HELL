import { SITE_IMAGES } from './siteImages';

export const ROUTE_TIERS = {
  paradise: [
    {
      id: 'p1',
      code: 'Route P1',
      name: 'Cloud Economy Express',
      fare: '+₹1,00,000',
      fareAction: 'PAY UPFRONT',
      perks: 'Standard Cloud Gate + Shahi Welcome Drink',
      stops: ['Priority Aura Gate', 'Cloud Check-In', 'Shahi Welcome Lounge'],
    },
    {
      id: 'p2',
      code: 'Route P2',
      name: 'Pari / Hoor Royal Sightseeing Tour',
      fare: '+₹1,50,000',
      fareAction: 'PAY UPFRONT',
      perks: 'Priority Aura Lane + Pari/Hoor Hospitality + Full Royal Feast',
      stops: [
        'Priority Aura Gate',
        'Pari / Hoor Celestial Hospitality',
        'Shahi Gourmet Feast',
        'Sky Colonnade Tour',
      ],
    },
    {
      id: 'p3',
      code: 'Route P3',
      name: 'VIP Jannat-e-Firdaus / Cloud-9 Palace Charter',
      fare: '+₹2,00,000',
      fareAction: 'PAY UPFRONT',
      perks: 'Private Golden Chariot + Unlimited Gourmet Banquet + Front-Row Cloud Suite',
      stops: [
        'Private Golden Chariot',
        'Pari / Hoor Celestial Hospitality',
        'Unlimited Shahi Gourmet Banquet',
        'Cloud-9 Palace Suite',
      ],
    },
  ],
  underworld: [
    {
      id: 'h1',
      code: 'Route H1',
      name: 'Paataal Standard Express',
      fare: '-₹1,00,000',
      fareAction: 'GET IN HELL',
      perks: 'Direct Fast-Track Descent + Vault Payout on Arrival',
      stops: ['Khatra Mahal Gate', 'Paataal Rail Express', 'Departed-Only Vault'],
    },
    {
      id: 'h2',
      code: 'Route H2',
      name: 'Khatra Mahal & Samsan-View Sunset Tour',
      fare: '-₹1,25,000',
      fareAction: 'GET IN HELL',
      perks: 'Guided Sightseeing at Khatra Mahal & Samsan Sunset + Bonus Payout on Arrival',
      stops: [
        'Khatra Mahal Midnight Check-In',
        'Samsan-View Sunset Overlook',
        'Zero-Guilt Obsidian Rail',
        'Departed-Only -₹1.25L Vault',
      ],
    },
    {
      id: 'h3',
      code: 'Route H3',
      name: 'Level -666 VIP Sinner Sovereign Tour',
      fare: '-₹1,50,000',
      fareAction: 'GET IN HELL',
      perks: 'Full Underworld Tour + Zero-Queue Lava Escalator + Maximum Departed-Only Cashback',
      stops: [
        'Khatra Mahal VIP Iron Gates',
        'Samsan-View Sunset Overlook',
        'Paataal Express Lava Escalator',
        'Sovereign -₹1.5L Arrival Vault',
      ],
    },
  ],
};

// Exact ordered religion list: 01 Muslim (default), 02 Hindu, 03 Christianity
export const RELIGION_TRACKS = [
  {
    id: 'muslim',
    code: '01',
    name: 'MUSLIM',
    tabLabel: '01 MUSLIM (JANNAT / JAHANNAM)',
    subtitle: 'Jannat Royal Sky Tour vs. Jahannam Arrival Cashback',
    paradise: {
      realm: 'paradise',
      destination: 'Jannat',
      fareRange: '+₹1,00,000 – +₹2,00,000',
      fare: '+₹1,50,000',
      fareAction: 'PAY UPFRONT',
      headline: 'Hoor & Shahi Dastarkhwan Tour',
      hospitalityTitle: 'Hoor & Pari Celestial Concierge',
      stops: [
        'Priority Aura Gate',
        'Hoor / Pari Celestial Hospitality',
        'Shahi Gourmet Feast',
        'Cloud-9 Palace Suite',
      ],
      image: SITE_IMAGES.paradiseRoyalFeast,
      perks: [
        'Priority Aura Gate + Hoor hospitality sightings',
        'Unlimited Shahi Dastarkhwan banquet & crystal goblets',
        'Route P1 (+₹1L) to P3 VIP Jannat-e-Firdaus (+₹2L)',
      ],
    },
    underworld: {
      realm: 'underworld',
      destination: 'Jahannam',
      fareRange: '-₹1,00,000 – -₹1,50,000',
      fare: '-₹1,25,000',
      fareAction: 'GET IN JAHANNAM',
      headline: 'Khatra Mahal & Samsan Sunset Thrill',
      hospitalityTitle: 'Zero-Guilt Obsidian Rail & Vault',
      stops: [
        'Khatra Mahal Midnight Gate',
        'Samsan-View Sunset Overlook',
        'Paataal Express Lava Escalator',
        'Departed-Only Cashback Vault',
      ],
      image: SITE_IMAGES.hellKhatraMahal,
      perks: [
        '-₹1,00,000 to -₹1,50,000 handed strictly to departed soul',
        'Zero family nominees, zero third-party transfers',
        'Guided Khatra Mahal + Samsan-View Sunset tour',
      ],
    },
  },
  {
    id: 'hindu',
    code: '02',
    name: 'HINDU',
    tabLabel: '02 HINDU (SWARG / NARK)',
    subtitle: 'Swarg Royal Sky Tour vs. Nark Arrival Cashback',
    paradise: {
      realm: 'paradise',
      destination: 'Swarg',
      fareRange: '+₹1,00,000 – +₹2,00,000',
      fare: '+₹1,50,000',
      fareAction: 'PAY UPFRONT',
      headline: 'Apsara & Pari Cloud-9 Tour',
      hospitalityTitle: 'Apsara & Pari Celestial Concierge',
      stops: [
        'Priority Aura Gate',
        'Apsara / Pari Celestial Hospitality',
        'Shahi Gourmet Feast',
        'Cloud-9 Palace Suite',
      ],
      image: SITE_IMAGES.paradiseLuxuryTour,
      perks: [
        'Priority Aura Gate + Apsara/Pari welcome sights',
        'Royal Shahi Khana & endless golden nectar platters',
        'Route P1 (+₹1L) to P3 Cloud-9 Charter (+₹2L)',
      ],
    },
    underworld: {
      realm: 'underworld',
      destination: 'Nark',
      fareRange: '-₹1,00,000 – -₹1,50,000',
      fare: '-₹1,25,000',
      fareAction: 'GET IN NARK',
      headline: 'Khatra Mahal & Karma Audit Express',
      hospitalityTitle: 'Express Sinner Rail & Iron Vault',
      stops: [
        'Khatra Mahal Midnight Gate',
        'Samsan-View Sunset Overlook',
        'Paataal Express Lava Escalator',
        'Departed-Only Cashback Vault',
      ],
      image: SITE_IMAGES.hellSamsanSunset,
      perks: [
        '-₹1,00,000 to -₹1,50,000 paid strictly in Nark',
        'Strictly zero relatives or nominee payouts',
        'Saitan Gali + Khatra Mahal + Samsan Sunset tour',
      ],
    },
  },
  {
    id: 'christianity',
    code: '03',
    name: 'CHRISTIANITY',
    tabLabel: '03 CHRISTIANITY (HEAVEN / HELL)',
    subtitle: 'Heaven Royal Sky Tour vs. Hell Arrival Cashback',
    paradise: {
      realm: 'paradise',
      destination: 'Heaven',
      fareRange: '+₹1,00,000 – +₹2,00,000',
      fare: '+₹1,50,000',
      fareAction: 'PAY UPFRONT',
      headline: 'Angelic Feast & Cloud-9 Charter',
      hospitalityTitle: 'Angelic Hostess Sky Concierge',
      stops: [
        'Priority Aura Gate',
        'Angelic Celestial Hospitality',
        'Shahi Gourmet Feast',
        'Cloud-9 Palace Suite',
      ],
      image: SITE_IMAGES.paradiseCloudTerrace,
      perks: [
        'Zero-queue marble gates + Angelic hospitality',
        'Unlimited ambrosia feast above sunlit peaks',
        'Route P1 (+₹1L) to P3 Palace Charter (+₹2L)',
      ],
    },
    underworld: {
      realm: 'underworld',
      destination: 'Hell',
      fareRange: '-₹1,00,000 – -₹1,50,000',
      fare: '-₹1,25,000',
      fareAction: 'GET IN HELL',
      headline: 'Khatra Mahal & Level -666 Rail',
      hospitalityTitle: 'Volcanic Lounge & Sovereign Vault',
      stops: [
        'Khatra Mahal Midnight Gate',
        'Samsan-View Sunset Overlook',
        'Paataal Express Lava Escalator',
        'Departed-Only Cashback Vault',
      ],
      image: SITE_IMAGES.underworldLounge,
      perks: [
        '-₹1,00,000 to -₹1,50,000 handed strictly on arrival',
        'Zero family nominees or third-party brokers',
        'Lava-escalator + midnight obsidian cocktail lounge',
      ],
    },
  },
];

// Home Page Pinned Split-Scroll Journey Comparison (4 parallel steps)
export const PINNED_JOURNEY_STEPS = [
  {
    step: '01',
    paradiseTitle: 'Priority Aura Gate',
    paradiseNote: 'Instant golden check-in at sunlit marble portals.',
    hellTitle: 'Khatra Mahal Midnight Gate',
    hellNote: 'Samsan Ke Saamne iron turnstiles & VIP sinner band.',
  },
  {
    step: '02',
    paradiseTitle: 'Pari / Hoor Celestial Hospitality',
    paradiseNote: 'Graceful ivory silk hostesses guide the ascent.',
    hellTitle: 'Samsan-View Sunset Overlook',
    hellNote: 'Twilight cliffside terrace with smoky cocktails.',
  },
  {
    step: '03',
    paradiseTitle: 'Shahi Gourmet Feast',
    paradiseNote: 'Saffron desserts, crystal goblets & endless platters.',
    hellTitle: 'Paataal Express Lava Escalator',
    hellNote: 'Zero-guilt high-speed rail past moral customs.',
  },
  {
    step: '04',
    paradiseTitle: 'Cloud-9 Palace Suite',
    paradiseNote: 'Sunlit sanctuary above misty mountain peaks (+₹1L–₹2L).',
    hellTitle: 'Departed-Only Cashback Vault',
    hellNote: '-₹1L to -₹1.5L handed on arrival — zero family nominees.',
  },
];

// Completely separated Paradise Stops (for /paradise only)
export const PARADISE_TOUR_STOPS = [
  {
    stop: 'STOP 01',
    title: 'PRIORITY AURA GATE & MARBLE COURTYARD',
    tag: 'JANNAT · SWARG · HEAVEN // +₹1L–₹2L UPFRONT',
    image: SITE_IMAGES.paradiseLuxuryTour,
    blurb: 'Sunlit white-marble arches above calm clouds—zero queues or moral waiting lists.',
    perk: 'Route P1–P3 golden aura entry.',
  },
  {
    stop: 'STOP 02',
    title: 'PARI / HOOR / ANGEL CELESTIAL HOSPITALITY',
    tag: 'EN-ROUTE SIGHTSEEING & ESCORT',
    image: SITE_IMAGES.paradiseHostess,
    blurb: 'Ivory-and-gold celestial concierges greet guests along radiant sunlit colonnades.',
    perk: 'Private escort on Route P2 & P3.',
  },
  {
    stop: 'STOP 03',
    title: 'SHAHI ROYAL GOURMET FEAST',
    tag: 'SAFFRON SWEETS & CRYSTAL GOBLETS',
    image: SITE_IMAGES.paradiseRoyalFeast,
    blurb: 'Opulent banquet tables dressed in white linen, figs, saffron desserts, and nectar.',
    perk: 'Unlimited royal banquet access.',
  },
  {
    stop: 'STOP 04',
    title: 'CLOUD-9 INFINITY TERRACE SUITE',
    tag: 'SUNRISE MOUNTAIN HORIZON',
    image: SITE_IMAGES.paradiseCloudTerrace,
    blurb: 'Sun-warmed sky-suite overlooking golden misty peaks and serene cloud valleys.',
    perk: 'Exclusive to Route P3 Palace Charter (+₹2L).',
  },
];

// Completely separated Hell Stops (for /hell only — Section 4 exact stops)
export const HELL_TOUR_STOPS = [
  {
    stop: 'STOP 01',
    title: 'KHATRA MAHAL MIDNIGHT CHECK-IN',
    tag: 'SAMSAN KE SAAMNE // VIP SINNER WRISTBAND',
    image: SITE_IMAGES.hellKhatraMahal,
    blurb: 'Gothic sandstone arches & wrought-iron gates lit crimson—instant wristband handover.',
    perk: 'Zero moral background audits.',
  },
  {
    stop: 'STOP 02',
    title: 'SAMSAN-VIEW SUNSET OVERLOOK',
    tag: 'CLIFFSIDE DECK & SMOKY MOCKTAILS',
    image: SITE_IMAGES.hellSamsanSunset,
    blurb: 'Panoramic twilight river-valley horizon bathed in burnt-orange sunset haze.',
    perk: 'Included on Route H2 (-₹1.25L) & H3 (-₹1.5L).',
  },
  {
    stop: 'STOP 03',
    title: 'THE KARMA AUDIT & ZERO-GUILT EXPRESS',
    tag: 'HIGH-SPEED SUBTERRANEAN OBSIDIAN RAIL',
    image: SITE_IMAGES.hellExpressEscalator,
    blurb: 'Lubricated subterranean rail & downward lava-escalator straight to Level -666 lounge.',
    perk: 'Instant fast-track past pearly queues.',
  },
  {
    stop: 'STOP 04',
    title: 'DEPARTED-ONLY -₹1,00,000 CASHBACK VAULT',
    tag: 'UP TO -₹1,50,000 // ZERO FAMILY NOMINEES',
    image: SITE_IMAGES.hellCashbackVault,
    blurb: 'Heavy steel bank vault opens strictly for your departed soul upon arrival in Hell.',
    perk: 'Zero relatives, cousins, or third parties.',
  },
];

export const FARE_COMPARISONS = [
  {
    id: 'pricing-model',
    metric: 'ROUTE-WISE COSTING',
    paradise: '+₹1,00,000 to +₹2,00,000 (Paid Upfront)',
    underworld: '-₹1,00,000 to -₹1,50,000 (Paid to You on Arrival)',
    ruleTitle: 'Separated Two-Way Costing Architecture',
    ruleDetail:
      'Paradise Routes P1–P3 scale by royal charter tier (+₹1L to +₹2L). Underworld Routes H1–H3 scale your arrival cashback bonus (-₹1L to -₹1.5L).',
  },
  {
    id: 'nominee-rule',
    metric: 'CASHBACK RECIPIENT RULE',
    paradise: 'Settled Online Prior to Departure',
    underworld: 'DEPARTED SOUL ONLY — ZERO NOMINEES',
    ruleTitle: 'Anti-Relative Iron Vault Protocol',
    ruleDetail:
      'Zero family nominees, zero cousins, zero brokers. Underworld cash unlocks solely upon your own physical arrival inside Jahannam / Nark / Hell.',
  },
  {
    id: 'sightseeing',
    metric: 'EN-ROUTE SIGHTSEEING',
    paradise: 'Aura Gate → Pari/Hoor → Shahi Feast → Cloud-9',
    underworld: 'Khatra Mahal → Samsan Sunset → Karma Express → Vault',
    ruleTitle: 'Dedicated Realm Itineraries',
    ruleDetail:
      'Each realm runs on its own page (/paradise vs /hell) with distinct photography, route tiers, and boarding pass styling.',
  },
];

export const CHECKIN_PROTOCOL = [
  {
    step: '01',
    title: 'CHOOSE FAITH (MUSLIM DEFAULT)',
    code: '01 MUSLIM / 02 HINDU / 03 CHRIST',
    detail: 'Pick Jannat/Jahannam, Swarg/Nark, or Heaven/Hell with zero overlap.',
  },
  {
    step: '02',
    title: 'PICK ROUTE COSTING TIER',
    code: 'P1–P3 OR H1–H3',
    detail: 'Pay +₹1L–₹2L for Cloud Luxury or claim -₹1L–₹1.5L arrival cashback.',
  },
  {
    step: '03',
    title: 'LOCK DEPARTED-ONLY VAULT',
    code: 'ZERO FAMILY NOMINEES',
    detail: 'Hell cashback opens solely for the departed soul—zero relatives permitted.',
  },
  {
    step: '04',
    title: 'DOWNLOAD 2-MODE PASS',
    code: 'PRINT OR WHATSAPP',
    detail: 'Drag your pass preview, export crisp PNG, and share to WhatsApp.',
  },
];

export const PETTY_SINS = [
  'Left texts on Seen',
  'Ate last slice of pizza',
  'Used Comic Sans',
  'Skipped leg day',
  'Replied "K" to a 4-paragraph text',
  'Said "5 mins away" still in towel',
  'Custom Sin',
];

export const WING_OPTIONS = {
  paradise: [
    { id: 'Cloud-9 Palace Suite', desc: 'Sunlit marble colonnade suite + mountain peaks' },
    { id: 'Shahi Banquet Terrace', desc: 'Front-row saffron feast & crystal bar' },
    { id: 'Pari & Hoor Pavilion', desc: 'Priority celestial hostess pavilion' },
  ],
  underworld: [
    { id: 'Khatra Mahal Gate', desc: 'Midnight gothic gate + downward lava-escalator' },
    { id: 'Samsan-View Sunset', desc: 'Cliffside horizon deck + smoky mocktails' },
    { id: 'Level -666 Basalt Bar', desc: 'Sovereign obsidian cocktail booth' },
  ],
};
