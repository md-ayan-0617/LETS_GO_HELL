import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
import DualHero from '../components/DualHero';
import ReligionMatrix from '../components/ReligionMatrix';
import InkMural from '../components/InkMural';
import SinRoulette from '../components/SinRoulette';
import DayNightToggle from '../components/DayNightToggle';
import HellToken3D from '../components/HellToken3D';
import { handleImageError } from '../data/siteImages';
import {
  DUAL_SIGHTSEEING_REEL,
  FARE_COMPARISONS,
  CHECKIN_PROTOCOL,
  SATIRICAL_REVIEWS,
} from '../data/hellData';

gsap.registerPlugin(ScrollTrigger, Flip);

export default function HomePage() {
  const reelWrapperRef = useRef(null);
  const reelTrackRef = useRef(null);
  const flipTableRef = useRef(null);
  const protocolSectionRef = useRef(null);

  const [expandedRow, setExpandedRow] = useState('pricing-model');
  const [activeStep, setActiveStep] = useState(0);

  // Heavy GSAP Choreography: Pinned Dual-Track Sightseeing Reel + Inner Image Opposing Parallax + Pinned Protocol
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(min-width: 1024px)', () => {
        if (reelWrapperRef.current && reelTrackRef.current) {
          const track = reelTrackRef.current;
          const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
          const skewSetter = gsap.quickSetter('.reel-card', 'skewX', 'deg');
          const clampSkew = gsap.utils.clamp(-2.5, 2.5);

          const tween = gsap.to(track, {
            x: () => -getDist(),
            ease: 'none',
            scrollTrigger: {
              trigger: reelWrapperRef.current,
              start: 'top top',
              pin: true,
              scrub: 1,
              invalidateOnRefresh: true,
              end: () => `+=${getDist()}`,
              onUpdate: (self) => {
                skewSetter(clampSkew(self.getVelocity() / -480));
              },
              onScrubComplete: () => {
                gsap.to('.reel-card', { skewX: 0, duration: 0.35, ease: 'power2.out' });
              },
            },
          });

          // Opposing parallax inside each sightseeing photo frame
          gsap.fromTo(
            '.reel-img-inner',
            { xPercent: -7 },
            {
              xPercent: 7,
              ease: 'none',
              scrollTrigger: {
                trigger: reelWrapperRef.current,
                start: 'top top',
                end: () => `+=${getDist()}`,
                scrub: true,
              },
            }
          );

          void tween;
        }

        if (protocolSectionRef.current) {
          ScrollTrigger.create({
            trigger: protocolSectionRef.current,
            start: 'top 84px',
            end: '+=900',
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setActiveStep(Math.min(3, Math.floor(self.progress * 4)));
            },
          });
        }
      });
    });

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onWinLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onWinLoad);

    return () => {
      cancelAnimationFrame(refreshId);
      window.removeEventListener('load', onWinLoad);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const toggleComparisonRow = (id) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !flipTableRef.current) {
      setExpandedRow((prev) => (prev === id ? null : id));
      return;
    }

    const state = Flip.getState(flipTableRef.current.querySelectorAll('.flip-row'));
    setExpandedRow((prev) => (prev === id ? null : id));

    requestAnimationFrame(() => {
      Flip.from(state, {
        duration: 0.38,
        ease: 'power3.out',
        nested: true,
      });
    });
  };

  return (
    <main className="w-full overflow-x-hidden">
      {/* CHAPTER 01 — INTERACTIVE DUAL SPLIT HERO (100svh) */}
      <DualHero />

      {/* CHAPTER 02 — PINNED DUAL-TRACK SIGHTSEEING REEL */}
      <section
        id="sightseeing-reel"
        ref={reelWrapperRef}
        className="relative bg-[#0A0A0C] py-20 lg:min-h-[100svh] lg:py-24 flex flex-col justify-center border-t border-[var(--hairline-border)] overflow-hidden"
      >
        <div className="lgh-container mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#D4A853] uppercase">
              02 // EN-ROUTE SIGHTSEEING REEL
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              CLOUDS UP. SAITAN GALI DOWN.
            </h2>
          </div>

          <Link
            to="/realms"
            data-cursor="MAP"
            className="font-mono-tech text-xs tracking-widest text-[#C8FF2E] hover:text-[#FF4522] uppercase inline-flex items-center gap-1.5 transition-colors"
          >
            <span>FULL FLOORPLAN &amp; STOPS</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div
          ref={reelTrackRef}
          className="flex lg:w-max gap-6 px-4 sm:px-8 lg:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar pb-4"
        >
          {DUAL_SIGHTSEEING_REEL.map((stop) => {
            const isParadise = stop.realm === 'paradise';
            return (
              <article
                key={stop.id}
                data-cursor={isParadise ? '+₹1L' : '-₹1L'}
                className={`reel-card shrink-0 w-[85vw] sm:w-[70vw] lg:w-[540px] snap-center border group overflow-hidden ${
                  isParadise
                    ? 'border-[#D4A853]/55 bg-[#F4EFE6] text-[#17130E]'
                    : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]'
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0A0C]">
                  <img
                    src={stop.image.src}
                    alt={stop.image.alt}
                    onError={handleImageError(stop.title, stop.realm)}
                    className={`reel-img-inner w-[116%] max-w-none -ml-[8%] h-full object-cover ${stop.image.filmClass}`}
                  />
                  <div className="scanlines absolute inset-0 opacity-0 group-hover:opacity-55 transition-opacity duration-300 pointer-events-none" />
                  <div
                    className={`absolute top-3 left-3 px-2.5 py-1 font-mono-tech text-[10px] font-bold tracking-widest uppercase ${
                      isParadise
                        ? 'bg-[#17130E] text-[#D4A853]'
                        : 'bg-[#0A0A0C]/92 border border-[#C8FF2E]/50 text-[#C8FF2E]'
                    }`}
                  >
                    {stop.num} // {stop.badge}
                  </div>
                </div>

                <div className="p-6 space-y-2.5">
                  <div
                    className={`font-mono-tech text-[11px] font-bold tracking-[0.2em] uppercase ${
                      isParadise ? 'text-[#8F6516]' : 'text-[#FF4522]'
                    }`}
                  >
                    {stop.subtitle}
                  </div>
                  <h3
                    className="font-anybody font-black uppercase text-2xl tracking-tight"
                    style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                  >
                    {stop.title}
                  </h3>
                  <p className="font-editorial text-sm opacity-80 leading-snug">{stop.blurb}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* CHAPTER 03 — 3-RELIGION INTERACTIVE GSAP FLIP BOOKING MATRIX */}
      <ReligionMatrix />

      {/* CHAPTER 04 — LIVE SCROLL-DRAWN DUAL ROUTE SVG MAP */}
      <InkMural />

      {/* CHAPTER 05 — SPIN THE SIN WHEEL */}
      <SinRoulette />

      {/* CHAPTER 06 — DUSK TO MIDNIGHT AMBIENCE DIMMER */}
      <DayNightToggle />

      {/* CHAPTER 07 — 3D INTERACTIVE VIP PASS TOKEN */}
      <HellToken3D />

      {/* CHAPTER 08 — TWO-WAY ECONOMICS COMPARISON (GSAP FLIP ROWS) */}
      <section className="relative bg-[#131316] py-20 md:py-28 border-t border-[var(--hairline-border)]">
        <div className="lgh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#C8FF2E] uppercase">
                TWO-WAY ECONOMICS // +₹1L VS -₹1L
              </div>
              <h2
                className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                PAY UPSTAIRS. GET PAID DOWNSTAIRS.
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[#EDEAE2]/60 uppercase">
              TAP ANY ROW FOR RULES
            </span>
          </div>

          <div ref={flipTableRef} className="border-t border-[var(--hairline-border)]">
            {FARE_COMPARISONS.map((row) => {
              const isOpen = expandedRow === row.id;
              return (
                <div
                  key={row.id}
                  data-cursor={isOpen ? 'CLOSE' : 'RULE'}
                  className="flip-row border-b border-[var(--hairline-border)] bg-[#0A0A0C]/55 hover:bg-[#0A0A0C] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleComparisonRow(row.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-6 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    <div className="md:col-span-3 font-mono-tech font-bold text-xs tracking-widest text-[#D4A853] uppercase">
                      {row.metric}
                    </div>
                    <div className="md:col-span-4 font-mono-tech text-xs sm:text-sm text-[#F4EFE6]/85">
                      Paradise: {row.paradise}
                    </div>
                    <div className="md:col-span-4 font-mono-tech font-bold text-xs sm:text-sm text-[#C8FF2E]">
                      Hell: {row.underworld}
                    </div>
                    <div className="md:col-span-1 flex justify-end text-[#FF4522]">
                      <ChevronDown
                        className={`w-5 h-5 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-6 pb-6 pt-2 border-t border-[var(--hairline-border)]/50 bg-[#131316]">
                      <div className="font-mono-tech text-xs text-[#FF4522] uppercase tracking-wider mb-1">
                        {row.ruleTitle}
                      </div>
                      <p className="font-editorial text-sm sm:text-base text-[#EDEAE2]/85 max-w-3xl">
                        {row.ruleDetail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER 09 — PINNED 4-STEP CHECK-IN PROTOCOL */}
      <section
        ref={protocolSectionRef}
        className="relative bg-[#0A0A0C] py-20 md:py-28 border-t border-[var(--hairline-border)]"
      >
        <div className="lgh-container">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] uppercase">
                PRE-BOOKING PROTOCOL
              </div>
              <h2
                className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                4 STEPS BEFORE YOU GO.
              </h2>
            </div>
            <div className="font-mono-tech text-xs text-[#C8FF2E] tracking-widest uppercase">
              STEP 0{activeStep + 1} / 04
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHECKIN_PROTOCOL.map((item, idx) => {
              const highlighted = activeStep === idx;
              return (
                <div
                  key={item.step}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`p-6 border transition-all duration-300 flex flex-col justify-between gap-5 ${
                    highlighted
                      ? 'border-[#C8FF2E] bg-[#131316] shadow-[6px_6px_0_#FF4522]'
                      : 'border-[var(--hairline-border)] bg-[#0D0D10]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-crisis text-3xl text-[#FF4522]">{item.step}</span>
                    <span className="font-mono-tech text-[10px] tracking-widest text-[#D4A853] uppercase">
                      {item.code}
                    </span>
                  </div>

                  <div>
                    <h3
                      className="font-anybody font-extrabold uppercase text-xl text-[#EDEAE2] tracking-tight"
                      style={{ fontVariationSettings: '"wdth" 105, "wght" 800' }}
                    >
                      {item.title}
                    </h3>
                    <p className="font-editorial text-sm text-[#EDEAE2]/75 leading-snug mt-2">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHAPTER 10 — SATIRICAL GUEST DISPATCHES */}
      <section className="relative bg-[#EDEAE2] text-[#111111] py-20 md:py-24 border-t border-[#111111]/15">
        <div className="lgh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] font-bold uppercase">
                100% SATIRICAL PARODY REVIEWS
              </div>
              <h2
                className="font-anybody font-black uppercase text-4xl sm:text-5xl tracking-tight text-[#111111] mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                PRE-BOOKED TRAVELERS.
              </h2>
            </div>
            <span className="px-3 py-1 border border-[#111111] font-mono-tech text-[11px] font-bold uppercase">
              FICTIONAL DISPATCHES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SATIRICAL_REVIEWS.map((rev) => (
              <blockquote
                key={rev.name}
                className="border-2 border-[#111111] bg-[#EDEAE2] p-6 flex flex-col justify-between gap-5 shadow-[8px_8px_0_#111111]"
              >
                <div className="space-y-3">
                  <div className="font-mono-tech text-[10px] font-bold tracking-widest text-[#FF4522] uppercase">
                    {rev.tag}
                  </div>
                  <p className="font-editorial font-semibold text-base sm:text-lg leading-snug text-[#111111]">
                    “{rev.quote}”
                  </p>
                </div>

                <footer className="pt-4 border-t border-[#111111]/20 flex items-center justify-between gap-2 font-mono-tech text-xs">
                  <span className="font-bold text-[#111111]">{rev.name}</span>
                  <span className="px-2 py-0.5 bg-[#111111] text-[#C8FF2E] text-[10px] font-bold">
                    {rev.rating}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CHAPTER 11 — FINAL SPLIT CTA */}
      <section className="relative bg-[#FF4522] text-[#0A0A0C] py-20 md:py-24 overflow-hidden">
        <div className="lgh-container relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="space-y-3 max-w-3xl">
            <div className="font-mono-tech font-bold text-xs tracking-[0.25em] uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>FINAL CALL // PRE-BOOK YOUR DESTINATION</span>
            </div>
            <h2
              className="font-editorial font-black uppercase leading-[0.9] tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 6.2vw, 5.4rem)' }}
            >
              +₹1,00,000 OR -₹1,00,000.
            </h2>
            <p className="font-anybody font-black uppercase text-xl sm:text-3xl tracking-tight leading-tight">
              CHOOSE PARADISE ROYALTY OR DEPARTED-ONLY CASHBACK IN HELL.
            </p>
          </div>

          <Link
            to="/book"
            data-cursor="PASS"
            className="min-h-[60px] px-9 bg-[#C8FF2E] hover:bg-[#0A0A0C] text-[#0A0A0C] hover:text-[#C8FF2E] border-2 border-[#0A0A0C] font-mono-tech font-bold text-sm tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[8px_8px_0_#0A0A0C] transition-colors shrink-0"
          >
            <span>LOCK YOUR PASS</span>
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
