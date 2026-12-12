import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import BoardingPass from '../components/BoardingPass';

const SATIRE_FAQ = [
  {
    q: 'Can my brother-in-law or relative claim my -₹1,00,000 bonus?',
    a: 'Absolutely not. Our Saitan Gali settlement desk is biometric soul-locked. Zero nominees, zero cousins, zero brokers. Spend your -₹1,00,000 exclusively at Level -666.',
  },
  {
    q: 'What if I never paid for a gym membership I signed up for in January?',
    a: 'Automatic VIP upgrade at Khatra Mahal plus complimentary masala fries upon arrival.',
  },
  {
    q: 'Is this a real afterlife travel booking desk?',
    a: '100% satirical comedy, brutalist editorial design, and dark-humor entertainment only. No financial transactions or actual subterranean buses occur.',
  },
];

export default function BookPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="min-h-screen bg-[#09090B] pt-24 pb-20">
      <section className="lgh-container pb-12 border-b border-[var(--hairline-border)]">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#C8FF2E] uppercase">
              SETTLEMENT DESK // REVERSE FARE TERMINAL
            </div>
            <h1
              className="font-anybody font-black uppercase text-4xl sm:text-6xl md:text-7xl text-[#EDEAE2] tracking-tight mt-3"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}
            >
              SINNER BOARDING PASS.
            </h1>
          </div>

          <div className="border border-[#C8FF2E]/50 bg-[#131316] px-5 py-4 flex items-center gap-3 shrink-0">
            <ShieldCheck className="w-6 h-6 text-[#C8FF2E]" />
            <div className="font-mono-tech text-xs">
              <div className="text-[#C8FF2E] font-bold">BONUS LOCKED: -₹1,00,000</div>
              <div className="text-[#EDEAE2]/65 text-[10px]">NO FAMILY NOMINEE PERMITTED</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Draggable Boarding Pass Generator */}
      <section className="lgh-container py-12 md:py-16">
        <BoardingPass />
      </section>

      {/* Deadpan Legal FAQ */}
      <section className="lgh-container pt-12 border-t border-[var(--hairline-border)]">
        <div className="font-mono-tech text-xs tracking-[0.24em] text-[#FF4522] uppercase mb-6">
          TERMS OF DEPARTURE // DEADPAN FAQ
        </div>
        <div className="border-t border-[var(--hairline-border)]">
          {SATIRE_FAQ.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div key={item.q} className="border-b border-[var(--hairline-border)]">
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : idx)}
                  aria-expanded={open}
                  className="w-full py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-anybody font-bold text-lg sm:text-xl text-[#EDEAE2]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FF4522] shrink-0 transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <p className="pb-5 font-editorial text-sm sm:text-base text-[#EDEAE2]/75 max-w-3xl leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
