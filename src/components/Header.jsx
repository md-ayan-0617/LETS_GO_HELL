import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';
import Rupee from './Rupee';

const NAV_LINKS = [
  { to: '/', code: '01', label: 'HOME', stamp: 'DUAL GATEWAY // HOME' },
  { to: '/paradise', code: '02', label: 'PARADISE', stamp: 'PARADISE LUXURY // +₹1,00,000' },
  { to: '/hell', code: '03', label: 'HELL', stamp: 'UNDERWORLD THRILL // -₹1,00,000' },
  { to: '/book', code: '04', label: 'BOOK PASS', stamp: '2-MODE BOARDING PASS' },
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const triggerTransition = useHellStore((s) => s.triggerTransition);
  const ticket = useHellStore((s) => s.ticket);

  const isLightHeader =
    location.pathname === '/paradise' ||
    (location.pathname === '/book' && ticket.realm === 'paradise');

  const handleNav = (e, to, stamp) => {
    e.preventDefault();
    setDrawerOpen(false);
    if (location.pathname === to) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    triggerTransition(stamp);
    setTimeout(() => {
      navigate(to);
      window.scrollTo(0, 0);
    }, 240);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-md transition-colors duration-300 ${
          isLightHeader
            ? 'border-[#18140E]/15 bg-[#F5F0E6]/92 text-[#18140E]'
            : 'border-[var(--hairline-border)] bg-[#09090B]/90 text-[#EDEAE2]'
        }`}
      >
        <div className="lgh-container h-16 md:h-[72px] flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={(e) => handleNav(e, '/', 'AFTERLIFE TRAVEL AGENCY')}
            data-cursor="HOME"
            className="flex items-center gap-3 group shrink-0"
          >
            <span
              className={`w-7 h-7 flex items-center justify-center transition-colors ${
                isLightHeader ? 'bg-[#18140E] text-[#C99A3E]' : 'bg-[#FF4522] text-[#09090B]'
              }`}
            >
              <Compass className="w-4 h-4" strokeWidth={2.25} />
            </span>
            <div className="flex flex-col leading-none">
              <span
                className="font-anybody font-extrabold tracking-tight text-base sm:text-lg uppercase"
                style={{ fontVariationSettings: '"wdth" 115, "wght" 800' }}
              >
                LETS GO HELL
              </span>
              <span
                className={`hidden sm:block font-mono-tech text-[10px] tracking-[0.18em] uppercase mt-0.5 ${
                  isLightHeader ? 'text-[#8A6118]' : 'text-[#C99A3E]'
                }`}
              >
                <Rupee value="+₹1,00,000 PARADISE · -₹1,00,000 HELL" />
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              const activeCol =
                item.to === '/paradise'
                  ? isLightHeader
                    ? 'text-[#8A6118]'
                    : 'text-[#C99A3E]'
                  : isLightHeader
                    ? 'text-[#18140E]'
                    : 'text-[#C8FF2E]';

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={(e) => handleNav(e, item.to, item.stamp)}
                  data-cursor="OPEN"
                  className={`font-mono-tech text-xs tracking-[0.18em] uppercase transition-colors relative py-1 ${
                    active ? activeCol : 'opacity-70 hover:opacity-100'
                  }`}
                >
                  <span
                    className={`mr-1.5 ${
                      item.to === '/paradise' ? 'text-[#C99A3E]' : 'text-[#FF4522]'
                    }`}
                  >
                    {item.code}
                  </span>
                  {item.label}
                  {active && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[2px] ${
                        item.to === '/paradise' ? 'bg-[#C99A3E]' : 'bg-[#FF4522]'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              to="/book"
              onClick={(e) => handleNav(e, '/book', `${ticket.destination.toUpperCase()} PASS`)}
              data-cursor="PASS"
              className={`h-10 px-5 font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors ${
                isLightHeader
                  ? 'bg-[#18140E] hover:bg-[#C99A3E] text-[#F5F0E6] hover:text-[#18140E]'
                  : 'bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B]'
              }`}
            >
              <Rupee value={`${ticket.destination.toUpperCase()} · ${ticket.fare} ↗`} />
            </Link>
          </div>

          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-expanded={drawerOpen}
              aria-label="Toggle navigation menu"
              className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-widest uppercase ${
                isLightHeader
                  ? 'border-[#18140E]/40 bg-[#EAE2D3] text-[#18140E]'
                  : 'border-[#FF4522]/60 bg-[#131316] text-[#EDEAE2]'
              }`}
            >
              {drawerOpen ? '[ CLOSE × ]' : '[ MENU + ]'}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-30 lg:hidden bg-[#09090B] text-[#EDEAE2] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
            style={{ minHeight: '100dvh' }}
          >
            <div className="space-y-3">
              <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#C99A3E] uppercase mb-4">
                AFTERLIFE TRANSIT // 4-PAGE DIRECTORY
              </div>
              {NAV_LINKS.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={(e) => handleNav(e, item.to, item.stamp)}
                    className={`min-h-[56px] border-b border-[var(--hairline-border)] flex items-center justify-between py-3 ${
                      active ? 'text-[#C8FF2E]' : 'text-[#EDEAE2]'
                    }`}
                  >
                    <span
                      className="font-anybody font-extrabold text-3xl uppercase tracking-tight"
                      style={{ fontVariationSettings: '"wdth" 110, "wght" 800' }}
                    >
                      {item.label}
                    </span>
                    <span className="font-mono-tech text-xs text-[#FF4522]">[{item.code}] ↗</span>
                  </Link>
                );
              })}
            </div>

            <div className="space-y-4 pt-8 border-t border-[var(--hairline-border)]">
              <div className="bg-[#131316] border border-[var(--hairline-border)] p-4">
                <div className="font-mono-tech text-[10px] text-[#C99A3E] uppercase tracking-widest">
                  ACTIVE SELECTED PASS
                </div>
                <div className="font-anybody font-bold text-lg text-[#EDEAE2] mt-1">
                  <Rupee value={`${ticket.religionLabel} → ${ticket.destination} (${ticket.fare})`} />
                </div>
              </div>

              <Link
                to="/book"
                onClick={(e) => handleNav(e, '/book', '2-MODE BOARDING PASS')}
                className="w-full min-h-[52px] bg-[#C8FF2E] text-[#09090B] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-center"
              >
                <Rupee value={`OPEN ${ticket.destination.toUpperCase()} PASS (${ticket.fare}) ↗`} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
