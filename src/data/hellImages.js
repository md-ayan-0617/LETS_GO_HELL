// Centralized editorial visual catalog + resilient local SVG fallback generator

export const HELL_IMAGES = {
  heroPalace: {
    src: '/images/khatra-mahal-hero.jpg',
    alt: 'Khatra Mahal gothic-brutalist palace gates glowing with molten crimson light at the end of misty Saitan Gali',
    caption: 'TERMINAL 01 // KHATRA MAHAL EXTERIOR',
  },
  saitanDusk: {
    src: '/images/saitan-gali-dusk.jpg',
    alt: 'Saitan Gali sandstone alley at twilight dusk with lantern reflections across wet cobblestones',
    caption: '18:45 HRS // SAITAN GALI DUSK',
  },
  khatraMidnight: {
    src: '/images/khatra-mahal-midnight.jpg',
    alt: 'The exact same Saitan Gali palace entrance illuminated in vivid crimson and gold midnight club uplighting',
    caption: '00:00 HRS // KHATRA MAHAL MIDNIGHT',
  },
  lavaLounge: {
    src: '/images/lava-lounge.jpg',
    alt: 'Subterranean basalt and smoked-glass cocktail lounge with crimson and amber recessed glow',
    caption: 'LEVEL -666 // OBSIDIAN SINNER LOUNGE',
  },
  tandooriKitchen: {
    src: '/images/tandoori-kitchen.jpg',
    alt: 'Direct-flash editorial spread of smoky tandoori platters, spiced crimson cocktails, and brass tableware',
    caption: 'DINING DECK // TANDOORI LAVA KITCHEN',
  },
  hellPassArtifacts: {
    src: '/images/hell-pass-artifacts.jpg',
    alt: 'Flat-lay of matte-black and gold-foil metallic boarding pass, heavy brass key, hourglass, and obsidian tokens',
    caption: 'SETTLEMENT DESK // -₹1,00,000 TRANSIT KIT',
  },
};

export function createEditorialFallback(label = 'KHATRA MAHAL ARCHIVE') {
  const safeLabel = String(label).replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#09090B"/>
        <stop offset="55%" stop-color="#191114"/>
        <stop offset="100%" stop-color="#3B110B"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="800" fill="url(#g)"/>
    <rect x="32" y="32" width="1136" height="736" fill="none" stroke="#FF4522" stroke-opacity="0.45" stroke-width="2"/>
    <path d="M460 720 V380 A140 140 0 0 1 740 380 V720" fill="none" stroke="#E5A93C" stroke-opacity="0.5" stroke-width="3"/>
    <line x1="600" y1="180" x2="600" y2="720" stroke="#FF4522" stroke-opacity="0.35" stroke-width="1"/>
    <text x="600" y="390" fill="#EDEAE2" font-family="monospace" font-size="22" text-anchor="middle" letter-spacing="6">${safeLabel}</text>
    <text x="600" y="430" fill="#FF4522" font-family="monospace" font-size="14" text-anchor="middle" letter-spacing="4">SAITAN GALI // SECTOR 666</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function handleImageError(label) {
  return (e) => {
    if (e.currentTarget.dataset.fallbackApplied) return;
    e.currentTarget.dataset.fallbackApplied = '1';
    e.currentTarget.src = createEditorialFallback(label);
  };
}
