import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Rupee from './Rupee';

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
      setClock(`${ist} // SECTOR 666`);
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
      className="relative bg-[#09090B] text-[#EDEAE2] border-t border-[var(--hairline-border)] pt-16 pb-10 overflow-hidden"
    >
      <div className="lgh-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[var(--hairline-border)]">
          <div className="md:col-span-5 space-y-4">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#FF4522] uppercase">
              UNDERWORLD DISPATCH HUB
            </div>
            <p className="font-anybody font-bold text-xl sm:text-2xl text-[#EDEAE2] leading-snug">
              Saitan Gali, Khatra Mahal, Samsan Ke Saamne — Sector 666
            </p>
            <p className="font-mono-tech text-xs text-[#EDEAE2]/65 uppercase">
              <Rupee value="PARADISE (+₹1,00,000 PAID) · HELL (-₹1,00,000 ARRIVAL PAYOUT)" />
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#C99A3E] uppercase">
              4-PAGE DIRECTORY
            </div>
            <ul className="space-y-2.5 font-mono-tech text-xs uppercase tracking-wider">
              <li>
                <Link to="/" className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors">
                  → 01 / Home Gateway
                </Link>
              </li>
              <li>
                <Link
                  to="/paradise"
                  className="text-[#F5F0E6]/85 hover:text-[#C99A3E] transition-colors"
                >
                  → 02 / Paradise (Swarg / Jannat / Heaven)
                </Link>
              </li>
              <li>
                <Link
                  to="/hell"
                  className="text-[#EDEAE2]/80 hover:text-[#FF4522] transition-colors"
                >
                  → 03 / Hell (Nark / Jahannam / Hell)
                </Link>
              </li>
              <li>
                <Link
                  to="/book"
                  className="text-[#EDEAE2]/80 hover:text-[#C8FF2E] transition-colors"
                >
                  → 04 / 2-Mode Pass Desk
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <div className="font-mono-tech text-[11px] tracking-[0.24em] text-[#C8FF2E] uppercase">
              DISPATCH CLOCK
            </div>
            <div className="font-mono-tech text-2xl sm:text-3xl text-[#EDEAE2] tabular-nums">
              {clock || '00:00:00 // SECTOR 666'}
            </div>
            <div className="font-mono-tech text-[11px] text-[#EDEAE2]/65 leading-relaxed">
              PARADISE: <span className="text-[#C99A3E]"><Rupee value="+₹1,00,000 ROYAL TOUR" /></span>
              <br />
              HELL: <span className="text-[#C8FF2E]"><Rupee value="-₹1,00,000 SOUL-ONLY VAULT" /></span>
            </div>
          </div>
        </div>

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

        <div className="pt-6 border-t border-[var(--hairline-border)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono-tech text-[11px] text-[#EDEAE2]/55">
          <p className="max-w-3xl leading-relaxed">
            <Rupee value="SATIRICAL DISCLAIMER: LETS GO HELL is a 100% fictional comedy and design project built purely for fun. No real pre-bookings, +₹1,00,000 payments, or -₹1,00,000 payouts exist." />
          </p>
          <span className="shrink-0 text-[#C99A3E] uppercase tracking-widest">
            © 2026 // 35MM SATIRE ARCHIVE
          </span>
        </div>
      </div>
    </footer>
  );
}
