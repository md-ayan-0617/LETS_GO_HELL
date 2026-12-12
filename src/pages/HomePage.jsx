import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { ArrowDown, ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
import SinRoulette from '../components/SinRoulette';
import InkMural from '../components/InkMural';
import DayNightToggle from '../components/DayNightToggle';
import HellToken3D from '../components/HellToken3D';
import { HELL_IMAGES, handleImageError } from '../data/hellImages';
import {
  LOOKBOOK_ZONES,
  FARE_COMPARISONS,
  CHECKIN_PROTOCOL,
  SATIRICAL_REVIEWS,
} from '../data/hellData';

gsap.registerPlugin(ScrollTrigger, Flip);

const TYPING_LINES = [
  'NOW BOARDING: OVERTHINKERS. / LATE REPLIERS. / DIET BREAKERS. / ALL SINNERS WELCOME.',
  'STRICT SETTLEMENT: -₹1,00,000 EXCLUSIVELY TO DEPARTED SOUL. ZERO FAMILY NOMINEES.',
  'EXPRESS LAVA ESCALATOR ACTIVE // SAITAN GALI → KHATRA MAHAL → PAATAAL.',
];

export default function HomePage() {
  const heroTitleRef = useRef(null);
  const heroBgRef = useRef(null);
  const heroArtifactRef = useRef(null);
  const statementRef = useRef(null);
  const lookbookWrapperRef = useRef(null);
  const lookbookTrackRef = useRef(null);
  const protocolSectionRef = useRef(null);
  const flipTableRef = useRef(null);

  const [typedText, setTypedText] = useState(TYPING_LINES[0]);
  const [expandedRow, setExpandedRow] = useState('ticket-price');
  const [activeStep, setActiveStep] = useState(0);

  // Typing terminal effect in Hero
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedText(TYPING_LINES[0]);
      return;
    }

    let lineIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer = null;

    const tick = () => {
      const target = TYPING_LINES[lineIdx];
      if (!deleting) {
        charIdx++;
        setTypedText(target.slice(0, charIdx));
        if (charIdx >= target.length) {
          deleting = true;
          timer = setTimeout(tick, 2200);
          return;
        }
        timer = setTimeout(tick, 24);
      } else {
        charIdx -= 2;
        setTypedText(target.slice(0, Math.max(0, charIdx)));
        if (charIdx <= 0) {
          deleting = false;
          lineIdx = (lineIdx + 1) % TYPING_LINES.length;
          timer = setTimeout(tick, 320);
          return;
        }
        timer = setTimeout(tick, 12);
      }
    };

    timer = setTimeout(tick, 250);
    return () => clearTimeout(timer);
  }, []);

  // Chapter 01 Pointer-Reactive Typography + Multi-plane Parallax
  const handleHeroPointerMove = (e) => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;

    if (heroTitleRef.current) {
      const wdth = Math.round(60 + nx * 85); // 60% -> 145%
      const wght = Math.round(520 + (1 - ny) * 380); // 520 -> 900
      heroTitleRef.current.style.fontVariationSettings = `"wdth" ${wdth}, "wght" ${wght}`;
    }

    const dx = (nx - 0.5) * 2;
    const dy = (ny - 0.5) * 2;
    if (heroBgRef.current) {
      heroBgRef.current.style.transform = `scale(1.06) translate3d(${-dx * 14}px, ${-dy * 10}px, 0)`;
    }
    if (heroArtifactRef.current) {
      heroArtifactRef.current.style.transform = `translate3d(${dx * 22}px, ${dy * 16}px, 0) rotate(-3deg)`;
    }
  };

  // GSAP Scroll Choreography: Ch02 Word-Fill, Ch05 Pinned Lookbook, Ch09 Pinned Protocol
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Chapter 02: Scroll word-fill highlight
      if (statementRef.current) {
        const words = statementRef.current.querySelectorAll('.word-item');
        gsap.to(words, {
          color: (i, el) => (el.dataset.lime === '1' ? '#C8FF2E' : '#FF4522'),
          webkitTextStrokeColor: 'rgba(0, 0, 0, 0)',
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: statementRef.current,
            start: 'top 72%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        });
      }

      // Chapter 05: Desktop Pinned Horizontal Lookbook (>= 1024px)
      mm.add('(min-width: 1024px)', () => {
        if (!lookbookWrapperRef.current || !lookbookTrackRef.current) return;
        const track = lookbookTrackRef.current;
        const getScrollDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

        const skewSetter = gsap.quickSetter('.lookbook-card', 'skewX', 'deg');
        const clampSkew = gsap.utils.clamp(-2.5, 2.5);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: lookbookWrapperRef.current,
            start: 'top top',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance()}`,
            onUpdate: (self) => {
              const v = self.getVelocity();
              skewSetter(clampSkew(v / -480));
            },
            onScrubComplete: () => {
              gsap.to('.lookbook-card', { skewX: 0, duration: 0.35, ease: 'power2.out' });
            },
          },
        });

        // Chapter 09: Pinned 4-Step Check-In Protocol
        if (protocolSectionRef.current) {
          ScrollTrigger.create({
            trigger: protocolSectionRef.current,
            start: 'top 84px',
            end: '+=960',
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(3, Math.floor(self.progress * 4));
              setActiveStep(idx);
            },
          });
        }
      });
    });

    // Recalculate downstream child & footer ScrollTriggers after pinned spacers mount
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

  // Chapter 08: GSAP Flip Row Expansion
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
      {/* ========================================================
          CHAPTER 01 — CINEMATIC HERO (100svh)
         ======================================================== */}
      <section
        onPointerMove={handleHeroPointerMove}
        className="relative min-h-[100svh] pt-24 pb-12 flex flex-col justify-between bg-[#09090B] overflow-hidden"
      >
        {/* Parallax Plane 1: Architectural Hero Backdrop */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <img
            ref={heroBgRef}
            src={HELL_IMAGES.heroPalace.src}
            alt={HELL_IMAGES.heroPalace.alt}
            onError={handleImageError('KHATRA MAHAL // TERMINAL 01')}
            className="w-full h-full object-cover opacity-55 scale-105 transition-transform duration-150 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/55 to-[#09090B]/75" />
          <div className="film-grain absolute inset-0 opacity-40" />
        </div>

        {/* Floating Parallax Specimen Card (Desktop) */}
        <div
          ref={heroArtifactRef}
          aria-hidden="true"
          className="hidden xl:block absolute right-14 top-28 z-10 w-[300px] border border-[#E5A93C]/50 bg-[#09090B]/88 p-2.5 shadow-[12px_12px_0_#FF4522] transition-transform duration-150 ease-out pointer-events-none"
          style={{ transform: 'rotate(-3deg)' }}
        >
          <img
            src={HELL_IMAGES.hellPassArtifacts.src}
            alt=""
            onError={handleImageError('BRASS KEY & PASS')}
            className="w-full h-40 object-cover"
          />
          <div className="pt-2.5 px-1 flex items-center justify-between font-mono-tech text-[10px] tracking-widest uppercase">
            <span className="text-[#E5A93C]">KEY + PASS KIT</span>
            <span className="text-[#C8FF2E] font-bold">-₹1,00,000</span>
          </div>
        </div>

        {/* Hero Foreground Content */}
        <div className="lgh-container relative z-20 flex-1 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-border)] pb-4">
            <div className="font-mono-tech text-xs tracking-[0.22em] text-[#E5A93C] uppercase">
              Terminal 01 // Saitan Gali, Khatra Mahal, Samsan Ke Saamne
            </div>
            <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#C8FF2E] uppercase">
              REVERSE PRICING ACTIVE: -₹1,00,000
            </div>
          </div>

          <div className="my-auto py-8 sm:py-12">
            <p className="font-mono-tech text-xs sm:text-sm tracking-[0.26em] text-[#FF4522] uppercase mb-3">
              HEAVEN IS OVERRATED. WE PAY YOU TO GO DOWN.
            </p>
            <h1
              ref={heroTitleRef}
              className="font-anybody uppercase leading-[0.86] tracking-tighter text-[#EDEAE2] select-none transition-[font-variation-settings] duration-75"
              style={{
                fontSize: 'clamp(3.1rem, 11.2vw, 9.6rem)',
                fontVariationSettings: '"wdth" 110, "wght" 900',
              }}
            >
              LET&apos;S GO
              <br />
              <span className="text-[#FF4522]">HELL.</span>
            </h1>

            <div className="mt-6 max-w-3xl border-l-2 border-[#C8FF2E] pl-4 py-1 bg-[#09090B]/65 backdrop-blur-sm">
              <p className="font-mono-tech text-xs sm:text-sm text-[#EDEAE2] tracking-wider uppercase min-h-[2.5rem] flex items-center">
                <span>{typedText}</span>
                <span className="inline-block w-2.5 h-4 bg-[#C8FF2E] ml-1.5 animate-pulse" />
              </p>
            </div>
          </div>

          {/* Primary CTAs + Brand Tagline */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-4 border-t border-[var(--hairline-border)]">
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                data-cursor="-₹1L"
                className="min-h-[54px] px-7 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>CLAIM -₹1,00,000 PASS</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <a
                href="#lookbook-zones"
                data-cursor="SCROLL"
                className="min-h-[54px] px-6 border border-[#EDEAE2]/40 hover:border-[#C8FF2E] bg-[#09090B]/70 text-[#EDEAE2] hover:text-[#C8FF2E] font-mono-tech font-bold text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>EXPLORE KHATRA MAHAL</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            <p className="font-editorial text-xs sm:text-sm text-[#EDEAE2]/75 italic max-w-md">
              “Saitan Gali se seedha Paataal Express — No Judgement. Instant Cashback.”
            </p>
          </div>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 02 — THE STATEMENT (SCROLL WORD-FILL)
         ======================================================== */}
      <section
        ref={statementRef}
        className="relative min-h-[82svh] bg-[#121215] py-24 md:py-32 flex items-center border-t border-[var(--hairline-border)]"
      >
        <div className="lgh-container">
          <div className="font-mono-tech text-xs tracking-[0.25em] text-[#E5A93C] uppercase mb-8">
            CHAPTER 02 // EDITORIAL MANIFESTO
          </div>
          <p
            className="font-anybody font-black uppercase leading-[0.95] tracking-tight flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-2"
            style={{
              fontSize: 'clamp(2.3rem, 6.8vw, 6.4rem)',
              fontVariationSettings: '"wdth" 105, "wght" 900',
            }}
          >
            {[
              { w: 'SWARG', lime: '0' },
              { w: 'HAS', lime: '0' },
              { w: 'A', lime: '0' },
              { w: 'WAITING', lime: '1' },
              { w: 'LIST.', lime: '0' },
              { w: 'KHATRA', lime: '1' },
              { w: 'MAHAL', lime: '1' },
              { w: 'HAS', lime: '0' },
              { w: 'AN', lime: '0' },
              { w: 'OPEN', lime: '1' },
              { w: 'BAR.', lime: '1' },
            ].map((item, idx) => (
              <span
                key={idx}
                data-lime={item.lime}
                className="word-item word-stroke inline-block"
              >
                {item.w}
              </span>
            ))}
          </p>
          <p className="font-editorial text-base sm:text-lg text-[#EDEAE2]/70 max-w-2xl mt-10 leading-relaxed">
            Why pay ₹2,00,000 for strict moral background audits and lukewarm cloud seating when
            Sector 666 credits <span className="text-[#C8FF2E] font-bold">-₹1,00,000</span> directly
            into your departed tab the moment you clear Saitan Gali gates?
          </p>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 03 — SPIN THE SIN WHEEL
         ======================================================== */}
      <SinRoulette />

      {/* ========================================================
          CHAPTER 04 — LIVE SCROLL-DRAWN HAND-INKED MURAL
         ======================================================== */}
      <InkMural />

      {/* ========================================================
          CHAPTER 05 — PINNED HORIZONTAL VISUAL LOOKBOOK
         ======================================================== */}
      <section
        id="lookbook-zones"
        ref={lookbookWrapperRef}
        className="relative bg-[#09090B] py-20 lg:min-h-[100svh] lg:py-24 flex flex-col justify-center border-t border-[var(--hairline-border)] overflow-hidden"
      >
        <div className="lgh-container mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] uppercase">
              CHAPTER 05 // ARCHITECTURAL LOOKBOOK
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              KHATRA MAHAL ZONES.
            </h2>
          </div>

          <Link
            to="/realms"
            data-cursor="VIEW"
            className="font-mono-tech text-xs tracking-widest text-[#C8FF2E] hover:text-[#FF4522] uppercase inline-flex items-center gap-1.5 transition-colors"
          >
            <span>FULL FLOORPLAN & REALMS EXPLORER</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop Track (Pinned Horizontal) / Mobile Native Carousel (<1024px) */}
        <div
          ref={lookbookTrackRef}
          className="flex lg:w-max gap-6 px-4 sm:px-8 lg:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar pb-4"
        >
          {LOOKBOOK_ZONES.map((zone) => (
            <article
              key={zone.id}
              data-cursor="VIEW"
              className="lookbook-card shrink-0 w-[85vw] sm:w-[70vw] lg:w-[540px] snap-center border border-[var(--hairline-border)] bg-[#131316] group overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#09090B]">
                <img
                  src={zone.image.src}
                  alt={zone.image.alt}
                  onError={handleImageError(zone.title)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Photocopy Scanline Reveal Overlay on Hover */}
                <div className="scanlines absolute inset-0 opacity-0 group-hover:opacity-65 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#09090B]/90 border border-[var(--hairline-border)] font-mono-tech text-[10px] tracking-widest text-[#C8FF2E] uppercase">
                  {zone.num} // {zone.coords}
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div className="font-mono-tech text-[11px] tracking-[0.2em] text-[#FF4522] uppercase">
                  {zone.subtitle}
                </div>
                <h3
                  className="font-anybody font-black uppercase text-2xl text-[#EDEAE2] tracking-tight"
                  style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                >
                  {zone.title}
                </h3>
                <p className="font-editorial text-sm text-[#EDEAE2]/75 leading-relaxed">
                  {zone.blurb}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ========================================================
          CHAPTER 06 — DAYLIGHT TO MIDNIGHT AMBIENCE TOGGLE
         ======================================================== */}
      <DayNightToggle />

      {/* ========================================================
          CHAPTER 07 — 3D INTERACTIVE "HELL-PASS" TOKEN
         ======================================================== */}
      <HellToken3D />

      {/* ========================================================
          CHAPTER 08 — TWO-WAY FARE COMPARISON (GSAP FLIP ROWS)
         ======================================================== */}
      <section className="relative bg-[#131316] py-20 md:py-28 border-t border-[var(--hairline-border)]">
        <div className="lgh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#C8FF2E] uppercase">
                CHAPTER 08 // REVERSE ECONOMICS LEDGER
              </div>
              <h2
                className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                CLOUD VS. LAVA EXPRESS.
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#EDEAE2]/65 uppercase">
              CLICK ANY ROW TO INSPECT SECTOR 666 RULES
            </p>
          </div>

          <div ref={flipTableRef} className="border-t border-[var(--hairline-border)]">
            {FARE_COMPARISONS.map((row) => {
              const isOpen = expandedRow === row.id;
              return (
                <div
                  key={row.id}
                  data-cursor={isOpen ? 'CLOSE' : 'INSPECT'}
                  className="flip-row border-b border-[var(--hairline-border)] bg-[#09090B]/55 hover:bg-[#09090B] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleComparisonRow(row.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-6 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    <div className="md:col-span-4 font-mono-tech font-bold text-xs tracking-widest text-[#E5A93C] uppercase">
                      {row.metric}
                    </div>
                    <div className="md:col-span-3 font-editorial text-sm text-[#EDEAE2]/50 line-through">
                      Cloud: {row.heaven}
                    </div>
                    <div className="md:col-span-4 font-mono-tech font-bold text-sm text-[#C8FF2E]">
                      Hell: {row.hell}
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
                      <div className="font-mono-tech text-xs text-[#FF4522] uppercase tracking-wider mb-1.5">
                        {row.ruleTitle}
                      </div>
                      <p className="font-editorial text-sm sm:text-base text-[#EDEAE2]/85 max-w-3xl leading-relaxed">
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

      {/* ========================================================
          CHAPTER 09 — PINNED 4-STEP CHECK-IN PROTOCOL
         ======================================================== */}
      <section
        ref={protocolSectionRef}
        className="relative bg-[#09090B] py-20 md:py-28 border-t border-[var(--hairline-border)]"
      >
        <div className="lgh-container">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] uppercase">
                CHAPTER 09 // CHECK-IN PROTOCOL
              </div>
              <h2
                className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                4 STEPS TO LEVEL -666.
              </h2>
            </div>
            <div className="font-mono-tech text-xs text-[#C8FF2E] tracking-widest uppercase">
              PROTOCOL ACTIVE: STEP 0{activeStep + 1} / 04
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHECKIN_PROTOCOL.map((item, idx) => {
              const highlighted = activeStep === idx;
              return (
                <div
                  key={item.step}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`p-6 border transition-all duration-300 flex flex-col justify-between gap-6 ${
                    highlighted
                      ? 'border-[#C8FF2E] bg-[#131316] shadow-[6px_6px_0_#FF4522]'
                      : 'border-[var(--hairline-border)] bg-[#0D0D10]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-crisis text-3xl text-[#FF4522]">{item.step}</span>
                    <span className="font-mono-tech text-[10px] tracking-widest text-[#E5A93C] uppercase">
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
                    <p className="font-editorial text-sm text-[#EDEAE2]/75 leading-relaxed mt-3">
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          CHAPTER 10 — DEADPAN FICTIONAL REVIEWS (LABELED SATIRICAL)
         ======================================================== */}
      <section className="relative bg-[#EDEAE2] text-[#111111] py-20 md:py-28 border-t border-[#111111]/15">
        <div className="lgh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] font-bold uppercase">
                CHAPTER 10 // 100% SATIRICAL GUEST DISPATCHES
              </div>
              <h2
                className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111] mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                DEPARTED FIELD REPORTS.
              </h2>
            </div>
            <span className="px-3 py-1 border border-[#111111] font-mono-tech text-[11px] font-bold uppercase">
              FICTIONAL PARODY QUOTES
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SATIRICAL_REVIEWS.map((rev) => (
              <blockquote
                key={rev.name}
                className="border-2 border-[#111111] bg-[#EDEAE2] p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[8px_8px_0_#111111]"
              >
                <div className="space-y-4">
                  <div className="font-mono-tech text-[10px] font-bold tracking-widest text-[#FF4522] uppercase">
                    {rev.tag}
                  </div>
                  <p className="font-editorial font-semibold text-lg sm:text-xl leading-snug text-[#111111]">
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

      {/* ========================================================
          CHAPTER 11 — TOXIC LIME / EMBER FINAL CTA
         ======================================================== */}
      <section className="relative bg-[#FF4522] text-[#09090B] py-20 md:py-28 overflow-hidden">
        <div className="lgh-container relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
          <div className="space-y-4 max-w-3xl">
            <div className="font-mono-tech font-bold text-xs tracking-[0.25em] uppercase flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>CHAPTER 11 // FINAL BOARDING CALL</span>
            </div>
            <h2
              className="font-crisis uppercase leading-[0.9] tracking-tight"
              style={{ fontSize: 'clamp(2.4rem, 7vw, 6.2rem)' }}
            >
              -₹1,00,000.
            </h2>
            <p className="font-anybody font-black uppercase text-2xl sm:text-4xl tracking-tight leading-tight">
              NO CLOUD TAXES. NO RELATIVE NOMINEES. PURE KHATRA MAHAL ENERGY.
            </p>
          </div>

          <Link
            to="/book"
            data-cursor="BOARD"
            className="min-h-[64px] px-9 bg-[#C8FF2E] hover:bg-[#09090B] text-[#09090B] hover:text-[#C8FF2E] border-2 border-[#09090B] font-mono-tech font-bold text-sm tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[8px_8px_0_#09090B] transition-colors shrink-0"
          >
            <span>GENERATE SINNER PASS</span>
            <ArrowUpRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
