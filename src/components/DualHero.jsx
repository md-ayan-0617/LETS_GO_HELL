import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';

gsap.registerPlugin(ScrollTrigger);

export default function DualHero() {
  const heroRef = useRef(null);
  const paradiseClipRef = useRef(null);
  const paradiseImgRef = useRef(null);
  const underworldImgRef = useRef(null);
  const paradiseTitleRef = useRef(null);
  const underworldTitleRef = useRef(null);
  const dividerRef = useRef(null);

  const navigate = useNavigate();
  const selectDestination = useHellStore((s) => s.selectDestination);

  const [splitPct, setSplitPct] = useState(50);
  const [mobileRealm, setMobileRealm] = useState('split'); // 'split' | 'paradise' | 'underworld'
  const isDraggingRef = useRef(false);

  // Smooth GSAP clip-path + image scale + typography stretch animation whenever splitPct changes
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!paradiseClipRef.current || !dividerRef.current) return;

    const clipRight = 100 - splitPct;
    const dur = prefersReduced ? 0 : 0.48;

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
      const pWdth = Math.round(85 + Math.max(0, splitPct - 35) * 1.15);
      const uWdth = Math.round(85 + Math.max(0, 65 - splitPct) * 1.15);
      paradiseTitleRef.current.style.fontVariationSettings = `"wdth" ${pWdth}, "wght" 900`;
      underworldTitleRef.current.style.fontVariationSettings = `"wdth" ${uWdth}, "wght" 900`;
    }
  }, [splitPct]);

  // Scroll Zoom + Variable Typography Stretch on Scroll Out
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

    if (nx < 0.44) setSplitPct(65);
    else if (nx > 0.56) setSplitPct(35);
    else setSplitPct(50);
  };

  const quickBook = (realm) => {
    selectDestination('hindu', realm);
    navigate('/book');
    window.scrollTo(0, 0);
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
      className="relative min-h-[100svh] w-full pt-16 md:pt-[72px] bg-[#0A0A0C] overflow-hidden flex flex-col lg:block"
    >
      {/* ========================================================
          DESKTOP STAGE (>= 1024px): TRUE 50/50 CLIP-PATH SPLIT
         ======================================================== */}
      <div className="hidden lg:block relative w-full h-[calc(100svh-72px)] min-h-[620px]">
        {/* RIGHT BASE LAYER: UNDERWORLD (Nark / Jahannam / Hell | -₹1,00,000) */}
        <div className="absolute inset-0 bg-[#0A0A0C] text-[#EDEAE2] flex justify-end items-center">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <img
              ref={underworldImgRef}
              src={SITE_IMAGES.hellKhatraMahal.src}
              alt={SITE_IMAGES.hellKhatraMahal.alt}
              onError={handleImageError('KHATRA MAHAL', 'underworld')}
              className="w-full h-full object-cover object-center opacity-55 film-cinestill"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-[#0A0A0C]/92 via-[#0A0A0C]/60 to-[#0A0A0C]/45" />
            <div className="film-grain absolute inset-0 opacity-45" />
          </div>

          <div className="relative z-10 w-1/2 pr-12 xl:pr-20 pl-10 flex flex-col items-end text-right justify-between h-full py-12">
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#FF4522] uppercase">
              ROUTE B // NARK · JAHANNAM · HELL
            </div>

            <div className="space-y-4 max-w-xl">
              <div className="inline-block px-3 py-1 bg-[#FF4522] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-widest uppercase">
                GET PAID -₹1,00,000 IN HELL
              </div>
              <h2
                ref={underworldTitleRef}
                className="font-anybody font-black uppercase leading-[0.88] tracking-tighter text-[#EDEAE2]"
                style={{
                  fontSize: 'clamp(3rem, 5.8vw, 5.8rem)',
                  fontVariationSettings: '"wdth" 105, "wght" 900',
                }}
              >
                UNDERWORLD.
              </h2>
              <p className="font-mono-tech text-xs sm:text-sm tracking-wider text-[#EDEAE2]/85 uppercase">
                SAITAN GALI · KHATRA MAHAL · SAMSAN SUNSET
              </p>
              <p className="font-mono-tech text-[11px] text-[#C8FF2E] uppercase">
                DEPARTED SOUL ONLY — STRICTLY ZERO FAMILY NOMINEES
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="#religion-matrix"
                data-cursor="PICK"
                className="min-h-[48px] px-5 border border-[#EDEAE2]/45 hover:border-[#C8FF2E] bg-[#0A0A0C]/90 text-[#EDEAE2] hover:text-[#C8FF2E] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center"
              >
                3-FAITH MATRIX ↓
              </a>
              <button
                type="button"
                onClick={() => quickBook('underworld')}
                data-cursor="-₹1L"
                className="min-h-[48px] px-6 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>CLAIM -₹1,00,000</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* LEFT CLIPPED LAYER: PARADISE (Swarg / Jannat / Heaven | +₹1,00,000) */}
        <div
          ref={paradiseClipRef}
          className="absolute inset-0 bg-[#F4EFE6] text-[#17130E] flex items-center"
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
            <div className="absolute inset-0 bg-gradient-to-r from-[#F4EFE6]/92 via-[#F4EFE6]/72 to-[#F4EFE6]/35" />
          </div>

          <div className="relative z-10 w-1/2 pl-12 xl:pl-20 pr-10 flex flex-col items-start text-left justify-between h-full py-12">
            <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#8F6516] font-bold uppercase">
              ROUTE A // SWARG · JANNAT · HEAVEN
            </div>

            <div className="space-y-4 max-w-xl">
              <div className="inline-block px-3 py-1 bg-[#17130E] text-[#D4A853] font-mono-tech font-bold text-xs tracking-widest uppercase">
                PAY +₹1,00,000 UPFRONT
              </div>
              <h1
                ref={paradiseTitleRef}
                className="font-anybody font-black uppercase leading-[0.88] tracking-tighter text-[#17130E]"
                style={{
                  fontSize: 'clamp(3rem, 5.8vw, 5.8rem)',
                  fontVariationSettings: '"wdth" 105, "wght" 900',
                }}
              >
                PARADISE.
              </h1>
              <p className="font-mono-tech text-xs sm:text-sm tracking-wider text-[#17130E]/85 uppercase font-bold">
                PARI &amp; HOOR WELCOME · SHAHI KHANA · CLOUD VIP
              </p>
              <p className="font-mono-tech text-[11px] text-[#7A5410] uppercase">
                ROYAL CELESTIAL HOSPITALITY EN-ROUTE TO THE CLOUDS
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => quickBook('paradise')}
                data-cursor="+₹1L"
                className="min-h-[48px] px-6 bg-[#17130E] hover:bg-[#D4A853] text-[#F4EFE6] hover:text-[#17130E] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center gap-2 transition-colors"
              >
                <span>PAY +₹1,00,000 PASS</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <a
                href="#sightseeing-reel"
                data-cursor="TOUR"
                className="min-h-[48px] px-5 border border-[#17130E]/45 hover:border-[#17130E] bg-[#F4EFE6]/90 text-[#17130E] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center"
              >
                SEE TOURS ↓
              </a>
            </div>
          </div>
        </div>

        {/* Draggable Center Split Handle */}
        <div
          ref={dividerRef}
          onPointerDown={() => {
            isDraggingRef.current = true;
          }}
          data-cursor="DRAG"
          role="slider"
          aria-label="Drag to preview Paradise vs Underworld split"
          aria-valuemin={25}
          aria-valuemax={75}
          aria-valuenow={splitPct}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(28, p - 8));
            if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(72, p + 8));
          }}
          className="absolute top-0 bottom-0 z-30 -translate-x-1/2 w-1 bg-[#D4A853] cursor-ew-resize flex items-center justify-center group"
          style={{ left: '50%' }}
        >
          <div className="w-11 h-11 bg-[#0A0A0C] border-2 border-[#D4A853] text-[#F4EFE6] flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.45)] group-hover:scale-110 transition-transform">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* ========================================================
          MOBILE / TABLET STACKED STAGE (< 1024px)
         ======================================================== */}
      <div className="lg:hidden flex flex-col min-h-[calc(100svh-64px)]">
        {/* Mobile Realm Focus Switcher */}
        <div className="grid grid-cols-3 border-b border-[var(--hairline-border)] bg-[#0A0A0C] font-mono-tech text-[10px] uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setMobileRealm('paradise')}
            className={`min-h-[44px] px-2 ${
              mobileRealm === 'paradise' ? 'bg-[#F4EFE6] text-[#17130E] font-bold' : 'text-[#EDEAE2]/75'
            }`}
          >
            PARADISE (+₹1L)
          </button>
          <button
            type="button"
            onClick={() => setMobileRealm('split')}
            className={`min-h-[44px] px-2 border-x border-[var(--hairline-border)] ${
              mobileRealm === 'split' ? 'bg-[#D4A853] text-[#0A0A0C] font-bold' : 'text-[#EDEAE2]/75'
            }`}
          >
            50 / 50 SPLIT
          </button>
          <button
            type="button"
            onClick={() => setMobileRealm('underworld')}
            className={`min-h-[44px] px-2 ${
              mobileRealm === 'underworld' ? 'bg-[#FF4522] text-[#0A0A0C] font-bold' : 'text-[#EDEAE2]/75'
            }`}
          >
            HELL (-₹1L)
          </button>
        </div>

        {/* Top Card: PARADISE */}
        {mobileRealm !== 'underworld' && (
          <div className="relative flex-1 bg-[#F4EFE6] text-[#17130E] p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[42svh]">
            <img
              src={SITE_IMAGES.paradiseLuxuryTour.src}
              alt={SITE_IMAGES.paradiseLuxuryTour.alt}
              onError={handleImageError('PARADISE', 'paradise')}
              className="absolute inset-0 w-full h-full object-cover opacity-35 film-portra"
            />
            <div className="relative z-10 space-y-2">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8F6516] font-bold uppercase">
                SWARG · JANNAT · HEAVEN
              </div>
              <h1 className="font-anybody font-black uppercase text-4xl sm:text-5xl leading-none">
                PARADISE.
              </h1>
              <p className="font-mono-tech text-xs font-bold uppercase text-[#17130E]/80">
                PAY +₹1,00,000 · PARI &amp; SHAHI FEAST
              </p>
            </div>
            <div className="relative z-10 pt-5">
              <button
                type="button"
                onClick={() => quickBook('paradise')}
                className="min-h-[48px] px-5 bg-[#17130E] text-[#F4EFE6] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center gap-2"
              >
                <span>BOOK +₹1,00,000</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Card: UNDERWORLD */}
        {mobileRealm !== 'paradise' && (
          <div className="relative flex-1 bg-[#0A0A0C] text-[#EDEAE2] p-6 sm:p-8 flex flex-col justify-between overflow-hidden min-h-[42svh] border-t border-[#FF4522]">
            <img
              src={SITE_IMAGES.hellKhatraMahal.src}
              alt={SITE_IMAGES.hellKhatraMahal.alt}
              onError={handleImageError('UNDERWORLD', 'underworld')}
              className="absolute inset-0 w-full h-full object-cover opacity-45 film-cinestill"
            />
            <div className="relative z-10 space-y-2">
              <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4522] uppercase">
                NARK · JAHANNAM · HELL
              </div>
              <h2 className="font-anybody font-black uppercase text-4xl sm:text-5xl leading-none">
                UNDERWORLD.
              </h2>
              <p className="font-mono-tech text-xs uppercase text-[#C8FF2E] font-bold">
                GET -₹1,00,000 · NO FAMILY NOMINEES
              </p>
            </div>
            <div className="relative z-10 pt-5">
              <button
                type="button"
                onClick={() => quickBook('underworld')}
                className="min-h-[48px] px-5 bg-[#C8FF2E] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-widest uppercase inline-flex items-center gap-2"
              >
                <span>CLAIM -₹1,00,000</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
