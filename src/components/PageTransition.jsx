import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useHellStore } from '../store/useHellStore';

export default function PageTransition() {
  const isTransitioning = useHellStore((s) => s.isTransitioning);
  const stamp = useHellStore((s) => s.transitionStamp);
  const endTransition = useHellStore((s) => s.endTransition);
  const sheetRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (!isTransitioning || !sheetRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      endTransition();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        endTransition();
      },
    });

    tl.set(sheetRef.current, { yPercent: 100, display: 'flex' })
      .to(sheetRef.current, { yPercent: 0, duration: 0.24, ease: 'power3.inOut' })
      .fromTo(
        barRef.current,
        { yPercent: -100 },
        { yPercent: 100, duration: 0.22, ease: 'none' },
        0.16
      )
      .to(sheetRef.current, { yPercent: -100, duration: 0.24, ease: 'power3.inOut' }, 0.42);

    return () => {
      tl.kill();
    };
  }, [isTransitioning, endTransition]);

  return (
    <div
      ref={sheetRef}
      aria-hidden="true"
      className="fixed inset-0 z-[95] hidden flex-col items-center justify-center bg-[#EDEAE2] text-[#111111] pointer-events-none select-none overflow-hidden"
    >
      <div className="scanlines absolute inset-0 opacity-45" />
      <div
        ref={barRef}
        className="absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#FF4522]/45 to-transparent pointer-events-none"
      />
      <div className="relative z-10 border-4 border-[#111111] px-6 py-4 bg-[#EDEAE2] -rotate-2 shadow-[8px_8px_0_#FF4522]">
        <div className="font-mono-tech text-xs tracking-[0.28em] uppercase text-[#FF4522] font-bold">
          PHOTOCOPY TRANSIT DISPATCH
        </div>
        <div className="font-anybody font-black text-2xl sm:text-4xl tracking-tight uppercase mt-1">
          {stamp}
        </div>
      </div>
    </div>
  );
}
