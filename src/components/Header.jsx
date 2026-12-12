import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, Compass } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';

const NAV_LINKS = [
  { to: '/', code: '01', label: 'SPLIT TERMINAL', stamp: 'PARADISE +₹1L ↔ HELL -₹1L' },
  { to: '/realms', code: '02', label: 'FAITHS & STOPS', stamp: '3 RELIGIONS // ROUTE MAP' },
  { to: '/book', code: '03', label: 'PASS DESK', stamp: 'PRE-BOOK BOARDING PASS' },
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const audioMuted = useHellStore((s) => s.audioMuted);
  const toggleAudioMuted = useHellStore((s) => s.toggleAudioMuted);
  const triggerTransition = useHellStore((s) => s.triggerTransition);
  const ticket = useHellStore((s) => s.ticket);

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
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-[var(--hairline-border)] bg-[#0A0A0C]/90 backdrop-blur-md">
        <div className="lgh-container h-16 md:h-[72px] flex items-center justify-between gap-4">
          <Link
            to="/"
            onClick={(e) => handleNav(e, '/', 'TWO-WAY AFTERLIFE TERMINAL')}
            data-cursor="ENTER"
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="w-7 h-7 bg-[#FF4522] text-[#0A0A0C] flex items-center justify-center group-hover:bg-[#D4A853] transition-colors">
              <Compass className="w-4 h-4" strokeWidth={2.25} />
            </span>
            <div className="flex flex-col leading-none">
              <span
                className="font-anybody font-extrabold tracking-tight text-base sm:text-lg text-[#EDEAE2] uppercase"
                style={{ fontVariationSettings: '"wdth" 115, "wght" 800' }}
              >
                LETS GO HELL
              </span>
              <span className="hidden sm:block font-mono-tech text-[10px] tracking-[0.2em] text-[#D4A853] uppercase mt-0.5">
                +₹1,00,000 PARADISE ↔ -₹1,00,000 HELL
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={(e) => handleNav(e, item.to, item.stamp)}
                  data-cursor="OPEN"
                  className={`font-mono-tech text-xs tracking-[0.18em] uppercase transition-colors relative py-1 ${
                    active ? 'text-[#C8FF2E]' : 'text-[#EDEAE2]/75 hover:text-[#EDEAE2]'
                  }`}
                >
                  <span className="text-[#FF4522] mr-1.5">{item.code}</span>
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C8FF2E]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleAudioMuted}
              data-cursor={audioMuted ? 'UNMUTE' : 'MUTE'}
              aria-label={audioMuted ? 'Enable synthesized sound effects' : 'Mute sound effects'}
              className="h-10 px-3 border border-[var(--hairline-border)] bg-[#131316] hover:border-[#D4A853] text-[#EDEAE2]/85 font-mono-tech text-[11px] tracking-widest uppercase flex items-center gap-2 transition-colors"
            >
              {audioMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[#EDEAE2]/60" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[#C8FF2E]" />
              )}
              <span>{audioMuted ? 'SFX OFF' : 'SFX ON'}</span>
            </button>

            <Link
              to="/book"
              onClick={(e) =>
                handleNav(e, '/book', `${ticket.destination.toUpperCase()} (${ticket.fare})`)
              }
              data-cursor="PASS"
              className="h-10 px-5 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center gap-2 transition-colors"
            >
              <span>
                {ticket.destination.toUpperCase()} · {ticket.fare} ↗
              </span>
            </Link>
          </div>

          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setDrawerOpen((o) => !o)}
              aria-expanded={drawerOpen}
              aria-label="Toggle navigation menu"
              className="min-h-[44px] px-4 border border-[#FF4522]/60 bg-[#131316] text-[#EDEAE2] font-mono-tech text-xs tracking-widest uppercase"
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
            className="fixed inset-0 z-30 lg:hidden bg-[#0A0A0C] pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
            style={{ minHeight: '100dvh' }}
          >
            <div className="space-y-3">
              <div className="font-mono-tech text-[11px] tracking-[0.22em] text-[#D4A853] uppercase mb-4">
                2-WAY AFTERLIFE TRANSIT // MENU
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
                <div className="font-mono-tech text-[10px] text-[#D4A853] uppercase tracking-widest">
                  ACTIVE PRE-BOOKING
                </div>
                <div className="font-anybody font-bold text-lg text-[#EDEAE2] mt-1">
                  {ticket.religionLabel} → {ticket.destination} ({ticket.fare})
                </div>
              </div>

              <button
                type="button"
                onClick={toggleAudioMuted}
                className="w-full min-h-[48px] px-4 border border-[var(--hairline-border)] bg-[#131316] text-[#EDEAE2] font-mono-tech text-xs tracking-widest uppercase flex items-center justify-between"
              >
                <span>SIN WHEEL AUDIO FX</span>
                <span className={audioMuted ? 'text-[#EDEAE2]/50' : 'text-[#C8FF2E]'}>
                  {audioMuted ? 'MUTED' : 'ACTIVE'}
                </span>
              </button>

              <Link
                to="/book"
                onClick={(e) => handleNav(e, '/book', 'OPEN BOARDING PASS')}
                className="w-full min-h-[52px] bg-[#C8FF2E] text-[#0A0A0C] font-mono-tech font-bold text-xs tracking-widest uppercase flex items-center justify-center"
              >
                OPEN {ticket.destination.toUpperCase()} PASS ({ticket.fare}) ↗
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
