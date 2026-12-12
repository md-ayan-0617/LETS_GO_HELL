import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ShieldAlert } from 'lucide-react';
import DayNightToggle from '../components/DayNightToggle';
import HellToken3D from '../components/HellToken3D';
import ReligionMatrix from '../components/ReligionMatrix';
import Rupee from '../components/Rupee';
import { HELL_TOUR_STOPS } from '../data/hellData';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';

gsap.registerPlugin(ScrollTrigger);

export default function HellPage() {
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
        const skewSetter = gsap.quickSetter('.hell-stop-card', 'skewX', 'deg');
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
              gsap.to('.hell-stop-card', { skewX: 0, duration: 0.35, ease: 'power2.out' });
            },
          },
        });

        gsap.fromTo(
          '.hell-img-inner',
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

  const handleClaimHell = () => {
    selectDestination(selectedFaith || 'muslim', 'underworld', 'h2');
    triggerTransition('HELL PASS // -₹1,25,000 ON ARRIVAL');
    setTimeout(() => {
      navigate('/book');
      window.scrollTo(0, 0);
    }, 240);
  };

  return (
    <main className="min-h-screen bg-[#09090B] text-[#EDEAE2] pt-16 md:pt-[72px] overflow-x-hidden">
      {/* HELL HERO */}
      <section className="relative min-h-[82svh] flex items-center py-16 border-b border-[var(--hairline-border)] overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src={SITE_IMAGES.hellKhatraMahal.src}
            alt={SITE_IMAGES.hellKhatraMahal.alt}
            onError={handleImageError('KHATRA MAHAL', 'underworld')}
            className="w-full h-full object-cover opacity-52 film-cinestill"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/78 to-[#09090B]/45" />
          <div className="film-grain absolute inset-0 opacity-45" />
        </div>

        <div className="lgh-container relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-widest uppercase">
            <ShieldAlert className="w-4 h-4" />
            <span><Rupee value="UNDERWORLD TOUR // GET -₹1,00,000 TO -₹1,50,000" /></span>
          </div>

          <h1
            className="font-anybody font-black uppercase leading-[0.88] tracking-tighter text-[#EDEAE2]"
            style={{
              fontSize: 'clamp(3rem, 9.5vw, 8.2rem)',
              fontVariationSettings: '"wdth" 110, "wght" 900',
            }}
          >
            JAHANNAM. NARK.
            <br />
            <span className="text-[#FF4522]">HELL.</span>
          </h1>

          <p className="font-mono-tech text-xs sm:text-sm uppercase tracking-wider text-[#C8FF2E] max-w-2xl">
            KHATRA MAHAL CHECK-IN · SAMSAN SUNSET · KARMA ZERO-GUILT RAIL · DEPARTED-ONLY VAULT
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleClaimHell}
              data-cursor="-₹1L"
              className="min-h-[56px] px-8 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[8px_8px_0_#FF4522] transition-colors"
            >
              <span><Rupee value="CLAIM HELL PASS (-₹1L TO -₹1.5L)" /></span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* PINNED HORIZONTAL HELL SIGHTSEEING STOPS */}
      <section
        ref={stopsWrapperRef}
        className="relative bg-[#131316] py-20 lg:min-h-[96svh] flex flex-col justify-center overflow-hidden"
      >
        <div className="lgh-container mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.24em] text-[#FF4522] uppercase">
              UNDERWORLD ITINERARY // 4 CREATIVE STOPS
            </div>
            <h2
              className="font-anybody font-black uppercase text-3xl sm:text-5xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              KHATRA MAHAL TO IRON VAULT.
            </h2>
          </div>
          <span className="font-mono-tech text-xs text-[#C8FF2E] uppercase">
            <Rupee value="ROUTES H1 (-₹1L) · H2 (-₹1.25L) · H3 (-₹1.5L)" />
          </span>
        </div>

        <div
          ref={stopsTrackRef}
          className="flex lg:w-max gap-6 px-4 sm:px-8 lg:px-14 overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none no-scrollbar pb-4"
        >
          {HELL_TOUR_STOPS.map((item) => (
            <article
              key={item.stop}
              data-cursor="-₹1L"
              className="hell-stop-card shrink-0 w-[85vw] sm:w-[70vw] lg:w-[540px] snap-center border border-[#FF4522]/45 bg-[#09090B] text-[#EDEAE2] overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#09090B]">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  onError={handleImageError(item.title, 'underworld')}
                  className="hell-img-inner w-[116%] max-w-none -ml-[8%] h-full object-cover film-cinestill"
                />
                <div className="scanlines absolute inset-0 opacity-35 pointer-events-none" />
                <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#FF4522] text-[#09090B] font-mono-tech text-[10px] font-bold tracking-widest uppercase">
                  {item.stop}
                </div>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="font-mono-tech text-[11px] font-bold text-[#C8FF2E] uppercase">
                  <Rupee value={item.tag} />
                </div>
                <h3
                  className="font-anybody font-black uppercase text-2xl tracking-tight text-[#EDEAE2]"
                  style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
                >
                  <Rupee value={item.title} />
                </h3>
                <p className="font-editorial text-sm text-[#EDEAE2]/80 leading-snug">
                  <Rupee value={item.blurb} />
                </p>
                <div className="pt-2 font-mono-tech text-xs text-[#FF4522] uppercase">
                  → <Rupee value={item.perk} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* DANGEROUS 3D FORGED OBSIDIAN & STEEL HELL SLAB */}
      <HellToken3D />

      {/* SAMSAN SUNSET TO LEVEL -666 LOUNGE DIMMER */}
      <DayNightToggle />

      {/* WIDE CENTERED FAITH SHOWCASE (MUSLIM DEFAULT, NO "ALL") */}
      <ReligionMatrix filterRealm="underworld" />

      {/* HELL CTA */}
      <section className="bg-[#FF4522] text-[#09090B] py-16 md:py-20">
        <div className="lgh-container flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <div className="font-mono-tech font-bold text-xs tracking-[0.22em] uppercase">
              DEPARTED SOUL ONLY // ZERO FAMILY NOMINEES
            </div>
            <h2
              className="font-anybody font-black uppercase text-3xl sm:text-5xl tracking-tight"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              <Rupee value="COLLECT UP TO -₹1,50,000 ON ARRIVAL." />
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClaimHell}
            data-cursor="-₹1L"
            className="min-h-[56px] px-8 bg-[#C8FF2E] hover:bg-[#09090B] text-[#09090B] hover:text-[#C8FF2E] border-2 border-[#09090B] font-mono-tech font-bold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-3 shadow-[8px_8px_0_#09090B] transition-colors"
          >
            <span>CLAIM HELL PASS ↗</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </main>
  );
}
