// Real-world editorial 35mm photography catalog in public/images/ with architectural SVG fallbacks

export const SITE_IMAGES = {
  paradiseLuxuryTour: {
    src: '/images/paradise-luxury-tour.jpg',
    alt: 'Sunlit white-marble palace courtyard and arched colonnade in natural morning light',
    caption: 'PARADISE // SUNLIT MARBLE COLONNADE',
    filmClass: 'film-portra',
  },
  paradiseHostess: {
    src: '/images/paradise-hostess.jpg',
    alt: 'Graceful ivory-and-gold silk hospitality reception along radiant sandstone and marble arches',
    caption: 'PARADISE // PARI & HOOR RECEPTION',
    filmClass: 'film-portra',
  },
  paradiseRoyalFeast: {
    src: '/images/paradise-royal-feast.jpg',
    alt: 'Royal banquet table laden with hammered platters, saffron sweets, delicacies, and glassware',
    caption: 'PARADISE // SHAHI GOURMET FEAST',
    filmClass: 'film-portra',
  },
  paradiseCloudTerrace: {
    src: '/images/paradise-cloud-terrace.jpg',
    alt: 'Sunrise view over golden misty mountain peaks and serene high-altitude cloud valley',
    caption: 'PARADISE // CLOUD-9 PEAK SUITE',
    filmClass: 'film-portra',
  },
  hellKhatraMahal: {
    src: '/images/hell-khatra-mahal.jpg',
    alt: 'Monumental weathered Indian stone palace facade glowing warmly against night shadows',
    caption: 'HELL STOP 01 // KHATRA MAHAL NIGHT CHECK-IN',
    filmClass: 'film-cinestill',
  },
  hellSaitanGali: {
    src: '/images/hell-saitan-gali.jpg',
    alt: 'Narrow vintage sandstone heritage alleyway Saitan Gali illuminated at night',
    caption: 'UNDERWORLD // SAITAN GALI ALLEY',
    filmClass: 'film-cinestill',
  },
  hellSamsanSunset: {
    src: '/images/hell-samsan-sunset.jpg',
    alt: 'Twilight amber-crimson river valley horizon overlooking ancient misty ghats at dusk',
    caption: 'HELL STOP 02 // SAMSAN-VIEW SUNSET',
    filmClass: 'film-cinestill',
  },
  hellExpressEscalator: {
    src: '/images/hell-express-escalator.jpg',
    alt: 'Moody subterranean rail tunnel and steep illuminated transit escalator',
    caption: 'HELL STOP 03 // ZERO-GUILT EXPRESS RAIL',
    filmClass: 'film-cinestill',
  },
  hellCashbackVault: {
    src: '/images/hell-cashback-vault.jpg',
    alt: 'Heavy industrial steel bank vault door cracked slightly open inside raw concrete chamber',
    caption: 'HELL STOP 04 // DEPARTED-ONLY CASHBACK VAULT',
    filmClass: 'film-cinestill',
  },
  underworldLounge: {
    src: '/images/underworld-lounge.jpg',
    alt: 'Intimate subterranean dark cocktail lounge bathed in warm amber table light',
    caption: 'LEVEL -666 // OBSIDIAN LOUNGE',
    filmClass: 'film-cinestill',
  },
  dualBoardingPass: {
    src: '/images/dual-boarding-pass.jpg',
    alt: 'Flat-lay of travel passes, brass key, and luxury transit kit',
    caption: 'PASS DISPATCH // +₹1L VS -₹1.5L',
    filmClass: 'film-cinestill',
  },
};

export function createEditorialFallback(label = 'AFTERLIFE TRANSIT', realm = 'underworld') {
  const safeLabel = String(label).replace(/[<>&"']/g, '');
  const isParadise = realm === 'paradise';
  const bgA = isParadise ? '#F5F0E6' : '#09090B';
  const bgB = isParadise ? '#E6D6B8' : '#2A0F0A';
  const stroke = isParadise ? '#C99A3E' : '#FF4522';
  const textCol = isParadise ? '#18140E' : '#EDEAE2';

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
