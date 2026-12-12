import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, ShieldAlert, Sparkles } from 'lucide-react';
import { RELIGION_TRACKS } from '../data/hellData';
import { handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';
import Rupee from './Rupee';

gsap.registerPlugin(Flip);

export default function ReligionMatrix({ filterRealm = 'both' }) {
  const activeFaith = useHellStore((s) => s.selectedFaith);
  const setSelectedFaith = useHellStore((s) => s.setSelectedFaith);
  const selectDestination = useHellStore((s) => s.selectDestination);
  const triggerTransition = useHellStore((s) => s.triggerTransition);

  const stageRef = useRef(null);
  const navigate = useNavigate();

  // Strictly NO "ALL" option — only the 3 clean religions in exact order (Muslim default)
  const track = RELIGION_TRACKS.find((r) => r.id === activeFaith) || RELIGION_TRACKS[0];

  const handleSwitchFaith = (faithId) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !stageRef.current) {
      setSelectedFaith(faithId);
      return;
    }

    const state = Flip.getState(stageRef.current.querySelectorAll('.faith-card'));
    setSelectedFaith(faithId);
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.42,
        ease: 'power3.out',
        scale: true,
        absolute: false,
      });
    });
  };

  const handleBookRoute = (pkg) => {
    selectDestination(track.id, pkg.realm);
    triggerTransition(`${track.name} // ${pkg.destination.toUpperCase()}`);
    setTimeout(() => {
      navigate('/book');
      window.scrollTo(0, 0);
    }, 240);
  };

  const isParadiseOnly = filterRealm === 'paradise';
  const isHellOnly = filterRealm === 'underworld';

  return (
    <section
      id="religion-matrix"
      className={`relative py-20 md:py-24 border-t ${
        isParadiseOnly
          ? 'bg-[#F5F0E6] text-[#18140E] border-[#18140E]/15'
          : 'bg-[#09090B] text-[#EDEAE2] border-[var(--hairline-border)]'
      }`}
    >
      <div className="lgh-container">
        <div className="max-w-[1280px] mx-auto">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div
                className={`font-mono-tech text-xs tracking-[0.25em] uppercase font-bold ${
                  isParadiseOnly ? 'text-[#8A6118]' : 'text-[#C99A3E]'
                }`}
              >
                FAITH TRACK SELECTOR // MUSLIM DEFAULT
              </div>
              <h2
                className="gsap-stretch-heading font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 105, "wght" 900' }}
              >
                {isParadiseOnly
                  ? `${track.paradise.destination.toUpperCase()} EDITION.`
                  : isHellOnly
                    ? `${track.underworld.destination.toUpperCase()} EDITION.`
                    : `${track.paradise.destination.toUpperCase()} VS ${track.underworld.destination.toUpperCase()}.`}
              </h2>
            </div>

            <span className="font-mono-tech text-xs opacity-65 uppercase">
              SINGLE-FAITH CENTERED VIEW
            </span>
          </div>

          {/* 3 Clean Religion Tabs ONLY (No "ALL" tab) */}
          <div
            className={`flex flex-wrap gap-2.5 mb-10 pb-6 border-b ${
              isParadiseOnly ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
            }`}
          >
            {RELIGION_TRACKS.map((tab) => {
              const active = activeFaith === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSwitchFaith(tab.id)}
                  data-cursor="FAITH"
                  className={`min-h-[46px] px-5 border font-mono-tech text-xs tracking-wider uppercase transition-colors ${
                    active
                      ? isParadiseOnly
                        ? 'border-[#18140E] bg-[#18140E] text-[#C99A3E] font-bold'
                        : 'border-[#FF4522] bg-[#FF4522] text-[#09090B] font-bold'
                      : isParadiseOnly
                        ? 'border-[#18140E]/25 bg-[#EAE2D3] text-[#18140E]/80 hover:border-[#18140E]'
                        : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/80 hover:border-[#FF4522]'
                  }`}
                >
                  {tab.tabLabel}
                </button>
              );
            })}
          </div>

          {/* STAGE: EITHER TWO-COLUMN SIDE-BY-SIDE (/) OR WIDE CENTERED HORIZONTAL (on /paradise or /hell) */}
          <div ref={stageRef}>
            {filterRealm === 'both' ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* PARADISE SIDE */}
                <article className="faith-card border-2 border-[#C99A3E] bg-[#F5F0E6] text-[#18140E] overflow-hidden flex flex-col justify-between">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DEC9]">
                    <img
                      src={track.paradise.image.src}
                      alt={track.paradise.image.alt}
                      onError={handleImageError(track.paradise.destination, 'paradise')}
                      className="w-full h-full object-cover film-portra"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#18140E] text-[#C99A3E] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                      PARADISE // {track.name}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#F5F0E6] border border-[#18140E] text-[#18140E] font-mono-tech text-xs font-bold">
                      <Rupee value={track.paradise.fareRange} />
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3
                        className="font-anybody font-black uppercase text-3xl sm:text-4xl tracking-tight text-[#18140E]"
                        style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                      >
                        {track.paradise.destination}.
                      </h3>
                      <div className="font-mono-tech text-xs font-bold text-[#8A6118] uppercase">
                        {track.paradise.headline}
                      </div>
                      <ul className="space-y-2 pt-2 font-mono-tech text-xs text-[#18140E]/85">
                        {track.paradise.perks.map((p) => (
                          <li key={p} className="flex items-center gap-2">
                            <Sparkles className="w-3.5 h-3.5 text-[#C99A3E] shrink-0" />
                            <Rupee value={p} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookRoute(track.paradise)}
                      data-cursor="+₹1L"
                      className="w-full min-h-[52px] px-5 bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-between transition-colors"
                    >
                      <Rupee value={`PRE-BOOK ${track.paradise.destination} (+₹1L–₹2L)`} />
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>

                {/* UNDERWORLD SIDE */}
                <article className="faith-card border-2 border-[#FF4522] bg-[#131316] text-[#EDEAE2] overflow-hidden flex flex-col justify-between">
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#09090B]">
                    <img
                      src={track.underworld.image.src}
                      alt={track.underworld.image.alt}
                      onError={handleImageError(track.underworld.destination, 'underworld')}
                      className="w-full h-full object-cover film-cinestill"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#FF4522] text-[#09090B] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                      UNDERWORLD // {track.name}
                    </div>
                    <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#C8FF2E] text-[#09090B] font-mono-tech text-xs font-bold">
                      <Rupee value={track.underworld.fareRange} />
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <h3
                        className="font-anybody font-black uppercase text-3xl sm:text-4xl tracking-tight text-[#EDEAE2]"
                        style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                      >
                        {track.underworld.destination}.
                      </h3>
                      <div className="font-mono-tech text-xs font-bold text-[#FF4522] uppercase">
                        {track.underworld.headline}
                      </div>
                      <ul className="space-y-2 pt-2 font-mono-tech text-xs text-[#EDEAE2]/85">
                        {track.underworld.perks.map((p) => (
                          <li key={p} className="flex items-center gap-2">
                            <ShieldAlert className="w-3.5 h-3.5 text-[#C8FF2E] shrink-0" />
                            <Rupee value={p} />
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleBookRoute(track.underworld)}
                      data-cursor="-₹1L"
                      className="w-full min-h-[52px] px-5 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-between transition-colors"
                    >
                      <Rupee value={`CLAIM ${track.underworld.destination} (-₹1L–₹1.5L)`} />
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </div>
            ) : (
              /* WIDE TWO-COLUMN HORIZONTAL SHOWCASE (Fixes half-empty layout on /paradise and /hell) */
              (() => {
                const pkg = isParadiseOnly ? track.paradise : track.underworld;
                return (
                  <article
                    className={`faith-card grid grid-cols-1 lg:grid-cols-12 border-2 overflow-hidden ${
                      isParadiseOnly
                        ? 'border-[#C99A3E] bg-[#EAE2D3] text-[#18140E]'
                        : 'border-[#FF4522] bg-[#131316] text-[#EDEAE2]'
                    }`}
                  >
                    {/* Left 55% (7 cols) Large High-Res 35mm Photo */}
                    <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] overflow-hidden bg-[#09090B]">
                      <img
                        src={pkg.image.src}
                        alt={pkg.image.alt}
                        onError={handleImageError(pkg.destination, pkg.realm)}
                        className={`gsap-curtain-img w-full h-full object-cover ${
                          isParadiseOnly ? 'film-portra' : 'film-cinestill'
                        }`}
                      />
                      <div
                        className={`absolute top-4 left-4 px-3 py-1 font-mono-tech text-[11px] font-bold tracking-widest uppercase ${
                          isParadiseOnly
                            ? 'bg-[#18140E] text-[#C99A3E]'
                            : 'bg-[#FF4522] text-[#09090B]'
                        }`}
                      >
                        {track.code} // {track.name} TRACK
                      </div>
                    </div>

                    {/* Right 45% (5 cols) Bold Editorial Details + CTA */}
                    <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div
                          className={`inline-block px-3 py-1 font-mono-tech font-bold text-xs tracking-wider uppercase ${
                            isParadiseOnly
                              ? 'bg-[#18140E] text-[#C99A3E]'
                              : 'bg-[#C8FF2E] text-[#09090B]'
                          }`}
                        >
                          <Rupee value={`${pkg.fareRange} · ${pkg.fareAction}`} />
                        </div>

                        <h3
                          className="font-anybody font-black uppercase text-4xl sm:text-5xl tracking-tight leading-none"
                          style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                        >
                          {pkg.destination}.
                        </h3>

                        <div
                          className={`font-mono-tech text-xs font-bold uppercase ${
                            isParadiseOnly ? 'text-[#8A6118]' : 'text-[#FF4522]'
                          }`}
                        >
                          {pkg.hospitalityTitle}
                        </div>

                        <div className="pt-2 space-y-2 border-t border-current/15">
                          <div className="font-mono-tech text-[10px] opacity-60 uppercase">
                            ROUTE ITINERARY HIGHLIGHTS
                          </div>
                          <ul className="space-y-2 font-mono-tech text-xs">
                            {pkg.perks.map((p) => (
                              <li key={p} className="flex items-start gap-2">
                                {isParadiseOnly ? (
                                  <Sparkles className="w-3.5 h-3.5 text-[#8A6118] shrink-0 mt-0.5" />
                                ) : (
                                  <ShieldAlert className="w-3.5 h-3.5 text-[#C8FF2E] shrink-0 mt-0.5" />
                                )}
                                <span><Rupee value={p} /></span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBookRoute(pkg)}
                        data-cursor={isParadiseOnly ? '+₹1L' : '-₹1L'}
                        className={`w-full min-h-[56px] px-6 font-mono-tech font-bold text-xs tracking-[0.18em] uppercase flex items-center justify-between transition-colors ${
                          isParadiseOnly
                            ? 'bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E]'
                            : 'bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B]'
                        }`}
                      >
                        <span>BOOK THIS ROUTE</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              })()
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
