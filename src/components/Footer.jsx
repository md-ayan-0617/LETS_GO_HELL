import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Rupee from './Rupee';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const [clock, setClock] = useState('');
  const [hoverSide, setHoverSide] = useState(null); // null | 'paradise' | 'hell'
  const wordmarkRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const ist = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setClock(`TERMINAL 666 // LIVE · ${ist}`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wordmarkRef.current || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { fontVariationSettings: '"wdth" 75, "wght" 900' },
        {
          fontVariationSettings: '"wdth" 145, "wght" 900',
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.75,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#09090B] text-[#EDEAE2] border-t border-[var(--hairline-border)] overflow-hidden"
    >
      {/* INTERACTIVE DUAL-REALM HOVER STRIP */}
      <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[var(--hairline-border)]">
        <Link
          to="/paradise"
          onMouseEnter={() => setHoverSide('paradise')}
          onMouseLeave={() => setHoverSide(null)}
          data-cursor="PARADISE"
          className={`px-6 sm:px-10 py-6 border-b md:border-b-0 md:border-r border-[var(--hairline-border)] flex items-center justify-between transition-colors duration-300 ${
            hoverSide === 'paradise'
              ? 'bg-[#F5F0E6] text-[#18140E]'
              : 'bg-[#0E0D0C] text-[#EDEAE2] hover:bg-[#F5F0E6] hover:text-[#18140E]'
          }`}
        >
          <div>
            <div
              className={`font-mono-tech text-[10px] tracking-[0.22em] uppercase ${
                hoverSide === 'paradise' ? 'text-[#8A6118]' : 'text-[#C99A3E]'
              }`}
            >
              ROUTE A // UPFRONT ROYAL CHARTER
            </div>
            <div className="font-anybody font-black uppercase text-xl sm:text-2xl mt-1">
              <Rupee value="PARADISE (+₹1L–₹2L)" />
            </div>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </Link>

        <Link
          to="/hell"
          onMouseEnter={() => setHoverSide('hell')}
          onMouseLeave={() => setHoverSide(null)}
          data-cursor="HELL"
          className={`px-6 sm:px-10 py-6 flex items-center justify-between transition-colors duration-300 ${
            hoverSide === 'hell'
              ? 'bg-[#FF4522] text-[#09090B]'
              : 'bg-[#09090B] text-[#EDEAE2] hover:bg-[#FF4522] hover:text-[#09090B]'
          }`}
        >
          <div>
            <div
              className={`font-mono-tech text-[10px] tracking-[0.22em] uppercase ${
                hoverSide === 'hell' ? 'text-[#09090B]' : 'text-[#FF4522]'
              }`}
            >
              ROUTE B // ARRIVAL CASHBACK (ZERO NOMINEES)
            </div>
            <div className="font-anybody font-black uppercase text-xl sm:text-2xl mt-1">
              <Rupee value="HELL (-₹1L–₹1.5L)" />
            </div>
          </div>
          <ArrowRight className="w-5 h-5 shrink-0" />
        </Link>
      </div>

      {/* MAIN TERMINAL METADATA & GIANT WORDMARK */}
      <div className="lgh-container pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[var(--hairline-border)]">
          <div className="md:col-span-5 space-y-3">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#FF4522] uppercase">
              OFFICIAL HEADQUARTERS
            </div>
            <p className="font-anybody font-bold text-xl sm:text-2xl text-[#EDEAE2] leading-snug">
              Saitan Gali, Khatra Mahal, Samsan Ke Saamne
            </p>
            <p className="font-mono-tech text-xs text-[#EDEAE2]/65 uppercase">
              Sector 666 · Zero-Altitude Subterranean Dispatch
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#C99A3E] uppercase">
              QUICK ROUTES
            </div>
            <ul className="space-y-2 font-mono-tech text-xs uppercase tracking-wider">
              <li>
                <Link to="/" className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors">
                  → Home
                </Link>
              </li>
              <li>
                <Link
                  to="/paradise"
                  className="text-[#EDEAE2]/80 hover:text-[#C99A3E] transition-colors"
                >
                  → Paradise
                </Link>
              </li>
              <li>
                <Link to="/hell" className="text-[#EDEAE2]/80 hover:text-[#FF4522] transition-colors">
                  → Hell
                </Link>
              </li>
              <li>
                <Link to="/book" className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors">
                  → Book Pass
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#C8FF2E] uppercase">
              UNDERWORLD TERMINAL
            </div>
            <div className="font-mono-tech text-lg sm:text-xl text-[#EDEAE2] tabular-nums">
              {clock || 'TERMINAL 666 // LIVE'}
            </div>
            <div className="font-mono-tech text-[11px] text-[#EDEAE2]/65 leading-relaxed">
              DEFAULT TRACK: <span className="text-[#C99A3E]">01 MUSLIM (JANNAT / JAHANNAM)</span>
              <br />
              HELL PAYOUT RULE: <span className="text-[#FF4522]">ZERO FAMILY NOMINEES</span>
            </div>
          </div>
        </div>

        {/* GIANT STRETCHING WORDMARK */}
        <div className="py-10 sm:py-14 overflow-hidden select-none">
          <div
            ref={wordmarkRef}
            className="font-anybody uppercase text-center leading-[0.86] tracking-tighter text-[#EDEAE2] whitespace-nowrap"
            style={{
              fontSize: 'clamp(2.4rem, 12.5vw, 11.5rem)',
              fontVariationSettings: '"wdth" 100, "wght" 900',
            }}
          >
            LETS GO HELL
          </div>
        </div>

        <div className="pt-6 border-t border-[var(--hairline-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono-tech text-[11px] text-[#EDEAE2]/55">
          <p className="max-w-3xl leading-relaxed">
            <Rupee value="SATIRICAL DISCLAIMER: LETS GO HELL is a 100% fictional comedy and interactive design portfolio built purely for entertainment. No real bookings, +₹1,00,000–+₹2,00,000 payments, or -₹1,00,000–-₹1,50,000 cashbacks take place." />
          </p>
          <span className="shrink-0 text-[#C99A3E] uppercase tracking-widest">
            © 2026 // SECTOR 666
          </span>
        </div>
      </div>
    </footer>
  );
}
