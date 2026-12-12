import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="relative min-h-[92svh] bg-[#09090B] flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Giant Tiled 666 / 404 Background Matrix */}
      <div
        aria-hidden="true"
        className="absolute inset-0 flex flex-col justify-center items-center opacity-[0.06] select-none pointer-events-none overflow-hidden"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="font-crisis uppercase whitespace-nowrap text-[14vw] leading-[0.88] text-[#EDEAE2]"
          >
            666 / 404 &nbsp; 666 / 404 &nbsp; 666 / 404
          </div>
        ))}
      </div>

      <div className="lgh-container relative z-10 text-center max-w-3xl space-y-6">
        <div className="inline-block px-4 py-1.5 border border-[#FF4522] text-[#FF4522] font-mono-tech text-xs tracking-[0.26em] uppercase">
          TRANSIT ERROR // SECTOR 404-666
        </div>

        <h1
          className="font-anybody font-black uppercase leading-[0.9] tracking-tight text-[#EDEAE2]"
          style={{
            fontSize: 'clamp(2.8rem, 8.5vw, 6.8rem)',
            fontVariationSettings: '"wdth" 115, "wght" 900',
          }}
        >
          WRONG GRAVE.
          <br />
          <span className="text-[#FF4522]">TURN AROUND.</span>
        </h1>

        <p className="font-mono-tech text-sm sm:text-base text-[#EDEAE2]/75 max-w-xl mx-auto">
          You missed the turn at Samsan Ke Saamne. Head back toward the lantern-lit archway of
          Khatra Mahal before your complimentary golgappas get soggy.
        </p>

        <div className="pt-4">
          <Link
            to="/"
            data-cursor="BACK"
            className="min-h-[56px] px-8 bg-[#C8FF2E] hover:bg-[#FF4522] text-[#09090B] font-mono-tech font-bold text-xs tracking-[0.2em] uppercase inline-flex items-center gap-3 transition-colors"
          >
            <span>BACK TO SAITAN GALI</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </main>
  );
}
