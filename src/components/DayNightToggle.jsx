import { useEffect } from 'react';
import { SunMoon, Sparkles } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';
import { SITE_IMAGES, handleImageError } from '../data/siteImages';

function lerpHex(a, b, t) {
  const pa = parseInt(a.slice(1), 16);
  const pb = parseInt(b.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) + (((pb >> 16) & 255) - ((pa >> 16) & 255)) * t);
  const g = Math.round(((pa >> 8) & 255) + (((pb >> 8) & 255) - ((pa >> 8) & 255)) * t);
  const bl = Math.round((pa & 255) + ((pb & 255) - (pa & 255)) * t);
  return `#${((1 << 24) + (r << 16) + (g << 8) + bl).toString(16).slice(1)}`;
}

export default function DayNightToggle() {
  const level = useHellStore((s) => s.ambienceLevel);
  const setLevel = useHellStore((s) => s.setAmbienceLevel);
  const ratio = level / 100;

  useEffect(() => {
    const root = document.documentElement.style;
    root.setProperty('--bg', lerpHex('#0C1018', '#0A0A0C', ratio));
    root.setProperty('--surface', lerpHex('#151A26', '#161112', ratio));
    root.setProperty('--accent', lerpHex('#D4A853', '#FF4522', ratio));
    root.setProperty(
      '--glow',
      `rgba(255, ${Math.round(168 - ratio * 99)}, ${Math.round(83 - ratio * 49)}, ${0.22 + ratio * 0.24})`
    );
  }, [ratio]);

  const isMidnight = level >= 50;

  return (
    <section
      className="relative py-20 md:py-28 border-t border-[var(--hairline-border)] transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="lgh-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10">
          <div>
            <div
              className="font-mono-tech text-xs tracking-[0.25em] uppercase flex items-center gap-2"
              style={{ color: 'var(--accent)' }}
            >
              <SunMoon className="w-4 h-4" />
              <span>AMBIENCE DIMMER // UNDERWORLD TOUR</span>
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              SAITAN GALI TO LOUNGE.
            </h2>
          </div>

          <div className="font-mono-tech text-xs text-[#EDEAE2]/70 uppercase">
            SLIDE: DUSK SUNSET TERRACE ↔ LEVEL -666 BASALT LOUNGE
          </div>
        </div>

        <div className="relative border border-[var(--hairline-border)] bg-[#0A0A0C] overflow-hidden">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <img
              src={SITE_IMAGES.hellSamsanSunset.src}
              alt={SITE_IMAGES.hellSamsanSunset.alt}
              onError={handleImageError('SAMSAN-VIEW SUNSET', 'underworld')}
              className="absolute inset-0 w-full h-full object-cover film-cinestill"
            />
            <img
              src={SITE_IMAGES.underworldLounge.src}
              alt={SITE_IMAGES.underworldLounge.alt}
              onError={handleImageError('UNDERWORLD LOUNGE', 'underworld')}
              className="absolute inset-0 w-full h-full object-cover film-cinestill transition-opacity duration-100"
              style={{ opacity: ratio }}
            />

            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
              <span className="px-3 py-1.5 bg-[#0A0A0C]/88 backdrop-blur-md border border-[var(--hairline-border)] font-mono-tech text-[11px] tracking-widest uppercase text-[#EDEAE2]">
                {isMidnight ? '00:00 HRS // BASALT LOUNGE' : '18:30 HRS // SAMSAN-VIEW SUNSET'}
              </span>
              <span
                className="px-3 py-1.5 bg-[#0A0A0C]/88 backdrop-blur-md border font-mono-tech text-[11px] tracking-widest uppercase flex items-center gap-1.5"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{Math.round(level)}% NIGHTFALL</span>
              </span>
            </div>
          </div>

          <div
            className="p-5 sm:p-7 border-t border-[var(--hairline-border)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <button
              type="button"
              onClick={() => setLevel(0)}
              data-cursor="SUNSET"
              className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-widest uppercase transition-colors ${
                level < 25
                  ? 'border-[#D4A853] bg-[#D4A853] text-[#0A0A0C] font-bold'
                  : 'border-[var(--hairline-border)] text-[#EDEAE2]/80 hover:border-[#D4A853]'
              }`}
            >
              SAMSAN SUNSET
            </button>

            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="ambience-dimmer" className="sr-only">
                Shift ambience from Samsan Sunset to Basalt Midnight Lounge
              </label>
              <input
                id="ambience-dimmer"
                type="range"
                min="0"
                max="100"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                data-cursor="DRAG"
                className="w-full accent-[#FF4522] h-2 bg-[#0A0A0C] cursor-pointer"
              />
              <div className="flex justify-between font-mono-tech text-[10px] tracking-widest text-[#EDEAE2]/55 uppercase">
                <span>TWILIGHT TERRACE // CHAI</span>
                <span>
                  MIDNIGHT BASALT BAR // -<span className="font-rupee">₹</span>1L OPEN TAB
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLevel(100)}
              data-cursor="LOUNGE"
              className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-widest uppercase transition-colors ${
                level >= 75
                  ? 'border-[#FF4522] bg-[#FF4522] text-[#0A0A0C] font-bold'
                  : 'border-[var(--hairline-border)] text-[#EDEAE2]/80 hover:border-[#FF4522]'
              }`}
            >
              BASALT LOUNGE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
