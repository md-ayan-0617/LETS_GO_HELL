import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, ShieldAlert, Sparkles } from 'lucide-react';
import { RELIGION_TRACKS } from '../data/hellData';
import { handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';

gsap.registerPlugin(Flip);

const FAITH_TABS = [
  { id: 'all', label: 'ALL 3 RELIGIONS' },
  { id: 'hindu', label: '01 HINDU (Swarg vs Nark)' },
  { id: 'muslim', label: '02 MUSLIM (Jannat vs Jahannam)' },
  { id: 'christianity', label: '03 CHRISTIANITY (Heaven vs Hell)' },
];

export default function ReligionMatrix() {
  const [activeFaith, setActiveFaith] = useState('all');
  const [routeFilter, setRouteFilter] = useState('both'); // 'both' | 'paradise' | 'underworld'
  const gridRef = useRef(null);
  const navigate = useNavigate();

  const selectDestination = useHellStore((s) => s.selectDestination);
  const triggerTransition = useHellStore((s) => s.triggerTransition);

  const runFlipChange = (updater) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) {
      updater();
      return;
    }

    const state = Flip.getState(gridRef.current.querySelectorAll('.faith-card'));
    updater();
    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.42,
        ease: 'power3.out',
        stagger: 0.03,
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
    triggerTransition(`${track.name} // ${pkg.destination.toUpperCase()} (${pkg.fare})`);
    setTimeout(() => {
      navigate('/book');
      window.scrollTo(0, 0);
    }, 240);
  };

  return (
    <section
      id="religion-matrix"
      className="relative bg-[#0A0A0C] py-20 md:py-28 border-t border-[var(--hairline-border)]"
    >
      <div className="lgh-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#D4A853] uppercase">
              01 // 3-RELIGION PRE-BOOKING MATRIX
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              PICK YOUR FAITH &amp; FATE.
            </h2>
          </div>

          {/* Route Contrast Filter */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'both', label: 'ALL ROUTES' },
              { id: 'paradise', label: 'PAY +₹1,00,000' },
              { id: 'underworld', label: 'GET -₹1,00,000' },
            ].map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => runFlipChange(() => setRouteFilter(btn.id))}
                data-cursor="FILTER"
                className={`min-h-[42px] px-4 border font-mono-tech text-xs tracking-wider uppercase transition-colors ${
                  routeFilter === btn.id
                    ? btn.id === 'paradise'
                      ? 'border-[#D4A853] bg-[#F4EFE6] text-[#17130E] font-bold'
                      : btn.id === 'underworld'
                        ? 'border-[#FF4522] bg-[#C8FF2E] text-[#0A0A0C] font-bold'
                        : 'border-[#EDEAE2] bg-[#EDEAE2] text-[#0A0A0C] font-bold'
                    : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/75 hover:border-[#D4A853]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Religion Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[var(--hairline-border)]">
          {FAITH_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => runFlipChange(() => setActiveFaith(tab.id))}
              data-cursor="SWITCH"
              className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-wider uppercase transition-colors ${
                activeFaith === tab.id
                  ? 'border-[#FF4522] bg-[#FF4522] text-[#0A0A0C] font-bold'
                  : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/80 hover:border-[#FF4522]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Religion Tracks Grid */}
        <div ref={gridRef} className="space-y-12">
          {visibleTracks.map((track) => (
            <div key={track.id} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-mono-tech text-xs tracking-[0.22em] text-[#D4A853] uppercase">
                  {track.code} // {track.name} TRACK
                </div>
                <div className="font-mono-tech text-[11px] text-[#EDEAE2]/55 uppercase">
                  {track.subtitle}
                </div>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  routeFilter === 'both' ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-2xl'
                } gap-6`}
              >
                {/* Route A: PARADISE Card */}
                {routeFilter !== 'underworld' && (
                  <article className="faith-card border border-[#D4A853]/55 bg-[#F4EFE6] text-[#17130E] overflow-hidden flex flex-col justify-between">
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#E5DEC9]">
                      <img
                        src={track.paradise.image.src}
                        alt={track.paradise.image.alt}
                        onError={handleImageError(track.paradise.destination, 'paradise')}
                        className="w-full h-full object-cover film-portra"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#17130E] text-[#D4A853] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                        PARADISE // {track.name}
                      </div>
                      <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#F4EFE6] border border-[#17130E] text-[#17130E] font-mono-tech text-xs font-bold">
                        {track.paradise.fare} · {track.paradise.fareAction}
                      </div>
                    </div>

                    <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <h3
                          className="font-anybody font-black uppercase text-3xl sm:text-4xl tracking-tight text-[#17130E]"
                          style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                        >
                          {track.paradise.destination}.
                        </h3>
                        <div className="font-mono-tech text-xs font-bold text-[#8F6516] uppercase">
                          {track.paradise.headline}
                        </div>
                        <ul className="space-y-1.5 pt-2 font-mono-tech text-xs text-[#17130E]/80">
                          {track.paradise.perks.map((p) => (
                            <li key={p} className="flex items-center gap-2">
                              <Sparkles className="w-3.5 h-3.5 text-[#B47D18] shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBookRoute(track, track.paradise)}
                        data-cursor="+₹1L"
                        className="w-full min-h-[50px] px-5 bg-[#17130E] hover:bg-[#D4A853] text-[#F4EFE6] hover:text-[#17130E] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-between transition-colors"
                      >
                        <span>PRE-BOOK {track.paradise.destination} ({track.paradise.fare})</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                )}

                {/* Route B: UNDERWORLD Card */}
                {routeFilter !== 'paradise' && (
                  <article className="faith-card border border-[#FF4522]/60 bg-[#131316] text-[#EDEAE2] overflow-hidden flex flex-col justify-between">
                    <div className="relative aspect-[16/9] overflow-hidden bg-[#0A0A0C]">
                      <img
                        src={track.underworld.image.src}
                        alt={track.underworld.image.alt}
                        onError={handleImageError(track.underworld.destination, 'underworld')}
                        className="w-full h-full object-cover film-cinestill"
                      />
                      <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#FF4522] text-[#0A0A0C] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                        UNDERWORLD // {track.name}
                      </div>
                      <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#C8FF2E] text-[#0A0A0C] font-mono-tech text-xs font-bold">
                        {track.underworld.fare} · {track.underworld.fareAction}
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
                        <ul className="space-y-1.5 pt-2 font-mono-tech text-xs text-[#EDEAE2]/80">
                          {track.underworld.perks.map((p) => (
                            <li key={p} className="flex items-center gap-2">
                              <ShieldAlert className="w-3.5 h-3.5 text-[#C8FF2E] shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBookRoute(track, track.underworld)}
                        data-cursor="-₹1L"
                        className="w-full min-h-[50px] px-5 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-between transition-colors"
                      >
                        <span>CLAIM {track.underworld.destination} ({track.underworld.fare})</span>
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
