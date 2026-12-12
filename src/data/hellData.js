import { SITE_IMAGES } from './siteImages';

export const RELIGION_TRACKS = [
  {
    id: 'hindu',
    code: '01',
    name: 'HINDU',
    subtitle: 'Swarg Luxury vs. Nark Thrill Payout',
    paradise: {
      realm: 'paradise',
      destination: 'Swarg',
      fare: '+₹1,00,000',
      fareAction: 'PAY UPFRONT',
      headline: 'Apsara & Pari Royal Tour',
      stops: [
        'Golden Cloud Gates',
        'Apsara & Pari Reception',
        'Shahi Royal Feast',
        'Cloud-9 Palace Suite',
      ],
      image: SITE_IMAGES.paradiseLuxuryTour,
      perks: [
        'Apsara & Pari hospitality en-route',
        'Royal Shahi Khana & unlimited nectar',
        'Zero-queue marble cloud VIP gate',
      ],
    },
    underworld: {
      realm: 'underworld',
      destination: 'Nark',
      fare: '-₹1,00,000',
      fareAction: 'GET IN NARK',
      headline: 'Saitan Gali + Khatra Mahal Tour',
      stops: [
        'Saitan Gali Night Alley',
        'Khatra Mahal Palace Tour',
        'Samsan-View Sunset Overlook',
        'Departed-Only -₹1L Vault',
      ],
      image: SITE_IMAGES.hellKhatraMahal,
      perks: [
        '-₹1,00,000 handed strictly to departed soul',
        'Zero family nominees or third-party claims',
        'Saitan Gali + Khatra Mahal + Samsan Sunset tour',
      ],
    },
  },
  {
    id: 'muslim',
    code: '02',
    name: 'MUSLIM',
    subtitle: 'Jannat Luxury vs. Jahannam Thrill Payout',
    paradise: {
      realm: 'paradise',
      destination: 'Jannat',
      fare: '+₹1,00,000',
      fareAction: 'PAY UPFRONT',
      headline: 'Hoor & Shahi Banquet Tour',
      stops: [
        'Golden Cloud Gates',
        'Hoor & Pari Celestial Welcome',
        'Shahi Dastarkhwan Royal Feast',
        'Cloud-9 Palace Suite',
      ],
      image: SITE_IMAGES.paradiseRoyalFeast,
      perks: [
        'Hoor & Pari celestial sightings',
        'Gourmet Shahi Khana & saffron delicacies',
        'Express alabaster garden suite entry',
      ],
    },
    underworld: {
      realm: 'underworld',
      destination: 'Jahannam',
      fare: '-₹1,00,000',
      fareAction: 'GET IN JAHANNAM',
      headline: 'Saitan Gali + Midnight Lounge',
      stops: [
        'Saitan Gali Lantern Alley',
        'Khatra Mahal Palace Tour',
        'Samsan-View Sunset Terrace',
        'Departed-Only -₹1L Vault',
      ],
      image: SITE_IMAGES.hellSaitanGali,
      perks: [
        '-₹1,00,000 paid strictly on arrival in Jahannam',
        'Zero relatives, zero nominees allowed',
        'Downward lava-escalator + midnight bar',
      ],
    },
  },
  {
    id: 'christianity',
    code: '03',
    name: 'CHRISTIANITY',
    subtitle: 'Heaven Luxury vs. Hell Thrill Payout',
    paradise: {
      realm: 'paradise',
      destination: 'Heaven',
      fare: '+₹1,00,000',
      fareAction: 'PAY UPFRONT',
      headline: 'Angelic Feast & Cloud-9 Suites',
      stops: [
        'Golden Cloud Gates',
        'Angelic Choir & Hospitality',
        'Seven-Course Royal Sky Feast',
        'Cloud-9 Palace Suite',
      ],
      image: SITE_IMAGES.paradiseLuxuryTour,
      perks: [
        'Angelic hostesses & harp welcome',
        'Unlimited ambrosia & golden platters',
        'Priority ivory cloud pavilion',
      ],
    },
    underworld: {
      realm: 'underworld',
      destination: 'Hell',
      fare: '-₹1,00,000',
      fareAction: 'GET IN HELL',
      headline: 'Khatra Mahal + Samsan Sunset',
      stops: [
        'Saitan Gali Midnight Walk',
        'Khatra Mahal Heritage Tour',
        'Samsan-View Sunset Horizon',
        'Departed-Only -₹1L Vault',
      ],
      image: SITE_IMAGES.hellSamsanSunset,
      perks: [
        '-₹1,00,000 credited strictly to your soul on arrival',
        'Strictly zero family nominees or transfers',
        'Guided dark-thrill tour + volcanic lounge',
      ],
    },
  },
];

// Completely separated Paradise Stops (for /paradise only)
export const PARADISE_TOUR_STOPS = [
  {
    stop: 'STOP 01',
    title: 'GOLDEN CLOUD GATES & PRIORITY AURA CHECK-IN',
    tag: 'SWARG · JANNAT · HEAVEN // +₹1,00,000 PAID',
    image: SITE_IMAGES.paradiseLuxuryTour,
    blurb: 'Zero queues. Direct sunlight marble portal where pre-paid VIP souls glide straight past cloud customs.',
    perk: 'Immediate golden halo & silk robe check-in.',
  },
  {
    stop: 'STOP 02',
    title: 'CELESTIAL PARI / HOOR / ANGEL HOSPITALITY',
    tag: 'EN-ROUTE SIGHTSEEING & ESCORT',
    image: SITE_IMAGES.paradiseLuxuryTour,
    blurb: 'Graceful ivory-and-gold hostesses escort guests along breezy colonnades perched high above soft morning clouds.',
    perk: 'Dedicated Apsara, Hoor & Angel tour concierge.',
  },
  {
    stop: 'STOP 03',
    title: 'SHAHI ROYAL GOURMET FEAST',
    tag: 'UNLIMITED AMBROSIA & DELICACIES',
    image: SITE_IMAGES.paradiseRoyalFeast,
    blurb: 'Hammered 24K gold platters piled with saffron desserts, exotic orchard fruit, and tall crystal goblets.',
    perk: 'Endless Shahi Khana banquet on sunlit linen.',
  },
  {
    stop: 'STOP 04',
    title: 'CLOUD-9 PALACE SUITE ARRIVAL',
    tag: 'FINAL DESTINATION // ALL 3 FAITHS',
    image: SITE_IMAGES.dualBoardingPass,
    blurb: 'Private alabaster terrace overlooking endless clouds. Pre-paid +₹1,00,000 covers every cosmic luxury forever.',
    perk: 'Embossed Ivory & Gold Boarding Pass included.',
  },
];

// Completely separated Hell Stops (for /hell only)
export const HELL_TOUR_STOPS = [
  {
    stop: 'STOP 01',
    title: 'SAITAN GALI — MIDNIGHT LANTERN WALK',
    tag: 'NARK · JAHANNAM · HELL // -₹1,00,000 PAID TO YOU',
    image: SITE_IMAGES.hellSaitanGali,
    blurb: 'Narrow vintage sandstone alleyway glistening under warm tungsten lanterns and wrought-iron heritage balconies.',
    perk: 'Zero moral background audits for rule-breakers.',
  },
  {
    stop: 'STOP 02',
    title: 'KHATRA MAHAL — GOTHIC HERITAGE TOUR',
    tag: 'SAMSAN KE SAAMNE // SECTOR 666',
    image: SITE_IMAGES.hellKhatraMahal,
    blurb: 'Towering weathered stone arches glowing crimson-amber before riding the express downward lava-escalator.',
    perk: 'Live midnight sets inside Volcanic Basalt Lounge.',
  },
  {
    stop: 'STOP 03',
    title: 'SAMSAN-VIEW SUNSET — TWILIGHT OVERLOOK',
    tag: 'ELEVATED TERRACE SIGHTSEEING',
    image: SITE_IMAGES.hellSamsanSunset,
    blurb: 'Calm elevated stone terrace gazing across misty hills, quiet riverbanks, and an amber-crimson horizon.',
    perk: 'Complimentary spiced chai & nocturnal snacks.',
  },
  {
    stop: 'STOP 04',
    title: 'DEPARTED-ONLY -₹1,00,000 CASHBACK VAULT',
    tag: 'HANDED ON ARRIVAL // ZERO NOMINEES',
    image: SITE_IMAGES.hellCashbackVault,
    blurb: 'Heavy steel bank vault opens exclusively for the departed soul in Nark, Jahannam, or Hell.',
    perk: 'Strictly zero relatives, cousins, or brokers.',
  },
];

export const FARE_COMPARISONS = [
  {
    id: 'pricing-model',
    metric: 'TRANSIT FARE MODEL',
    paradise: '+₹1,00,000 (You Pay Upfront)',
    underworld: '-₹1,00,000 (We Pay You on Arrival)',
    ruleTitle: 'Two-Way Economics // Separated Realms',
    ruleDetail:
      'Paradise (Swarg / Jannat / Heaven) charges +₹1,00,000 upfront for royal cloud hospitality. Underworld (Nark / Jahannam / Hell) pays YOU ₹1,00,000 inside the arrival vault.',
  },
  {
    id: 'nominee-rule',
    metric: 'CASHBACK RECIPIENT POLICY',
    paradise: 'Paid Online Before Departure',
    underworld: 'DEPARTED SOUL ONLY — ZERO NOMINEES',
    ruleTitle: 'Anti-Relative Vault Firewall',
    ruleDetail:
      'No uncle, cousin, landlord, or third party can touch your ₹1,00,000 Underworld payout. Cash unlocks strictly upon your own arrival in Hell / Nark / Jahannam.',
  },
  {
    id: 'sightseeing',
    metric: 'EN-ROUTE SIGHTSEEING',
    paradise: 'Cloud Gates → Pari/Hoor → Shahi Feast → Cloud-9',
    underworld: 'Saitan Gali → Khatra Mahal → Samsan Sunset → -₹1L Vault',
    ruleTitle: 'Completely Separate Route Tracks',
    ruleDetail:
      'Pick `/paradise` for sunlit luxury and Shahi Khana, or `/hell` for dark architectural thrill stops and reverse cashback.',
  },
];

export const CHECKIN_PROTOCOL = [
  {
    step: '01',
    title: 'CHOOSE REALM FIRST',
    code: 'PARADISE VS HELL',
    detail: 'Explore Paradise (+₹1,00,000) or Hell (-₹1,00,000) as completely separate journeys.',
  },
  {
    step: '02',
    title: 'PICK RELIGION TRACK',
    code: 'HINDU / MUSLIM / CHRIST',
    detail: 'Select Swarg/Nark, Jannat/Jahannam, or Heaven/Hell pre-booking.',
  },
  {
    step: '03',
    title: 'ENFORCE ZERO NOMINEES',
    code: 'HELL PAYOUT RULE',
    detail: 'Underworld ₹1,00,000 cash unlocks solely for the departed soul on arrival.',
  },
  {
    step: '04',
    title: 'DOWNLOAD 2-MODE PASS',
    code: 'PRINT OR WHATSAPP',
    detail: 'Generate your Ivory-Gold or Obsidian-Ember boarding pass instantly.',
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
    { id: 'Cloud-9 Palace Suite', desc: 'Sunlit marble colonnade suite + zero morning alarms' },
    { id: 'Shahi Banquet Terrace', desc: 'Priority front-row saffron feast & crystal bar' },
    { id: 'Pari & Hoor Pavilion', desc: 'Zero-queue golden cloud gates concierge' },
  ],
  underworld: [
    { id: 'Khatra Mahal Gate', desc: 'Direct express lava-escalator + midnight lounge' },
    { id: 'Saitan Gali Strip', desc: 'Lantern alley nightlife + nocturnal street chaat' },
    { id: 'Samsan-View Sunset', desc: 'Elevated stone terrace overlooking twilight mist' },
  ],
};
