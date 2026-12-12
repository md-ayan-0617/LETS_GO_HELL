import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const [clock, setClock] = useState('');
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
      setClock(`${ist} // SUB-666`);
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
        { fontVariationSettings: '"wdth" 60, "wght" 900' },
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
      className="relative bg-[#09090B] border-t border-[var(--hairline-border)] pt-16 pb-10 overflow-hidden"
    >
      <div className="lgh-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[var(--hairline-border)]">
          {/* Headquarters Block */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#FF4522] uppercase">
              OFFICIAL HEADQUARTERS // TERMINAL 01
            </div>
            <p className="font-anybody font-bold text-xl sm:text-2xl text-[#EDEAE2] leading-snug">
              Saitan Gali, Khatra Mahal, Samsan Ke Saamne — Sector 666
            </p>
            <p className="font-mono-tech text-xs text-[#EDEAE2]/60 uppercase">
              Zero-Altitude Subterranean Terminal // Strictly Departed-Only Settlement
            </p>
          </div>

          {/* Dispatch Navigation */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#E5A93C] uppercase">
              TRANSIT DIRECTORY
            </div>
            <ul className="space-y-2.5 font-mono-tech text-xs uppercase tracking-wider">
              <li>
                <Link to="/" className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors">
                  → 01 / Home Terminal
                </Link>
              </li>
              <li>
                <Link
                  to="/realms"
                  className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors"
                >
                  → 02 / Khatra Mahal Zones
                </Link>
              </li>
              <li>
                <Link
                  to="/book"
                  className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors"
                >
                  → 03 / -₹1,00,000 Pass Desk
                </Link>
              </li>
              <li>
                <Link
                  to="/404"
                  className="text-[#EDEAE2]/50 hover:text-[#FF4522] transition-colors"
                >
                  → 666 / Wrong Grave Test
                </Link>
              </li>
            </ul>
          </div>

          {/* Live Underworld Telemetry */}
          <div className="md:col-span-4 space-y-3">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#C8FF2E] uppercase">
              LOCAL UNDERWORLD TIME
            </div>
            <div className="font-mono-tech text-2xl sm:text-3xl text-[#EDEAE2] tabular-nums">
              {clock || '00:00:00 // SUB-666'}
            </div>
            <div className="font-mono-tech text-[11px] text-[#EDEAE2]/65 leading-relaxed">
              FARE LOCKED: <span className="text-[#C8FF2E]">-₹1,00,000</span>
              <br />
              NOMINEE ELIGIBILITY: <span className="text-[#FF4522]">ZERO RELATIVES PERMITTED</span>
            </div>
          </div>
        </div>

        {/* Giant Variable-Width Stretching Wordmark */}
        <div className="py-10 sm:py-14 overflow-hidden select-none">
          <div
            ref={wordmarkRef}
            className="font-anybody uppercase text-center leading-[0.86] tracking-tighter text-[#EDEAE2] whitespace-nowrap"
            style={{
              fontSize: 'clamp(2.4rem, 12.5vw, 11.5rem)',
              fontVariationSettings: '"wdth" 105, "wght" 900',
            }}
          >
            LETS GO HELL
          </div>
        </div>

        {/* Satirical Comedy Disclaimer */}
        <div className="pt-6 border-t border-[var(--hairline-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono-tech text-[11px] text-[#EDEAE2]/55">
          <p className="max-w-3xl leading-relaxed">
            SATIRICAL DISCLAIMER: LETS GO HELL is a 100% fictional creative comedy, dark-humor design,
            and interactive web portfolio experience built purely for entertainment. No real-world travel
            bookings, financial payouts, or subterranean escalators at Saitan Gali actually exist.
          </p>
          <span className="shrink-0 text-[#E5A93C] uppercase tracking-widest">
            © 2026 // SECTOR 666 ARCHIVE
          </span>
        </div>
      </div>
    </footer>
  );
}
