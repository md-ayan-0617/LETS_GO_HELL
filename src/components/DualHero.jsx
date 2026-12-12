import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MoveHorizontal } from 'lucide-react';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import Rupee from './Rupee';

gsap.registerPlugin(ScrollTrigger);

export default function DualHero() {
  const heroRef = useRef(null);
  const paradiseClipRef = useRef(null);
  const paradiseImgRef = useRef(null);
  const underworldImgRef = useRef(null);
  const paradiseTitleRef = useRef(null);
  const underworldTitleRef = useRef(null);
  const dividerRef = useRef(null);

  const [splitPct, setSplitPct] = useState(50);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!paradiseClipRef.current || !dividerRef.current) return;

    const clipRight = 100 - splitPct;
    const dur = prefersReduced ? 0 : 0.45;

    gsap.to(paradiseClipRef.current, {
      clipPath: `inset(0 ${clipRight}% 0 0)`,
      duration: dur,
      ease: 'power3.out',
    });

    gsap.to(dividerRef.current, {
      left: `${splitPct}%`,
      duration: dur,
      ease: 'power3.out',
    });

    if (paradiseImgRef.current && underworldImgRef.current) {
      gsap.to(paradiseImgRef.current, {
        scale: splitPct > 55 ? 1.07 : 1.01,
        duration: dur,
        ease: 'power3.out',
      });
      gsap.to(underworldImgRef.current, {
        scale: splitPct < 45 ? 1.07 : 1.01,
        duration: dur,
        ease: 'power3.out',
      });
    }

    if (!prefersReduced && paradiseTitleRef.current && underworldTitleRef.current) {
      const pWdth = Math.round(88 + Math.max(0, splitPct - 35) * 1.1);
      const uWdth = Math.round(88 + Math.max(0, 65 - splitPct) * 1.1);
      paradiseTitleRef.current.style.fontVariationSettings = `"wdth" ${pWdth}, "wght" 900`;
      underworldTitleRef.current.style.fontVariationSettings = `"wdth" ${uWdth}, "wght" 900`;
    }
  }, [splitPct]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to([paradiseImgRef.current, underworldImgRef.current], {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleDesktopPointerMove = (e) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;

    if (isDraggingRef.current) {
      setSplitPct(Math.round(Math.max(28, Math.min(72, nx * 100))));
      return;
    }

    if (nx < 0.44) setSplitPct(64);
    else if (nx > 0.56) setSplitPct(36);
    else setSplitPct(50);
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handleDesktopPointerMove}
      onPointerUp={() => {
        isDraggingRef.current = false;
      }}
      onPointerLeave={() => {
        isDraggingRef.current = false;
        if (window.innerWidth >= 1024) setSplitPct(50);
      }}
      className="relative min-h-[100svh] w-full pt-16 md:pt-[72px] bg-[#09090B] overflow-hidden"
    >
      {/* ========================================================
          DESKTOP STAGE (>= 1024px): CLEAN 50/50 SPLIT GATEWAY
         ======================================================== */}
      <div className="hidden lg:block relative w-full h-[calc(100svh-72px)] min-h-[620px]">
        {/* RIGHT PANEL: UNDERWORLD JOURNEY (Nark / Jahannam / Hell) */}
        <div className="absolute inset-0 bg-[#09090B] text-[#EDEAE2] flex justify-end">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              ref={underworldImgRef}
              src={SITE_IMAGES.hellKhatraMahal.src}
              alt={SITE_IMAGES.hellKhatraMahal.alt}
              onError={handleImageError('KHATRA MAHAL', 'underworld')}
              className="w-full h-full object-cover object-center opacity-55 film-cinestill"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#09090B]/92 via-[#09090B]/62 to-[#09090B]/40" />
            <div className="film-grain absolute inset-0 opacity-45" />
          </div>

          <div className="relative z-10 w-1/2 pr-12 xl:pr-20 pl-10 flex flex-col items-end text-right justify-between h-full py-12">
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FF4522] uppercase">
              UNDERWORLD JOURNEY // NARK · JAHANNAM · HELL
            </div>

            <div className="space-y-4 max-w-xl">
              <div className="inline-block px-3.5 py-1.5 bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-widest uppercase">
                <Rupee value="GET -₹1,00,000 IN HELL" />
              </div>
              <h2
                ref={underworldTitleRef}
                className="font-anybody font-black uppercase leading-[0.88] tracking-tighter text-[#EDEAE2]"
                style={{
                  fontSize: 'clamp(2.8rem, 5.5vw, 5.4rem)',
                  fontVariationSettings: '"wdth" 105, "wght" 900',
                }}
              >
                UNDERWORLD.
              </h2>
              <p className="font-mono-tech text-xs sm:text-sm tracking-wider text-[#EDEAE2]/90 uppercase">
                SAITAN GALI → KHATRA MAHAL → SAMSAN-VIEW SUNSET
              </p>
              <p className="font-mono-tech text-[11px] text-[#C8FF2E] uppercase">
                HANDED STRICTLY TO DEPARTED SOUL — ZERO NOMINEES
              </p>
            </div>

            <div className="relative z-20 flex items-center gap-3">
              <Link
                to="/hell"
                data-cursor="HELL"
                className="min-h-[52px] px-7 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>EXPLORE HELL</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* LEFT PANEL: PARADISE JOURNEY (Swarg / Jannat / Heaven) */}
        <div
          ref={paradiseClipRef}
          className="absolute inset-0 bg-[#F5F0E6] text-[#18140E] flex"
          style={{ clipPath: 'inset(0 50% 0 0)' }}
        >
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              ref={paradiseImgRef}
              src={SITE_IMAGES.paradiseLuxuryTour.src}
              alt={SITE_IMAGES.paradiseLuxuryTour.alt}
              onError={handleImageError('PARADISE LUXURY', 'paradise')}
              className="w-full h-full object-cover object-center opacity-50 film-portra"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E6]/92 via-[#F5F0E6]/74 to-[#F5F0E6]/36" />
          </div>

          <div className="relative z-10 w-1/2 pl-12 xl:pl-20 pr-10 flex flex-col items-start text-left justify-between h-full py-12">
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#8A6118] font-bold uppercase">
              PARADISE JOURNEY // SWARG · JANNAT · HEAVEN
            </div>

            <div className="space-y-4 max-w-xl">
              <div className="inline-block px-3.5 py-1.5 bg-[#18140E] text-[#C99A3E] font-mono-tech font-bold text-xs tracking-widest uppercase">
                <Rupee value="PAY +₹1,00,000" />
              </div>
              <h1
                ref={paradiseTitleRef}
                className="font-anybody font-black uppercase leading-[0.88] tracking-tighter text-[#18140E]"
                style={{
                  fontSize: 'clamp(2.8rem, 5.5vw, 5.4rem)',
                  fontVariationSettings: '"wdth" 105, "wght" 900',
                }}
              >
                PARADISE.
              </h1>
              <p className="font-mono-tech text-xs sm:text-sm tracking-wider text-[#18140E]/90 uppercase font-bold">
                PARI / HOOR WELCOME · SHAHI ROYAL FEAST
              </p>
              <p className="font-mono-tech text-[11px] text-[#7A5410] uppercase">
                UPFRONT LUXURY TRANSIT TO THE CLOUDS
              </p>
            </div>

            <div className="relative z-20 flex items-center gap-3">
              <Link
                to="/paradise"
                data-cursor="PARADISE"
                className="min-h-[52px] px-7 bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E] font-mono-tech font-bold text-xs tracking-[0.18em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>EXPLORE PARADISE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Center Draggable Divider */}
        <div
          ref={dividerRef}
          onPointerDown={() => {
            isDraggingRef.current = true;
          }}
          data-cursor="DRAG"
          role="slider"
          aria-label="Drag divider to preview Paradise or Underworld"
          aria-valuemin={28}
          aria-valuemax={72}
          aria-valuenow={splitPct}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(28, p - 8));
            if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(72, p + 8));
          }}
          className="absolute top-0 bottom-0 z-30 -translate-x-1/2 w-1 bg-[#C99A3E] cursor-ew-resize flex items-center justify-center group"
          style={{ left: '50%' }}
        >
          <div className="w-11 h-11 bg-[#09090B] border-2 border-[#C99A3E] text-[#F5F0E6] flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.45)] group-hover:scale-110 transition-transform">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* ========================================================
          MOBILE / TABLET STACKED STAGE (< 1024px)
         ======================================================== */}
      <div className="lg:hidden flex flex-col min-h-[calc(100svh-64px)]">
        {/* Top Panel: PARADISE */}
        <div className="relative flex-1 bg-[#F5F0E6] text-[#18140E] p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[45svh]">
          <img
            src={SITE_IMAGES.paradiseLuxuryTour.src}
            alt={SITE_IMAGES.paradiseLuxuryTour.alt}
            onError={handleImageError('PARADISE', 'paradise')}
            className="absolute inset-0 w-full h-full object-cover opacity-35 film-portra pointer-events-none"
          />
          <div className="relative z-10 space-y-2.5">
            <div className="inline-block px-2.5 py-1 bg-[#18140E] text-[#C99A3E] font-mono-tech font-bold text-[10px] tracking-widest uppercase">
              <Rupee value="PAY +₹1,00,000" />
            </div>
            <h1 className="font-anybody font-black uppercase text-4xl sm:text-5xl leading-none">
              PARADISE.
            </h1>
            <p className="font-mono-tech text-xs font-bold uppercase text-[#18140E]/85">
              SWARG · JANNAT · HEAVEN · PARI &amp; SHAHI FEAST
            </p>
          </div>
          <div className="relative z-10 pt-5">
            <Link
              to="/paradise"
              className="min-h-[48px] px-5 bg-[#18140E] text-[#F5F0E6] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center gap-2"
            >
              <span>EXPLORE PARADISE</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom Panel: UNDERWORLD */}
        <div className="relative flex-1 bg-[#09090B] text-[#EDEAE2] p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[45svh] border-t-2 border-[#FF4522]">
          <img
            src={SITE_IMAGES.hellKhatraMahal.src}
            alt={SITE_IMAGES.hellKhatraMahal.alt}
            onError={handleImageError('UNDERWORLD', 'underworld')}
            className="absolute inset-0 w-full h-full object-cover opacity-45 film-cinestill pointer-events-none"
          />
          <div className="relative z-10 space-y-2.5">
            <div className="inline-block px-2.5 py-1 bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-[10px] tracking-widest uppercase">
              <Rupee value="GET -₹1,00,000 IN HELL" />
            </div>
            <h2 className="font-anybody font-black uppercase text-4xl sm:text-5xl leading-none">
              UNDERWORLD.
            </h2>
            <p className="font-mono-tech text-xs uppercase text-[#C8FF2E] font-bold">
              SAITAN GALI · KHATRA MAHAL · SAMSAN SUNSET
            </p>
          </div>
          <div className="relative z-10 pt-5">
            <Link
              to="/hell"
              className="min-h-[48px] px-5 bg-[#C8FF2E] text-[#09090B] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center gap-2"
            >
              <span>EXPLORE HELL</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
