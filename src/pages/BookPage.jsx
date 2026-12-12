import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import BoardingPass from '../components/BoardingPass';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';

const SATIRE_FAQ = [
  {
    q: 'Why does Paradise cost +₹1,00,000 while Hell pays -₹1,00,000?',
    a: 'Paradise charges +₹1,00,000 upfront for marble clouds, Pari/Hoor hospitality, and gourmet Shahi Khana. Underworld reverses pricing—paying you ₹1,00,000 strictly on arrival in Nark / Jahannam / Hell.',
  },
  {
    q: 'Can my family nominee collect my -₹1,00,000 Hell payout?',
    a: 'Never. No nominees, no relatives, no third-party transfers. The steel vault opens solely for the departed soul.',
  },
  {
    q: 'Is any payment or cash payout real?',
    a: '100% satirical comedy project for design & fun. No real transactions take place.',
  },
];

export default function BookPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const ticket = useHellStore((s) => s.ticket);
  const isParadise = ticket.realm === 'paradise';

  return (
    <main className="min-h-screen bg-[#0A0A0C] pt-24 pb-20">
      <section className="lgh-container pb-10 border-b border-[var(--hairline-border)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#D4A853] uppercase">
              PRE-BOOKING TERMINAL // 2-WAY PASS GENERATOR
            </div>
            <h1
              className="font-anybody font-black uppercase text-4xl sm:text-6xl text-[#EDEAE2] tracking-tight"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}
            >
              BOARDING PASS DESK.
            </h1>
            <div className="inline-flex items-center gap-3 border border-[var(--hairline-border)] bg-[#131316] px-4 py-3">
              <ShieldCheck
                className={`w-5 h-5 ${isParadise ? 'text-[#D4A853]' : 'text-[#C8FF2E]'}`}
              />
              <div className="font-mono-tech text-xs">
                <span className={isParadise ? 'text-[#D4A853] font-bold' : 'text-[#C8FF2E] font-bold'}>
                  {ticket.religionLabel} → {ticket.destination.toUpperCase()} ({ticket.fare})
                </span>
                <span className="text-[#EDEAE2]/65 ml-2">
                  · {isParadise ? 'PRE-PAID ROYAL TOUR' : 'STRICTLY NO NOMINEES'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 border border-[var(--hairline-border)] overflow-hidden bg-[#131316]">
            <img
              src={SITE_IMAGES.dualBoardingPass.src}
              alt={SITE_IMAGES.dualBoardingPass.alt}
              onError={handleImageError('DUAL BOARDING PASSES', 'underworld')}
              className="w-full h-44 sm:h-52 object-cover film-cinestill"
            />
          </div>
        </div>
      </section>

      <section className="lgh-container py-12 md:py-16">
        <BoardingPass />
      </section>

      <section className="lgh-container pt-12 border-t border-[var(--hairline-border)]">
        <div className="font-mono-tech text-xs tracking-[0.24em] text-[#FF4522] uppercase mb-6">
          AGENCY POLICY // FAQ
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
                  <p className="pb-5 font-editorial text-sm sm:text-base text-[#EDEAE2]/75 max-w-3xl">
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
