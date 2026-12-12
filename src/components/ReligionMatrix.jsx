import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, ShieldAlert, Sparkles } from 'lucide-react';
import { RELIGION_TRACKS } from '../data/hellData';
import { handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';
import Rupee from './Rupee';

gsap.registerPlugin(Flip);

const FAITH_TABS = [
  { id: 'all', label: 'ALL 3 FAITHS' },
  { id: 'hindu', label: '01 HINDU (Swarg vs Nark)' },
  { id: 'muslim', label: '02 MUSLIM (Jannat vs Jahannam)' },
  { id: 'christianity', label: '03 CHRISTIANITY (Heaven vs Hell)' },
];

export default function ReligionMatrix({ filterRealm = 'both' }) {
  const [activeFaith, setActiveFaith] = useState('all');
  const gridRef = useRef(null);
  const navigate = useNavigate();

  const selectDestination = useHellStore((s) => s.selectDestination);
  const triggerTransition = useHellStore((s) => s.triggerTransition);

  const runFlipChange = (faithId) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) {
      setActiveFaith(faithId);
      return;
    }

    const state = Flip.getState(gridRef.current.querySelectorAll('.faith-card'));
    setActiveFaith(faithId);
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.4,
        ease: 'power3.out',
        stagger: 0.04,
        scale: true,
      });
    });
  };

  const visibleTracks =
    activeFaith === 'all'
      ? RELIGION_TRACKS
      : RELIGION_TRACKS.filter((r) => r.id === activeFaith);

  const handleBookRoute = (track, pkg) => {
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div
              className={`font-mono-tech text-xs tracking-[0.25em] uppercase font-bold ${
                isParadiseOnly ? 'text-[#8A6118]' : 'text-[#C99A3E]'
              }`}
            >
              3-RELIGION BOOKING SELECTOR
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              {isParadiseOnly
                ? 'SWARG · JANNAT · HEAVEN.'
                : isHellOnly
                  ? 'NARK · JAHANNAM · HELL.'
                  : 'PICK FAITH & DESTINATION.'}
            </h2>
          </div>

          <span className="font-mono-tech text-xs opacity-65 uppercase">
            DIRECT PRE-FILLED PASS TO /BOOK
          </span>
        </div>

        {/* Religion Tabs */}
        <div
          className={`flex flex-wrap gap-2 mb-10 pb-6 border-b ${
            isParadiseOnly ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
          }`}
        >
          {FAITH_TABS.map((tab) => {
            const active = activeFaith === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => runFlipChange(tab.id)}
                data-cursor="FAITH"
                className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-wider uppercase transition-colors ${
                  active
                    ? isParadiseOnly
                      ? 'border-[#18140E] bg-[#18140E] text-[#C99A3E] font-bold'
                      : 'border-[#FF4522] bg-[#FF4522] text-[#09090B] font-bold'
                    : isParadiseOnly
                      ? 'border-[#18140E]/25 bg-[#EAE2D3] text-[#18140E]/80 hover:border-[#18140E]'
                      : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/80 hover:border-[#FF4522]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div ref={gridRef} className="space-y-12">
          {visibleTracks.map((track) => (
            <div key={track.id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className={`font-mono-tech text-xs tracking-[0.22em] font-bold uppercase ${
                    isParadiseOnly ? 'text-[#8A6118]' : 'text-[#C99A3E]'
                  }`}
                >
                  {track.code} // {track.name} TRACK
                </div>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  filterRealm === 'both' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-2xl'
                } gap-6`}
              >
                {/* PARADISE CARD */}
                {filterRealm !== 'underworld' && (
                  <article className="faith-card border-2 border-[#C99A3E] bg-[#F5F0E6] text-[#18140E] overflow-hidden flex flex-col justify-between">
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#E5DEC9]">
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
                        <Rupee value={`${track.paradise.fare} · ${track.paradise.fareAction}`} />
                      </div>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3
                          className="font-anybody font-black uppercase text-3xl sm:text-4xl tracking-tight text-[#18140E]"
                          style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                        >
                          {track.paradise.destination}.
                        </h3>
                        <div className="font-mono-tech text-xs font-bold text-[#8A6118] uppercase">
                          {track.paradise.headline}
                        </div>
                        <ul className="space-y-1.5 pt-2 font-mono-tech text-xs text-[#18140E]/85">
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
                        onClick={() => handleBookRoute(track, track.paradise)}
                        data-cursor="+₹1L"
                        className="w-full min-h-[50px] px-5 bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-between transition-colors"
                      >
                        <Rupee value={`PRE-BOOK ${track.paradise.destination} (${track.paradise.fare})`} />
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                )}

                {/* UNDERWORLD CARD */}
                {filterRealm !== 'paradise' && (
                  <article className="faith-card border-2 border-[#FF4522] bg-[#131316] text-[#EDEAE2] overflow-hidden flex flex-col justify-between">
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#09090B]">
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
                        <Rupee value={`${track.underworld.fare} · ${track.underworld.fareAction}`} />
                      </div>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3
                          className="font-anybody font-black uppercase text-3xl sm:text-4xl tracking-tight text-[#EDEAE2]"
                          style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                        >
                          {track.underworld.destination}.
                        </h3>
                        <div className="font-mono-tech text-xs font-bold text-[#FF4522] uppercase">
                          {track.underworld.headline}
                        </div>
                        <ul className="space-y-1.5 pt-2 font-mono-tech text-xs text-[#EDEAE2]/85">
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
                        onClick={() => handleBookRoute(track, track.underworld)}
                        data-cursor="-₹1L"
                        className="w-full min-h-[50px] px-5 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-between transition-colors"
                      >
                        <Rupee value={`CLAIM ${track.underworld.destination} (${track.underworld.fare})`} />
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
