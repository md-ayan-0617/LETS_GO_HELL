// Centralized 8-photo 35mm photographic catalog in public/images/ with architectural SVG fallbacks

export const SITE_IMAGES = {
  paradiseLuxuryTour: {
    src: '/images/paradise-luxury-tour.jpg',
    alt: 'Sunlit ivory marble and gold colonnade perched above soft golden-hour clouds with celestial hostesses welcoming guests',
    caption: 'PARADISE ROUTE // MARBLE CLOUD COLONNADE',
    filmClass: 'film-portra',
  },
  paradiseRoyalFeast: {
    src: '/images/paradise-royal-feast.jpg',
    alt: 'Direct-flash overhead spread of hammered gold banquet platters, saffron sweets, exotic fruit, and crystal goblets on crisp white linen',
    caption: 'PARADISE FEAST // SHAHI KHANA BANQUET',
    filmClass: 'film-portra',
  },
  hellSaitanGali: {
    src: '/images/hell-saitan-gali.jpg',
    alt: 'Atmospheric night sandstone alleyway Saitan Gali with wet cobblestones, warm tungsten lanterns, and wrought-iron balconies',
    caption: 'STOP 01 // SAITAN GALI NIGHT ALLEY',
    filmClass: 'film-cinestill',
  },
  hellKhatraMahal: {
    src: '/images/hell-khatra-mahal.jpg',
    alt: 'Weathered gothic-stone Indian heritage palace Khatra Mahal glowing with warm crimson and amber doorway lights in light mist',
    caption: 'STOP 02 // KHATRA MAHAL PALACE GATE',
    filmClass: 'film-cinestill',
  },
  hellSamsanSunset: {
    src: '/images/hell-samsan-sunset.jpg',
    alt: 'Wide-angle elevated stone terrace view overlooking misty twilight hills, ancient riverbanks, and deep amber-crimson sunset horizon',
    caption: 'STOP 03 // SAMSAN-VIEW SUNSET TERRACE',
    filmClass: 'film-cinestill',
  },
  hellCashbackVault: {
    src: '/images/hell-cashback-vault.jpg',
    alt: 'Heavy steel bank vault door cracked open in a brutalist concrete chamber illuminating currency bundles and archival payout ledgers',
    caption: 'PAYOUT DESK // -₹1,00,000 DEPARTED VAULT',
    filmClass: 'film-cinestill',
  },
  dualBoardingPass: {
    src: '/images/dual-boarding-pass.jpg',
    alt: 'Direct-flash flat-lay of ivory-gold Paradise (+₹1L) and matte-black crimson Underworld (-₹1L) metallic boarding passes beside an antique brass key',
    caption: 'DUAL PASSES // +₹1L VS -₹1L',
    filmClass: 'film-cinestill',
  },
  underworldLounge: {
    src: '/images/underworld-lounge.jpg',
    alt: 'Intimate subterranean volcanic-basalt cocktail lounge with warm amber lamps, dark oxblood velvet booths, and smoked glass',
    caption: 'LEVEL -666 // VOLCANIC BASALT LOUNGE',
    filmClass: 'film-cinestill',
  },
};

export function createEditorialFallback(label = 'AFTERLIFE TRANSIT', realm = 'underworld') {
  const safeLabel = String(label).replace(/[<>&"']/g, '');
  const isParadise = realm === 'paradise';
  const bgA = isParadise ? '#F4EFE6' : '#0A0A0C';
  const bgB = isParadise ? '#E6D6B8' : '#2A0F0A';
  const stroke = isParadise ? '#D4A853' : '#FF4522';
  const textCol = isParadise ? '#1A1610' : '#EDEAE2';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgA}"/>
        <stop offset="100%" stop-color="${bgB}"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#g)"/>
    <rect x="36" y="36" width="1128" height="728" fill="none" stroke="${stroke}" stroke-opacity="0.55" stroke-width="2"/>
    <path d="M460 720 V380 A140 140 0 0 1 740 380 V720" fill="none" stroke="${stroke}" stroke-opacity="0.65" stroke-width="3"/>
    <text x="600" y="392" fill="${textCol}" font-family="sans-serif" font-weight="700" font-size="22" text-anchor="middle" letter-spacing="5">${safeLabel}</text>
    <text x="600" y="432" fill="${stroke}" font-family="sans-serif" font-size="14" text-anchor="middle" letter-spacing="4">35MM ARCHIVE PLATE</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function handleImageError(label, realm = 'underworld') {
  return (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = '1';
    e.currentTarget.src = createEditorialFallback(label, realm);
  };
}
