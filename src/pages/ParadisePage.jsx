import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import ReligionMatrix from '../components/ReligionMatrix';
import Rupee from '../components/Rupee';
import { PARADISE_TOUR_STOPS } from '../data/hellData';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';

gsap.registerPlugin(ScrollTrigger);

export default function ParadisePage() {
  const stopsWrapperRef = useRef(null);
  const stopsTrackRef = useRef(null);
  const navigate = useNavigate();

  const selectedFaith = useHellStore((s) => s.selectedFaith);
  const selectDestination = useHellStore((s) => s.selectDestination);
  const triggerTransition = useHellStore((s) => s.triggerTransition);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      document.querySelectorAll('.gsap-curtain-img').forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(12% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: img, start: 'top 85%', once: true },
          }
        );
      });

      mm.add('(min-width: 1024px)', () => {
        if (!stopsWrapperRef.current || !stopsTrackRef.current) return;
        const track = stopsTrackRef.current;
        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
        const skewSetter = gsap.quickSetter('.paradise-stop-card', 'skewX', 'deg');
        const clampSkew = gsap.utils.clamp(-2.5, 2.5);

        gsap.to(track, {
          x: () => -getDist(),
          ease: 'none',
          scrollTrigger: {
            trigger: stopsWrapperRef.current,
            start: 'top top',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getDist()}`,
            onUpdate: (self) => {
              skewSetter(clampSkew(self.getVelocity() / -480));
            },
            onScrubComplete: () => {
              gsap.to('.paradise-stop-card', { skewX: 0, duration: 0.35, ease: 'power2.out' });
            },
          },
        });

        gsap.fromTo(
          '.paradise-img-inner',
          { xPercent: -7 },
          {
            xPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: stopsWrapperRef.current,
              start: 'top top',
              end: () => `+=${getDist()}`,
              scrub: true,
            },
          }
        );
      });
    });

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshId);
      mm.revert();
      ctx.revert();
    };
  }, []);

  const handlePrebookParadise = () => {
    selectDestination(selectedFaith || 'muslim', 'paradise', 'p2');
    triggerTransition('PARADISE ROYAL PASS // +₹1,50,000');
    setTimeout(() => {
      navigate('/book');
      window.scrollTo(0, 0);
    }, 240);
  };

  return (
    <main className="min-h-screen bg-[#F5F0E6] text-[#18140E] pt-16 md:pt-[72px] overflow-x-hidden">
      {/* PARADISE HERO */}
      <section className="relative min-h-[82svh] flex items-center py-16 border-b border-[#18140E]/15 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={SITE_IMAGES.paradiseLuxuryTour.src}
            alt={SITE_IMAGES.paradiseLuxuryTour.alt}
            onError={handleImageError('PARADISE MARBLE', 'paradise')}
            className="w-full h-full object-cover opacity-42 film-portra"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E6] via-[#F5F0E6]/82 to-[#F5F0E6]/42" />
        </div>

        <div className="lgh-container relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#18140E] text-[#C99A3E] font-mono-tech font-bold text-xs tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span><Rupee value="PARADISE LUXURY // +₹1,00,000 TO +₹2,00,000" /></span>
          </div>

          <h1
            className="font-anybody font-black uppercase leading-[0.88] tracking-tighter text-[#18140E]"
            style={{
              fontSize: 'clamp(3rem, 9.5vw, 8.2rem)',
              fontVariationSettings: '"wdth" 110, "wght" 900',
            }}
          >
            JANNAT. SWARG.
            <br />
            <span className="text-[#C99A3E]">HEAVEN.</span>
          </h1>

          <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#18140E]/85 max-w-2xl">
            PRIORITY AURA GATE · PARI / HOOR HOSPITALITY · SHAHI GOURMET FEAST · CLOUD-9 SUITES
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={handlePrebookParadise}
              data-cursor="+₹1L"
              className="min-h-[56px] px-8 bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E] font-mono-tech font-bold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[8px_8px_0_#C99A3E] transition-colors"
            >
              <span><Rupee value="PRE-BOOK PARADISE (+₹1L–₹2L)" /></span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* PINNED HORIZONTAL PARADISE TOUR STOPS */}
      <section
        ref={stopsWrapperRef}
        className="relative bg-[#EAE2D3] py-20 lg:min-h-[96svh] flex flex-col justify-center overflow-hidden"
      >
        <div className="lgh-container mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.24em] text-[#8A6118] font-bold uppercase">
              EN-ROUTE LUXURY ITINERARY // 4 CLOUD STOPS
            </div>
            <h2
              className="font-anybody font-black uppercase text-3xl sm:text-5xl text-[#18140E] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              ON THE WAY TO THE CLOUDS.
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#18140E]/70 uppercase">
            <Rupee value="ROUTES P1 (+₹1L) · P2 (+₹1.5L) · P3 (+₹2L)" />
          </span>
        </div>

        <div
          ref={stopsTrackRef}
          className="flex lg:w-max gap-6 px-4 sm:px-8 lg:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar pb-4"
        >
          {PARADISE_TOUR_STOPS.map((item) => (
            <article
              key={item.stop}
              data-cursor="+₹1L"
              className="paradise-stop-card shrink-0 w-[85vw] sm:w-[70vw] lg:w-[540px] snap-center border-2 border-[#C99A3E] bg-[#F5F0E6] text-[#18140E] overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#E5DEC9]">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  onError={handleImageError(item.title, 'paradise')}
                  className="paradise-img-inner w-[116%] max-w-none -ml-[8%] h-full object-cover film-portra"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#18140E] text-[#C99A3E] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                  {item.stop}
                </div>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="font-mono-tech text-[11px] font-bold text-[#8A6118] uppercase">
                  <Rupee value={item.tag} />
                </div>
                <h3
                  className="font-anybody font-black uppercase text-2xl tracking-tight text-[#18140E]"
                  style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                >
                  {item.title}
                </h3>
                <p className="font-editorial text-sm text-[#18140E]/80 leading-snug">
                  <Rupee value={item.blurb} />
                </p>
                <div className="pt-2 font-mono-tech text-xs font-bold text-[#8A6118] uppercase">
                  → <Rupee value={item.perk} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WIDE CENTERED FAITH SHOWCASE (MUSLIM DEFAULT, NO "ALL") */}
      <ReligionMatrix filterRealm="paradise" />

      {/* PARADISE CTA */}
      <section className="bg-[#C99A3E] text-[#18140E] py-16 md:py-20 border-t border-[#18140E]/20">
        <div className="lgh-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-mono-tech font-bold text-xs tracking-[0.22em] uppercase">
              SELECT P1, P2 OR P3 ON THE DESK
            </div>
            <h2
              className="font-anybody font-black uppercase text-3xl sm:text-5xl tracking-tight"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              <Rupee value="PAY +₹1,00,000 TO +₹2,00,000." />
            </h2>
          </div>

          <button
            type="button"
            onClick={handlePrebookParadise}
            data-cursor="+₹1L"
            className="min-h-[56px] px-8 bg-[#18140E] hover:bg-[#F5F0E6] text-[#F5F0E6] hover:text-[#18140E] font-mono-tech font-bold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[8px_8px_0_#18140E]/30 transition-colors"
          >
            <span><Rupee value="PRE-BOOK PARADISE ↗" /></span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  );
}
