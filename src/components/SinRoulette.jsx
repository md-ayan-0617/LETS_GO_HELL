import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX, RotateCw, Lock, ArrowUpRight } from 'lucide-react';
import { SIN_ROULETTE_SLICES } from '../data/hellData';
import { useHellStore } from '../store/useHellStore';

export default function SinRoulette() {
  const canvasRef = useRef(null);
  const rotationRef = useRef(0);
  const animRef = useRef(null);
  const audioCtxRef = useRef(null);
  const navigate = useNavigate();

  const audioMuted = useHellStore((s) => s.audioMuted);
  const toggleAudioMuted = useHellStore((s) => s.toggleAudioMuted);
  const lockedFate = useHellStore((s) => s.lockedFate);
  const setLockedFate = useHellStore((s) => s.setLockedFate);

  const [spinning, setSpinning] = useState(false);
  const [selectedSlice, setSelectedSlice] = useState(
    SIN_ROULETTE_SLICES.find((s) => s.id === lockedFate?.id) || SIN_ROULETTE_SLICES[0]
  );
  const [justLocked, setJustLocked] = useState(false);

  const getAudioCtx = useCallback(() => {
    if (audioMuted) return null;
    if (!audioCtxRef.current && typeof window !== 'undefined') {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtxRef.current = new Ctx();
    }
    if (audioCtxRef.current?.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, [audioMuted]);

  const playTick = useCallback(
    (pitch = 680) => {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(pitch, now);
      osc.frequency.exponentialRampToValueAtTime(160, now + 0.035);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.045);
    },
    [getAudioCtx]
  );

  const playWinChime = useCallback(() => {
    const ctx = getAudioCtx();
    if (!ctx) return;
    [440, 554.37, 659.25, 880].forEach((freq, i) => {
      const now = ctx.currentTime + i * 0.055;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    });
  }, [getAudioCtx]);

  const drawWheel = useCallback((angleRad) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const size = canvas.width;
    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.44;
    const count = SIN_ROULETTE_SLICES.length;
    const arc = (Math.PI * 2) / count;

    ctx.clearRect(0, 0, size, size);

    // Outer technical ring
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 18, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(237, 234, 226, 0.2)';
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let t = 0; t < 36; t++) {
      const ta = (t / 36) * Math.PI * 2 + angleRad;
      const r1 = radius + 10;
      const r2 = radius + (t % 3 === 0 ? 18 : 13);
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ta) * r1, cy + Math.sin(ta) * r1);
      ctx.lineTo(cx + Math.cos(ta) * r2, cy + Math.sin(ta) * r2);
      ctx.strokeStyle = t % 3 === 0 ? '#FF4522' : 'rgba(237, 234, 226, 0.25)';
      ctx.lineWidth = t % 3 === 0 ? 2 : 1;
      ctx.stroke();
    }

    // Draw slices starting from -PI/2 (top pointer = 0 offset)
    SIN_ROULETTE_SLICES.forEach((slice, i) => {
      const start = angleRad + i * arc - Math.PI / 2;
      const end = start + arc;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, radius, start, end);
      ctx.closePath();
      ctx.fillStyle = slice.color;
      ctx.fill();
      ctx.strokeStyle = 'rgba(237, 234, 226, 0.22)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Accent rim bar
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 6, start + 0.03, end - 0.03);
      ctx.strokeStyle = slice.accent;
      ctx.lineWidth = 5;
      ctx.stroke();

      // Label inside slice
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + arc / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#EDEAE2';
      ctx.font = `700 ${Math.round(size * 0.031)}px "Space Mono", "Noto Sans", sans-serif`;
      ctx.fillText(slice.shortLabel, radius - 26, 6);
      ctx.fillStyle = slice.accent;
      ctx.font = `700 ${Math.round(size * 0.021)}px "Space Mono", "Noto Sans", sans-serif`;
      ctx.fillText(slice.code, radius - 26, -14);
      ctx.restore();
    });

    // Center brass/obsidian hub
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = '#09090B';
    ctx.fill();
    ctx.strokeStyle = '#E5A93C';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#E5A93C';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.round(size * 0.026)}px "Space Mono", "Noto Sans", sans-serif`;
    ctx.fillText('666', cx, cy);
    ctx.restore();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const displaySize = Math.min(480, window.innerWidth - 48);
    canvas.width = displaySize * dpr;
    canvas.height = displaySize * dpr;
    canvas.style.width = `${displaySize}px`;
    canvas.style.height = `${displaySize}px`;
    drawWheel(rotationRef.current);

    const onResize = () => {
      const nextSize = Math.min(480, window.innerWidth - 48);
      canvas.width = nextSize * dpr;
      canvas.height = nextSize * dpr;
      canvas.style.width = `${nextSize}px`;
      canvas.style.height = `${nextSize}px`;
      drawWheel(rotationRef.current);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [drawWheel]);

  const fireEmberConfetti = () => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    confetti({
      particleCount: 65,
      spread: 72,
      origin: { y: 0.62 },
      colors: ['#FF4522', '#E5A93C', '#C8FF2E', '#EDEAE2'],
    });
  };

  const spinWheel = () => {
    if (spinning) return;
    setJustLocked(false);

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = SIN_ROULETTE_SLICES.length;
    const arc = (Math.PI * 2) / count;
    const winIdx = Math.floor(Math.random() * count);
    const winner = SIN_ROULETTE_SLICES[winIdx];

    if (prefersReduced) {
      rotationRef.current = -(winIdx * arc + arc / 2);
      drawWheel(rotationRef.current);
      setSelectedSlice(winner);
      return;
    }

    setSpinning(true);
    const startAngle = rotationRef.current;
    // Target angle aligns slice center to 0 rad (top pointer)
    const desiredMod = (Math.PI * 2 - (winIdx * arc + arc / 2) + Math.PI * 2) % (Math.PI * 2);
    const currentMod = ((startAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    let deltaMod = desiredMod - currentMod;
    if (deltaMod <= 0) deltaMod += Math.PI * 2;

    const jitter = (Math.random() - 0.5) * arc * 0.55;
    const extraTurns = (5 + Math.floor(Math.random() * 2)) * Math.PI * 2;
    const totalDelta = extraTurns + deltaMod + jitter;
    const duration = 3800;
    const t0 = performance.now();
    let lastSpoke = Math.floor(startAngle / arc);

    const frame = (now) => {
      const elapsed = now - t0;
      const p = Math.min(1, elapsed / duration);
      // Smooth quintic deceleration
      const eased = 1 - Math.pow(1 - p, 4);
      const current = startAngle + totalDelta * eased;
      rotationRef.current = current;
      drawWheel(current);

      const spoke = Math.floor(current / (arc / 2));
      if (spoke !== lastSpoke) {
        lastSpoke = spoke;
        playTick(540 + (1 - p) * 320);
      }

      if (p < 1) {
        animRef.current = requestAnimationFrame(frame);
      } else {
        setSpinning(false);
        setSelectedSlice(winner);
        playWinChime();
        fireEmberConfetti();
      }
    };

    animRef.current = requestAnimationFrame(frame);
  };

  const handleLockFate = () => {
    setLockedFate(selectedSlice);
    setJustLocked(true);
    fireEmberConfetti();
  };

  return (
    <section className="relative bg-[#09090B] py-20 md:py-28 border-t border-[var(--hairline-border)] overflow-hidden">
      <div className="lgh-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] uppercase">
              SIN ROULETTE // UNDERWORLD BONUS ENGINE
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl text-[#EDEAE2] tracking-tight mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              SPIN THE SIN WHEEL.
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleAudioMuted}
            data-cursor={audioMuted ? 'UNMUTE' : 'MUTE'}
            className="self-start md:self-auto min-h-[44px] px-4 border border-[var(--hairline-border)] bg-[#131316] hover:border-[#C8FF2E] font-mono-tech text-xs tracking-widest uppercase flex items-center gap-2 transition-colors"
          >
            {audioMuted ? (
              <VolumeX className="w-4 h-4 text-[#EDEAE2]/60" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#C8FF2E]" />
            )}
            <span>{audioMuted ? 'WHEEL AUDIO: MUTED' : 'WHEEL AUDIO: SYNTH ON'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Wheel Stage */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            {/* Fixed Top Brass Pointer */}
            <div
              aria-hidden="true"
              className="w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[26px] border-t-[#C8FF2E] -mb-3 z-10 drop-shadow-[0_4px_12px_rgba(200,255,46,0.45)]"
            />
            <div
              data-cursor="SPIN"
              onClick={spinWheel}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  spinWheel();
                }
              }}
              aria-label="Spin the Underworld Sin Wheel"
              className="relative p-3 rounded-full border border-[var(--hairline-border)] bg-[#131316]/80 shadow-[0_0_80px_rgba(255,69,34,0.12)]"
            >
              <canvas ref={canvasRef} className="block rounded-full select-none" />
            </div>

            <button
              type="button"
              disabled={spinning}
              onClick={spinWheel}
              data-cursor="SPIN"
              className="mt-6 min-h-[52px] px-8 bg-[#FF4522] hover:bg-[#C8FF2E] disabled:opacity-50 text-[#09090B] font-mono-tech font-bold text-xs tracking-[0.2em] uppercase flex items-center gap-3 transition-colors"
            >
              <RotateCw className={`w-4 h-4 ${spinning ? 'animate-spin' : ''}`} />
              <span>{spinning ? 'CALIBRATING YOUR DOOM...' : 'SPIN FATE ROULETTE'}</span>
            </button>
          </div>

          {/* Selected Fate Dossier */}
          <div className="lg:col-span-6">
            <div className="border border-[var(--hairline-border)] bg-[#131316] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline-border)] pb-4">
                <span className="font-mono-tech text-xs tracking-widest text-[#E5A93C] uppercase">
                  ASSIGNED SIN PACKAGE // {selectedSlice.code}
                </span>
                <span className="px-2.5 py-1 bg-[#C8FF2E] text-[#09090B] font-mono-tech font-bold text-xs">
                  {selectedSlice.bonus} CASHBACK
                </span>
              </div>

              <div>
                <h3
                  className="font-anybody font-black uppercase text-3xl sm:text-4xl text-[#EDEAE2] tracking-tight"
                  style={{ fontVariationSettings: '"wdth" 115, "wght" 900' }}
                >
                  {selectedSlice.label}
                </h3>
                <p className="font-editorial text-[#EDEAE2]/80 text-base sm:text-lg leading-relaxed mt-3">
                  {selectedSlice.perk}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono-tech text-xs">
                <div className="border border-[var(--hairline-border)] p-3.5 bg-[#09090B]">
                  <div className="text-[#EDEAE2]/50 text-[10px]">RECOMMENDED WING</div>
                  <div className="text-[#EDEAE2] font-bold mt-1 uppercase">{selectedSlice.wing}</div>
                </div>
                <div className="border border-[var(--hairline-border)] p-3.5 bg-[#09090B]">
                  <div className="text-[#EDEAE2]/50 text-[10px]">RECIPIENT CLEARANCE</div>
                  <div className="text-[#FF4522] font-bold mt-1">DEPARTED ONLY (NO NOMINEES)</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleLockFate}
                  data-cursor="LOCK"
                  className="flex-1 min-h-[52px] px-5 bg-[#EDEAE2] hover:bg-[#C8FF2E] text-[#09090B] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  <span>
                    {justLocked ? 'FATE LOCKED TO PASS ✓' : 'LOCK THIS FATE INTO MY PASS'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setLockedFate(selectedSlice);
                    navigate('/book');
                    window.scrollTo(0, 0);
                  }}
                  data-cursor="-₹1L"
                  className="min-h-[52px] px-5 border border-[#C8FF2E] text-[#C8FF2E] hover:bg-[#C8FF2E] hover:text-[#09090B] font-mono-tech font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <span>PRINT PASS</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
