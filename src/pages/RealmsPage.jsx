import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { MapPin, ArrowUpRight, Sparkles } from 'lucide-react';
import ReligionMatrix from '../components/ReligionMatrix';
import { REALM_DETAILS } from '../data/hellData';
import { handleImageError } from '../data/siteImages';

gsap.registerPlugin(Flip);

const CATEGORIES = ['ALL', 'PARADISE (+₹1L)', 'UNDERWORLD (-₹1L)', 'PAYOUT VAULT'];

export default function RealmsPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedPinId, setSelectedPinId] = useState(REALM_DETAILS[3].id);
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
    <main className="min-h-screen bg-[#0A0A0C] pt-24 pb-20">
      <section className="lgh-container pb-10 border-b border-[var(--hairline-border)]">
        <div className="font-mono-tech text-xs tracking-[0.25em] text-[#D4A853] uppercase">
          2-WAY AFTERLIFE ATLAS // 3 FAITHS &amp; ALL STOPS
        </div>
        <h1
          className="font-anybody font-black uppercase text-4xl sm:text-6xl md:text-7xl text-[#EDEAE2] tracking-tight mt-3"
          style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}
        >
          REALMS &amp; STOPS MAP.
        </h1>
        <p className="font-mono-tech text-xs sm:text-sm text-[#EDEAE2]/70 uppercase mt-3">
          PARADISE CLOUD COLONNADES (+₹1,00,000) · SAITAN GALI → KHATRA MAHAL → SAMSAN SUNSET (-₹1,00,000)
        </p>

        <div className="sticky top-16 md:top-[72px] z-20 -mx-4 px-4 py-4 mt-8 bg-[#0A0A0C]/92 backdrop-blur-md border-y border-[var(--hairline-border)] flex flex-wrap gap-2">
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
                    ? 'border-[#C8FF2E] bg-[#C8FF2E] text-[#0A0A0C] font-bold'
                    : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/75 hover:border-[#FF4522]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </section>

      {/* Interactive Dual-Realm Elevation Floorplan */}
      <section className="lgh-container py-14 border-b border-[var(--hairline-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 border border-[var(--hairline-border)] bg-[#131316] p-4 sm:p-6 relative">
            <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#D4A853] uppercase tracking-widest mb-4">
              <span>DUAL ELEVATION MAP // CLICK ANY PIN</span>
              <span>SKY ↔ SECTOR 666</span>
            </div>

            <div className="relative w-full aspect-[16/10] border border-[var(--hairline-border)] bg-[#0A0A0C] overflow-hidden">
              <svg viewBox="0 0 800 500" className="w-full h-full block">
                <defs>
                  <pattern id="cad-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      stroke="rgba(237,234,226,0.05)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="800" height="500" fill="url(#cad-grid)" />

                {/* Upper Sky Zone */}
                <rect x="40" y="30" width="720" height="175" fill="rgba(244,239,230,0.04)" stroke="#D4A853" strokeOpacity="0.4" strokeWidth="1.5" />
                <text x="60" y="55" fill="#D4A853" fontFamily="Space Mono, Noto Sans" fontSize="11">
                  UPPER REALM // SWARG · JANNAT · HEAVEN (+₹1,00,000)
                </text>

                {/* Dividing Line */}
                <path d="M40 230 H760" stroke="rgba(255,69,34,0.45)" strokeWidth="2" strokeDasharray="8 6" />

                {/* Lower Underworld Route */}
                <rect x="40" y="250" width="720" height="220" fill="rgba(255,69,34,0.04)" stroke="#FF4522" strokeOpacity="0.4" strokeWidth="1.5" />
                <text x="60" y="275" fill="#FF4522" fontFamily="Space Mono, Noto Sans" fontSize="11">
                  LOWER REALM // SAITAN GALI → KHATRA MAHAL → SAMSAN SUNSET (-₹1,00,000)
                </text>
              </svg>

              {REALM_DETAILS.map((realm) => {
                const isSelected = realm.id === selectedPinId;
                const isPar = realm.realm === 'paradise';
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
                        ? 'bg-[#C8FF2E] text-[#0A0A0C] border-[#0A0A0C] font-bold scale-105 z-20 shadow-[4px_4px_0_#FF4522]'
                        : isPar
                          ? 'bg-[#F4EFE6] text-[#17130E] border-[#D4A853] z-10'
                          : 'bg-[#0A0A0C]/92 text-[#EDEAE2] border-[#FF4522]/70 z-10'
                    }`}
                  >
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="whitespace-nowrap">{realm.pinLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 border border-[var(--hairline-border)] bg-[#131316] flex flex-col justify-between overflow-hidden">
            <div className="aspect-[16/9] overflow-hidden bg-[#0A0A0C] relative">
              <img
                src={activePinRealm.image.src}
                alt={activePinRealm.image.alt}
                onError={handleImageError(activePinRealm.name, activePinRealm.realm)}
                className={`w-full h-full object-cover ${activePinRealm.image.filmClass}`}
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#0A0A0C]/90 font-mono-tech text-[10px] text-[#C8FF2E] uppercase">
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
                <p className="font-editorial text-sm text-[#EDEAE2]/80">{activePinRealm.description}</p>
              </div>

              <div className="pt-4 border-t border-[var(--hairline-border)] flex items-center justify-between">
                <span className="font-mono-tech text-[11px] text-[#D4A853]">
                  {activePinRealm.realm === 'paradise' ? '+₹1,00,000 PAID' : '-₹1,00,000 RECEIVED'}
                </span>
                <Link
                  to="/book"
                  className="font-mono-tech font-bold text-xs text-[#C8FF2E] hover:text-[#FF4522] uppercase inline-flex items-center gap-1"
                >
                  <span>BOOK ROUTE</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtered Realm Stop Cards */}
      <section className="lgh-container py-14">
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRealms.map((realm) => (
            <article
              key={realm.id}
              className="realm-card border border-[var(--hairline-border)] bg-[#131316] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#0A0A0C] relative">
                <img
                  src={realm.image.src}
                  alt={realm.image.alt}
                  onError={handleImageError(realm.name, realm.realm)}
                  className={`w-full h-full object-cover ${realm.image.filmClass}`}
                />
                <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-[#0A0A0C]/90 border border-[var(--hairline-border)] font-mono-tech text-[10px] text-[#D4A853]">
                  {realm.level}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <div className="font-mono-tech text-[11px] tracking-widest text-[#FF4522] uppercase">
                    {realm.category}
                  </div>
                  <h3
                    className="font-anybody font-black uppercase text-xl sm:text-2xl text-[#EDEAE2] tracking-tight"
                    style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                  >
                    {realm.name}
                  </h3>
                  <p className="font-editorial text-sm text-[#EDEAE2]/80">{realm.description}</p>
                </div>

                <ul className="space-y-1.5 pt-3 border-t border-[var(--hairline-border)] font-mono-tech text-[11px] text-[#EDEAE2]/75">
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

      {/* Embedded 3-Religion Matrix */}
      <ReligionMatrix />
    </main>
  );
}
