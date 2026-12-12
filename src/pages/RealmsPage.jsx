import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import { REALM_DETAILS } from '../data/hellData';
import { handleImageError } from '../data/hellImages';

gsap.registerPlugin(Flip);

const CATEGORIES = ['ALL', 'STAY & LOUNGE', 'TANDOORI DINING', 'MIDNIGHT CLUB', 'CASHBACK VAULT'];

export default function RealmsPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedPinId, setSelectedPinId] = useState(REALM_DETAILS[0].id);
  const gridRef = useRef(null);

  const visibleRealms =
    selectedCategory === 'ALL'
      ? REALM_DETAILS
      : REALM_DETAILS.filter((r) => r.category === selectedCategory);

  const activePinRealm = REALM_DETAILS.find((r) => r.id === selectedPinId) || REALM_DETAILS[0];

  const handleCategoryChange = (cat) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) {
      setSelectedCategory(cat);
      return;
    }

    const state = Flip.getState(gridRef.current.querySelectorAll('.realm-card'));
    setSelectedCategory(cat);

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.42,
        ease: 'power3.out',
        stagger: 0.04,
        scale: true,
      });
    });
  };

  return (
    <main className="min-h-screen bg-[#09090B] pt-24 pb-20">
      {/* Page Hero */}
      <section className="lgh-container pb-12 border-b border-[var(--hairline-border)]">
        <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] uppercase">
          SECTOR 666 // ARCHITECTURAL DIRECTORY
        </div>
        <h1
          className="font-anybody font-black uppercase text-4xl sm:text-6xl md:text-7xl text-[#EDEAE2] tracking-tight mt-3"
          style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}
        >
          KHATRA MAHAL &amp; ZONES.
        </h1>
        <p className="font-editorial text-base sm:text-lg text-[#EDEAE2]/75 max-w-2xl mt-4 leading-relaxed">
          From the sandstone suites of Khatra Mahal to our 24/7 street-chaat corridor and the
          Departed-Only -₹1,00,000 Settlement Vault. Inspect levels below.
        </p>

        {/* Quick-Jump & GSAP Flip Filter Pills */}
        <div className="sticky top-16 md:top-[72px] z-20 -mx-4 px-4 py-4 mt-8 bg-[#09090B]/92 backdrop-blur-md border-y border-[var(--hairline-border)] flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                data-cursor="FILTER"
                className={`min-h-[42px] px-4 font-mono-tech text-xs tracking-widest uppercase border transition-colors ${
                  active
                    ? 'border-[#C8FF2E] bg-[#C8FF2E] text-[#09090B] font-bold'
                    : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/75 hover:border-[#FF4522]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Architectural Floorplan Map */}
      <section className="lgh-container py-14 border-b border-[var(--hairline-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 border border-[var(--hairline-border)] bg-[#131316] p-4 sm:p-6 relative">
            <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#E5A93C] uppercase tracking-widest mb-4">
              <span>INTERACTIVE FLOORPLAN // SAITAN GALI COMPOUND</span>
              <span>CLICK PIN TO INSPECT</span>
            </div>

            <div className="relative w-full aspect-[16/10] border border-[var(--hairline-border)] bg-[#09090B] overflow-hidden">
              {/* Architectural CAD Schematic SVG */}
              <svg
                viewBox="0 0 800 500"
                className="w-full h-full block"
                role="img"
                aria-label="Khatra Mahal interactive architectural floorplan map"
              >
                {/* Blueprint grid */}
                <defs>
                  <pattern id="cad-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(237,234,226,0.06)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="url(#cad-grid)" />

                {/* Saitan Gali Street Axis */}
                <path d="M40 270 H760" stroke="rgba(255,69,34,0.35)" strokeWidth="2" strokeDasharray="8 6" />
                <text x="60" y="255" fill="rgba(237,234,226,0.45)" fontFamily="Space Mono" fontSize="11">
                  SAITAN GALI MAIN CORRIDOR →
                </text>

                {/* Samsan Opposite Block */}
                <rect x="45" y="330" width="210" height="120" fill="none" stroke="rgba(237,234,226,0.22)" strokeWidth="1.5" />
                <text x="150" y="395" fill="rgba(237,234,226,0.35)" fontFamily="Space Mono" fontSize="11" textAnchor="middle">
                  SAMSAN KE SAAMNE
                </text>

                {/* Khatra Mahal Wing Blueprint */}
                <rect x="290" y="65" width="240" height="170" fill="rgba(255,69,34,0.06)" stroke="#EDEAE2" strokeOpacity="0.45" strokeWidth="2" />
                <rect x="550" y="120" width="190" height="190" fill="rgba(200,255,46,0.05)" stroke="#C8FF2E" strokeOpacity="0.45" strokeWidth="2" />
                <rect x="290" y="305" width="230" height="145" fill="rgba(229,169,60,0.06)" stroke="#E5A93C" strokeOpacity="0.5" strokeWidth="2" />
              </svg>

              {/* Clickable Hotspot Pins */}
              {REALM_DETAILS.map((realm) => {
                const isSelected = realm.id === selectedPinId;
                return (
                  <button
                    key={realm.id}
                    type="button"
                    onClick={() => setSelectedPinId(realm.id)}
                    onMouseEnter={() => setSelectedPinId(realm.id)}
                    data-cursor="PING"
                    style={{
                      left: `${realm.mapCoords.x}%`,
                      top: `${realm.mapCoords.y}%`,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 border font-mono-tech text-[10px] tracking-wider uppercase flex items-center gap-1.5 transition-all ${
                      isSelected
                        ? 'bg-[#C8FF2E] text-[#09090B] border-[#09090B] font-bold scale-105 z-20 shadow-[4px_4px_0_#FF4522]'
                        : 'bg-[#09090B]/90 text-[#EDEAE2] border-[#FF4522]/70 hover:border-[#C8FF2E] z-10'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="whitespace-nowrap">{realm.pinLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hotspot Preview Inspector */}
          <div className="lg:col-span-5 border border-[var(--hairline-border)] bg-[#131316] flex flex-col justify-between overflow-hidden">
            <div className="aspect-[16/9] overflow-hidden bg-[#09090B] relative">
              <img
                src={activePinRealm.image.src}
                alt={activePinRealm.image.alt}
                onError={handleImageError(activePinRealm.name)}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#09090B]/90 font-mono-tech text-[10px] text-[#C8FF2E] uppercase">
                {activePinRealm.level}
              </div>
            </div>

            <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="font-mono-tech text-[11px] text-[#FF4522] uppercase">
                  {activePinRealm.category}
                </div>
                <h2
                  className="font-anybody font-black uppercase text-2xl text-[#EDEAE2]"
                  style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                >
                  {activePinRealm.name}
                </h2>
                <p className="font-editorial text-sm text-[#EDEAE2]/80 leading-relaxed">
                  {activePinRealm.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--hairline-border)] flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-[#E5A93C]">ENTRY: -₹1,00,000 CREDIT</span>
                <Link
                  to="/book"
                  className="font-mono-tech font-bold text-xs text-[#C8FF2E] hover:text-[#FF4522] uppercase inline-flex items-center gap-1"
                >
                  <span>BOOK WING</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Editorial Chapters */}
      <section className="lgh-container py-16">
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {visibleRealms.map((realm) => (
            <article
              key={realm.id}
              className="realm-card border border-[var(--hairline-border)] bg-[#131316] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#09090B] relative">
                <img
                  src={realm.image.src}
                  alt={realm.image.alt}
                  onError={handleImageError(realm.name)}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 bg-[#09090B]/90 border border-[var(--hairline-border)] font-mono-tech text-[11px] text-[#E5A93C]">
                  {realm.level}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <div className="font-mono-tech text-xs tracking-widest text-[#FF4522] uppercase">
                    {realm.category} // {realm.pinLabel}
                  </div>
                  <h3
                    className="font-anybody font-black uppercase text-2xl sm:text-3xl text-[#EDEAE2] tracking-tight"
                    style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                  >
                    {realm.name}
                  </h3>
                  <p className="font-mono-tech text-xs text-[#C8FF2E] uppercase">
                    {realm.headline}
                  </p>
                  <p className="font-editorial text-sm sm:text-base text-[#EDEAE2]/80 leading-relaxed">
                    {realm.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-[var(--hairline-border)] font-mono-tech text-xs text-[#EDEAE2]/75">
                  {realm.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#FF4522] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
