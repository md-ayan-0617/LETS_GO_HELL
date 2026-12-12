import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Rupee from './Rupee';

export default function Preloader({ onComplete }) {
  const [percent, setPercent] = useState(0);
  const [done, setDone] = useState(false);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPercent(100);
      setDone(true);
      onComplete?.();
      return;
    }

    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete?.();
      },
    });

    tl.to(obj, {
      val: 100,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        const v = Math.round(obj.val);
        setPercent(v);
        if (labelRef.current) {
          const wdth = 65 + (v / 100) * 75;
          labelRef.current.style.fontVariationSettings = `"wdth" ${wdth}, "wght" 800`;
        }
      },
    })
      .to(topRef.current, { yPercent: -102, duration: 0.32, ease: 'power3.inOut' }, 0.45)
      .to(bottomRef.current, { yPercent: 102, duration: 0.32, ease: 'power3.inOut' }, 0.45);

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none select-none overflow-hidden"
    >
      <div
        ref={topRef}
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#09090B] border-b-2 border-[#C99A3E] flex flex-col justify-end pb-4 px-6 md:px-12"
        style={{
          clipPath:
            'polygon(0 0, 100% 0, 100% 96%, 92% 100%, 84% 94%, 76% 100%, 67% 95%, 58% 100%, 49% 94%, 40% 100%, 31% 95%, 21% 100%, 11% 94%, 0 100%)',
        }}
      >
        <div className="flex items-end justify-between gap-4 max-w-[1440px] w-full mx-auto">
          <div
            ref={labelRef}
            className="font-anybody uppercase tracking-tight text-xl sm:text-3xl md:text-5xl text-[#F5F0E6]"
            style={{ fontVariationSettings: '"wdth" 65, "wght" 800' }}
          >
            CALIBRATING AFTERLIFE PASSES...
          </div>
          <div className="font-mono-tech text-2xl sm:text-4xl text-[#C8FF2E] tabular-nums">
            {String(percent).padStart(3, '0')}%
          </div>
        </div>
      </div>

      <div
        ref={bottomRef}
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#09090B] flex flex-col justify-start pt-5 px-6 md:px-12"
        style={{
          clipPath:
            'polygon(0 4%, 11% 0, 21% 6%, 31% 1%, 40% 6%, 49% 0, 58% 6%, 67% 1%, 76% 6%, 84% 0, 92% 6%, 100% 2%, 100% 100%, 0 100%)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 max-w-[1440px] w-full mx-auto font-mono-tech text-xs tracking-widest uppercase">
          <span className="text-[#C99A3E]"><Rupee value="PARADISE: PAY +₹1,00,000" /></span>
          <span className="text-[#FF4522]"><Rupee value="HELL: GET -₹1,00,000" /></span>
        </div>
      </div>
    </div>
  );
}
