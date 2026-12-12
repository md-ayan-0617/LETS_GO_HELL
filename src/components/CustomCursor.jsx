import { useEffect, useRef, useState } from 'react';
import Rupee from './Rupee';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [isPressed, setIsPressed] = useState(false);
  const dotRef = useRef(null);
  const frameRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      const active = mq.matches && !reducedMq.matches;
      setEnabled(active);
      document.body.classList.toggle('has-custom-cursor', active);
    };

    syncEnabled();
    mq.addEventListener('change', syncEnabled);
    reducedMq.addEventListener('change', syncEnabled);

    return () => {
      mq.removeEventListener('change', syncEnabled);
      reducedMq.removeEventListener('change', syncEnabled);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let frameX = -100;
    let frameY = -100;
    let lastX = -100;
    let tilt = 0;
    let rafId = null;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      const vx = mouseX - lastX;
      lastX = mouseX;
      tilt = Math.max(-12, Math.min(12, vx * 0.75));

      const target = e.target?.closest?.('[data-cursor]');
      const nextLabel = target ? target.getAttribute('data-cursor') || '' : '';
      setCursorLabel(nextLabel);
    };

    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    const loop = () => {
      frameX += (mouseX - frameX) * 0.19;
      frameY += (mouseY - frameY) * 0.19;
      tilt *= 0.86;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
      if (frameRef.current) {
        const scale = isPressed ? 0.85 : 1;
        frameRef.current.style.transform = `translate3d(${frameX - 17}px, ${frameY - 17}px, 0) rotate(${tilt}deg) scale(${scale})`;
      }

      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled, isPressed]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[90]">
      {/* Inner 8px Inferno Ember dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 bg-[#FF4522]"
        style={{ willChange: 'transform' }}
      />
      {/* Trailing 34px rotating square frame */}
      <div
        ref={frameRef}
        className="fixed top-0 left-0 w-[34px] h-[34px] border border-[#EDEAE2]/85 flex items-center justify-center transition-[border-color] duration-150"
        style={{
          willChange: 'transform',
          borderColor: cursorLabel ? '#C8FF2E' : 'rgba(237,234,226,0.78)',
        }}
      >
        {cursorLabel && (
          <span className="absolute left-full ml-2.5 px-1.5 py-0.5 bg-[#09090B] border border-[#C8FF2E] text-[#C8FF2E] font-mono-tech text-[10px] tracking-widest uppercase whitespace-nowrap">
            <Rupee value={cursorLabel} />
          </span>
        )}
      </div>
    </div>
  );
}
