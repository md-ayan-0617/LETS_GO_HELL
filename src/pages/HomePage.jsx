import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import { ArrowRight, ChevronDown, ShieldAlert, Sparkles } from 'lucide-react';
import DualHero from '../components/DualHero';
import ReligionMatrix from '../components/ReligionMatrix';
import InkMural from '../components/InkMural';
import Rupee from '../components/Rupee';
import { FARE_COMPARISONS, PINNED_JOURNEY_STEPS, CHECKIN_PROTOCOL } from '../data/hellData';

gsap.registerPlugin(ScrollTrigger, Flip);

export default function HomePage() {
  const flipTableRef = useRef(null);
  const pinnedJourneyRef = useRef(null);
  const [expandedRow, setExpandedRow] = useState('pricing-model');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // 1. Velocity-reactive skewX + variable-width stretch on giant section headings
      document.querySelectorAll('.gsap-stretch-heading').forEach((heading) => {
        gsap.fromTo(
          heading,
          { fontVariationSettings: '"wdth" 70, "wght" 900' },
          {
            fontVariationSettings: '"wdth" 138, "wght" 900',
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: 'top 90%',
              end: 'top 25%',
              scrub: 0.7,
            },
          }
        );
      });

      // 2. Smooth clip-path curtain reveals on imagery
      document.querySelectorAll('.gsap-curtain-img').forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(14% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });

      // 3. Pinned Split-Scroll Journey Comparison (Desktop >= 1024px)
      mm.add('(min-width: 1024px)', () => {
        if (!pinnedJourneyRef.current) return;
        const skewSetter = gsap.quickSetter('.journey-row', 'skewX', 'deg');
        const clampSkew = gsap.utils.clamp(-2, 2);

        ScrollTrigger.create({
          trigger: pinnedJourneyRef.current,
          start: 'top 80px',
          end: '+=1050',
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveStep(Math.min(3, Math.floor(self.progress * 4)));
            skewSetter(clampSkew(self.getVelocity() / -600));
          },
          onScrubComplete: () => {
            gsap.to('.journey-row', { skewX: 0, duration: 0.3 });
          },
        });
      });
    });

    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);

    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('load', onLoad);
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
      {/* 1. CLEAN 50/50 DUAL SPLIT HERO */}
      <DualHero />

      {/* 2. 3-RELIGION SIDE-BY-SIDE QUICK SELECTOR (MUSLIM DEFAULT, NO "ALL") */}
      <ReligionMatrix filterRealm="both" />

      {/* 3. PINNED SPLIT-SCROLL EN-ROUTE JOURNEY COMPARISON */}
      <section
        ref={pinnedJourneyRef}
        className="relative bg-[#111115] py-16 md:py-24 border-t border-[var(--hairline-border)] overflow-hidden"
      >
        <div className="lgh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#C99A3E] uppercase">
                EN-ROUTE EXPERIENCE // PINNED COMPARISON
              </div>
              <h2
                className="gsap-stretch-heading font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 105, "wght" 900' }}
              >
                WHAT HAPPENS ON THE WAY.
              </h2>
            </div>
            <div className="font-mono-tech text-xs text-[#C8FF2E] tracking-widest uppercase">
              STAGE 0{activeStep + 1} / 04 ACTIVE
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* PARADISE COLUMN */}
            <div className="border-2 border-[#C99A3E] bg-[#F5F0E6] text-[#18140E] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-[#18140E]/15 pb-3">
                <span className="font-mono-tech font-bold text-xs text-[#8A6118] uppercase flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>JANNAT · SWARG · HEAVEN</span>
                </span>
                <span className="font-mono-tech text-xs font-bold bg-[#18140E] text-[#C99A3E] px-2.5 py-0.5">
                  PAY UPFRONT
                </span>
              </div>

              <div className="space-y-3">
                {PINNED_JOURNEY_STEPS.map((st, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <div
                      key={st.step}
                      onMouseEnter={() => setActiveStep(idx)}
                      className={`journey-row p-4 border transition-all ${
                        isActive
                          ? 'border-[#18140E] bg-[#18140E] text-[#F5F0E6] shadow-[4px_4px_0_#C99A3E]'
                          : 'border-[#18140E]/15 bg-[#EAE2D3] text-[#18140E]/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-xs font-bold text-[#C99A3E]">
                          {st.step}
                        </span>
                        <span className="font-anybody font-bold uppercase text-base sm:text-lg">
                          {st.paradiseTitle}
                        </span>
                      </div>
                      <p className="font-editorial text-xs sm:text-sm opacity-80 mt-1">
                        <Rupee value={st.paradiseNote} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* HELL COLUMN */}
            <div className="border-2 border-[#FF4522] bg-[#09090B] text-[#EDEAE2] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--hairline-border)] pb-3">
                <span className="font-mono-tech font-bold text-xs text-[#FF4522] uppercase flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4" />
                  <span>JAHANNAM · NARK · HELL</span>
                </span>
                <span className="font-mono-tech text-xs font-bold bg-[#C8FF2E] text-[#09090B] px-2.5 py-0.5">
                  GET CASHBACK
                </span>
              </div>

              <div className="space-y-3">
                {PINNED_JOURNEY_STEPS.map((st, idx) => {
                  const isActive = activeStep === idx;
                  return (
                    <div
                      key={st.step}
                      onMouseEnter={() => setActiveStep(idx)}
                      className={`journey-row p-4 border transition-all ${
                        isActive
                          ? 'border-[#C8FF2E] bg-[#131316] text-[#EDEAE2] shadow-[4px_4px_0_#FF4522]'
                          : 'border-[var(--hairline-border)] bg-[#0D0D10] text-[#EDEAE2]/70'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono-tech text-xs font-bold text-[#FF4522]">
                          {st.step}
                        </span>
                        <span className="font-anybody font-bold uppercase text-base sm:text-lg">
                          {st.hellTitle}
                        </span>
                      </div>
                      <p className="font-editorial text-xs sm:text-sm opacity-80 mt-1">
                        <Rupee value={st.hellNote} />
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SCROLL-DRAWN SVG ROUTE MAP WITH GLOWING SOUL TRACKERS */}
      <InkMural />

      {/* 5. TWO-WAY ROUTE ECONOMICS COMPARISON (GSAP FLIP ROWS) */}
      <section className="relative bg-[#131316] py-20 md:py-24 border-t border-[var(--hairline-border)]">
        <div className="lgh-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="font-mono-tech text-xs tracking-[0.25em] text-[#C8FF2E] uppercase">
                <Rupee value="SEPARATED ECONOMICS // +₹1L–₹2L VS -₹1L–₹1.5L" />
              </div>
              <h2
                className="gsap-stretch-heading font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
                style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
              >
                ROUTE-WISE COMPARISON.
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[#EDEAE2]/60 uppercase">
              TAP ROW FOR VAULT RULES
            </span>
          </div>

          <div ref={flipTableRef} className="border-t border-[var(--hairline-border)]">
            {FARE_COMPARISONS.map((row) => {
              const isOpen = expandedRow === row.id;
              return (
                <div
                  key={row.id}
                  data-cursor={isOpen ? 'CLOSE' : 'RULE'}
                  className="flip-row border-b border-[var(--hairline-border)] bg-[#09090B]/55 hover:bg-[#09090B] transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => toggleComparisonRow(row.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-6 px-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                  >
                    <div className="md:col-span-3 font-mono-tech font-bold text-xs tracking-widest text-[#C99A3E] uppercase">
                      {row.metric}
                    </div>
                    <div className="md:col-span-4 font-mono-tech text-xs sm:text-sm text-[#F5F0E6]/85">
                      <Rupee value={`Paradise: ${row.paradise}`} />
                    </div>
                    <div className="md:col-span-4 font-mono-tech font-bold text-xs sm:text-sm text-[#C8FF2E]">
                      <Rupee value={`Hell: ${row.underworld}`} />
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
                        <Rupee value={row.ruleDetail} />
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. 4-STEP PRE-BOOKING PROTOCOL */}
      <section className="relative bg-[#09090B] py-20 md:py-24 border-t border-[var(--hairline-border)]">
        <div className="lgh-container">
          <div className="mb-10">
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] uppercase">
              HOW PRE-BOOKING WORKS
            </div>
            <h2
              className="gsap-stretch-heading font-anybody font-black uppercase text-4xl sm:text-5xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              4 STEPS BEFORE DEPARTURE.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHECKIN_PROTOCOL.map((item) => (
              <div
                key={item.step}
                className="p-6 border border-[var(--hairline-border)] bg-[#131316] flex flex-col justify-between gap-5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-crisis text-3xl text-[#FF4522]">{item.step}</span>
                  <span className="font-mono-tech text-[10px] tracking-widest text-[#C99A3E] uppercase">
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
                    <Rupee value={item.detail} />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SEPARATED DEDICATED PAGE DOORS */}
      <section className="grid grid-cols-1 lg:grid-cols-2 border-t border-[var(--hairline-border)]">
        <Link
          to="/paradise"
          data-cursor="PARADISE"
          className="bg-[#F5F0E6] text-[#18140E] hover:bg-[#EAE2D3] p-10 sm:p-16 flex flex-col justify-between gap-8 transition-colors"
        >
          <div className="font-mono-tech text-xs font-bold tracking-[0.22em] text-[#8A6118] uppercase flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span><Rupee value="PARADISE DEDICATED PAGE // +₹1L–₹2L" /></span>
          </div>
          <div className="space-y-3">
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl tracking-tight"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              JANNAT · SWARG · HEAVEN.
            </h2>
            <p className="font-mono-tech text-xs uppercase tracking-wider opacity-75">
              4 CLOUD LUXURY STOPS · SHAHI KHANA · PARI &amp; HOOR HOSPITALITY
            </p>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tech font-bold text-xs uppercase tracking-widest">
            <span>ENTER PARADISE PAGE</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link
          to="/hell"
          data-cursor="HELL"
          className="bg-[#FF4522] text-[#09090B] hover:bg-[#C8FF2E] p-10 sm:p-16 flex flex-col justify-between gap-8 transition-colors"
        >
          <div className="font-mono-tech text-xs font-bold tracking-[0.22em] uppercase">
            <Rupee value="HELL DEDICATED PAGE // -₹1L–₹1.5L ARRIVAL PAYOUT" />
          </div>
          <div className="space-y-3">
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl tracking-tight"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              JAHANNAM · NARK · HELL.
            </h2>
            <p className="font-mono-tech text-xs uppercase tracking-wider font-bold">
              KHATRA MAHAL · SAMSAN SUNSET · KARMA EXPRESS · 3D HELL SLAB
            </p>
          </div>
          <div className="inline-flex items-center gap-2 font-mono-tech font-bold text-xs uppercase tracking-widest">
            <span>ENTER HELL PAGE</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </section>
    </main>
  );
}
