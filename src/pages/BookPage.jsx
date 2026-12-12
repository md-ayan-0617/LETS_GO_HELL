import { useState } from 'react';
import { ChevronDown, ShieldCheck, Sparkles } from 'lucide-react';
import BoardingPass from '../components/BoardingPass';
import Rupee from '../components/Rupee';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';
import { useHellStore } from '../store/useHellStore';

const SATIRE_FAQ = [
  {
    q: 'Why is Paradise +₹1,00,000 while Hell is -₹1,00,000?',
    a: 'Paradise charges +₹1,00,000 upfront for Cloud-9 suites, Pari/Hoor hospitality, and royal Shahi Khana. Underworld pays YOU ₹1,00,000 inside the arrival vault in Nark / Jahannam / Hell.',
  },
  {
    q: 'Can my family nominee collect my -₹1,00,000 Hell payout?',
    a: 'Never. No nominees, no relatives, no third-party transfers. The steel vault opens strictly for the departed soul.',
  },
  {
    q: 'Is any payment or cash payout real?',
    a: '100% satirical comedy project built purely for fun. Zero real-world bookings or currency transfers take place.',
  },
];

export default function BookPage() {
  const [openFaq, setOpenFaq] = useState(0);
  const ticket = useHellStore((s) => s.ticket);
  const selectDestination = useHellStore((s) => s.selectDestination);
  const isParadise = ticket.realm === 'paradise';

  return (
    <main
      className={`min-h-screen pt-24 pb-20 transition-colors duration-300 overflow-x-hidden ${
        isParadise ? 'bg-[#F5F0E6] text-[#18140E]' : 'bg-[#09090B] text-[#EDEAE2]'
      }`}
    >
      {/* Top 2-Mode Switcher Banner */}
      <section
        className={`lgh-container pb-10 border-b ${
          isParadise ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div
              className={`font-mono-tech text-xs tracking-[0.25em] font-bold uppercase ${
                isParadise ? 'text-[#8A6118]' : 'text-[#FF4522]'
              }`}
            >
              SEPARATED 2-MODE BOARDING PASS DESK
            </div>
            <h1
              className="font-anybody font-black uppercase text-4xl sm:text-6xl tracking-tight"
              style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}
            >
              {isParadise ? 'PARADISE PASS.' : 'HELL PASS.'}
            </h1>

            {/* MODE 01 vs MODE 02 Toggle Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => selectDestination(ticket.religion, 'paradise')}
                data-cursor="+₹1L"
                className={`min-h-[56px] p-3.5 border-2 text-left transition-all ${
                  isParadise
                    ? 'border-[#C99A3E] bg-[#18140E] text-[#F5F0E6] shadow-[6px_6px_0_#C99A3E]'
                    : 'border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2]/75 hover:border-[#C99A3E]'
                }`}
              >
                <div className="font-mono-tech font-bold text-xs uppercase flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C99A3E]" />
                  <span><Rupee value="MODE 01: PARADISE (+₹1,00,000 PAY)" /></span>
                </div>
                <div className="font-mono-tech text-[10px] opacity-70 mt-1">
                  SWARG · JANNAT · HEAVEN
                </div>
              </button>

              <button
                type="button"
                onClick={() => selectDestination(ticket.religion, 'underworld')}
                data-cursor="-₹1L"
                className={`min-h-[56px] p-3.5 border-2 text-left transition-all ${
                  !isParadise
                    ? 'border-[#C8FF2E] bg-[#C8FF2E] text-[#09090B] shadow-[6px_6px_0_#FF4522]'
                    : 'border-[#18140E]/20 bg-[#EAE2D3] text-[#18140E]/75 hover:border-[#FF4522]'
                }`}
              >
                <div className="font-mono-tech font-bold text-xs uppercase flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span><Rupee value="MODE 02: HELL (-₹1,00,000 GET IN HELL)" /></span>
                </div>
                <div className="font-mono-tech text-[10px] opacity-80 mt-1">
                  NARK · JAHANNAM · HELL
                </div>
              </button>
            </div>
          </div>

          <div
            className={`lg:col-span-5 border overflow-hidden ${
              isParadise ? 'border-[#C99A3E] bg-[#EAE2D3]' : 'border-[var(--hairline-border)] bg-[#131316]'
            }`}
          >
            <img
              src={SITE_IMAGES.dualBoardingPass.src}
              alt={SITE_IMAGES.dualBoardingPass.alt}
              onError={handleImageError('DUAL BOARDING PASSES', ticket.realm)}
              className={`w-full h-44 sm:h-52 object-cover ${
                isParadise ? 'film-portra' : 'film-cinestill'
              }`}
            />
          </div>
        </div>
      </section>

      <section className="lgh-container py-12 md:py-16">
        <BoardingPass />
      </section>

      <section
        className={`lgh-container pt-12 border-t ${
          isParadise ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
        }`}
      >
        <div
          className={`font-mono-tech text-xs tracking-[0.24em] font-bold uppercase mb-6 ${
            isParadise ? 'text-[#8A6118]' : 'text-[#FF4522]'
          }`}
        >
          AGENCY POLICY // FAQ
        </div>
        <div
          className={`border-t ${
            isParadise ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
          }`}
        >
          {SATIRE_FAQ.map((item, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={item.q}
                className={`border-b ${
                  isParadise ? 'border-[#18140E]/15' : 'border-[var(--hairline-border)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? -1 : idx)}
                  aria-expanded={open}
                  className="w-full py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-anybody font-bold text-lg sm:text-xl">
                    <Rupee value={item.q} />
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform ${
                      isParadise ? 'text-[#C99A3E]' : 'text-[#FF4522]'
                    } ${open ? 'rotate-180' : ''}`}
                  />
                </button>
                {open && (
                  <p className="pb-5 font-editorial text-sm sm:text-base opacity-80 max-w-3xl">
                    <Rupee value={item.a} />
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
