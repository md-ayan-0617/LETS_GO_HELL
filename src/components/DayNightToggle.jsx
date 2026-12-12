import { useEffect } from 'react';
import { SunMoon, Sparkles } from 'lucide-react';
import { useHellStore } from '../store/useHellStore';
import { HELL_IMAGES, handleImageError } from '../data/hellImages';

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
    root.setProperty('--bg', lerpHex('#0C101B', '#09090B', ratio));
    root.setProperty('--surface', lerpHex('#151B2E', '#161112', ratio));
    root.setProperty('--accent', lerpHex('#E5A93C', '#FF4522', ratio));
    root.setProperty('--glow', `rgba(255, ${Math.round(169 - ratio * 100)}, ${Math.round(60 - ratio * 26)}, ${0.22 + ratio * 0.24})`);
  }, [ratio]);

  const isMidnight = level >= 55;

  return (
    <section
      className="relative py-20 md:py-28 border-t border-[var(--hairline-border)] transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg)' }}
    >
      <div className="lgh-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] uppercase flex items-center gap-2" style={{ color: 'var(--accent)' }}>
              <SunMoon className="w-4 h-4" />
              <span>CHAPTER 06 // AMBIENCE DIMMER ENGINE</span>
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              DUSK TO MIDNIGHT CLUB.
            </h2>
          </div>

          <div className="font-mono-tech text-xs text-[#EDEAE2]/75 max-w-md">
            Slide the dimmer from quiet Saitan Gali dusk to full Khatra Mahal midnight party uplighting.
            Updates global site CSS lighting tokens live.
          </div>
        </div>

        {/* Synchronized Photo Frame */}
        <div className="relative border border-[var(--hairline-border)] bg-[#09090B] overflow-hidden">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            {/* Base Dusk Layer */}
            <img
              src={HELL_IMAGES.saitanDusk.src}
              alt={HELL_IMAGES.saitanDusk.alt}
              onError={handleImageError('SAITAN GALI DUSK')}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Exact Framing Midnight Crossfade Layer */}
            <img
              src={HELL_IMAGES.khatraMidnight.src}
              alt={HELL_IMAGES.khatraMidnight.alt}
              onError={handleImageError('KHATRA MAHAL MIDNIGHT')}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-75"
              style={{ opacity: ratio }}
            />

            {/* Top HUD Stamp */}
            <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
              <span className="px-3 py-1.5 bg-[#09090B]/85 backdrop-blur-md border border-[var(--hairline-border)] font-mono-tech text-[11px] tracking-widest uppercase text-[#EDEAE2]">
                {isMidnight ? '00:00 HRS // KHATRA MAHAL MIDNIGHT' : '18:45 HRS // SAITAN GALI DUSK'}
              </span>
              <span
                className="px-3 py-1.5 bg-[#09090B]/85 backdrop-blur-md border font-mono-tech text-[11px] tracking-widest uppercase flex items-center gap-1.5"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{Math.round(level)}% EMBER INTENSITY</span>
              </span>
            </div>
          </div>

          {/* Interactive Dimmer Control Strip */}
          <div
            className="p-5 sm:p-7 border-t border-[var(--hairline-border)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <button
              type="button"
              onClick={() => setLevel(0)}
              data-cursor="DUSK"
              className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-widest uppercase transition-colors ${
                level < 25
                  ? 'border-[#E5A93C] bg-[#E5A93C] text-[#09090B] font-bold'
                  : 'border-[var(--hairline-border)] text-[#EDEAE2]/80 hover:border-[#E5A93C]'
              }`}
            >
              SAITAN GALI DUSK
            </button>

            <div className="flex-1 flex flex-col gap-2">
              <label htmlFor="ambience-dimmer" className="sr-only">
                Shift ambience from Saitan Gali Dusk to Khatra Mahal Midnight
              </label>
              <input
                id="ambience-dimmer"
                type="range"
                min="0"
                max="100"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                data-cursor="DRAG"
                className="w-full accent-[#FF4522] h-2 bg-[#09090B] cursor-pointer"
              />
              <div className="flex justify-between font-mono-tech text-[10px] tracking-widest text-[#EDEAE2]/55 uppercase">
                <span>TWILIGHT LANTERNS // 2700K</span>
                <span>LAVA ROOFLIGHTS // {Math.round(90 + ratio * 48)} BPM</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLevel(100)}
              data-cursor="PARTY"
              className={`min-h-[44px] px-4 border font-mono-tech text-xs tracking-widest uppercase transition-colors ${
                level >= 75
                  ? 'border-[#FF4522] bg-[#FF4522] text-[#09090B] font-bold'
                  : 'border-[var(--hairline-border)] text-[#EDEAE2]/80 hover:border-[#FF4522]'
              }`}
            >
              KHATRA MAHAL MIDNIGHT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
