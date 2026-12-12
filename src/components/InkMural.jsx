import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function InkMural() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const paths = sectionRef.current.querySelectorAll('.mural-stroke');
      paths.forEach((p) => {
        const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 600;
        gsap.set(p, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'bottom 68%',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#EDEAE2] text-[#111111] py-20 md:py-28 border-t border-[#111111]/15 overflow-hidden"
    >
      <div className="lgh-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] font-bold uppercase">
              CHAPTER 04 // ARCHITECTURAL SITE MAP MURAL
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111] mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              SAITAN GALI TO PAATAAL.
            </h2>
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#111111]/70">
            SCROLL TO INK BLUEPRINT // NO SCALE MODEL EXAGGERATION
          </div>
        </div>

        {/* Full-width Scroll-Drawn Architectural SVG Mural */}
        <div className="border-2 border-[#111111] bg-[#EDEAE2] p-3 sm:p-6 shadow-[10px_10px_0_#111111]">
          <svg
            viewBox="0 0 1280 540"
            className="w-full h-auto block"
            role="img"
            aria-label="Hand-inked architectural mural showing Saitan Gali street sign on the left, Samsan silhouette across the street, and towering Khatra Mahal palace with downward lava escalator and -₹1,00,000 cashback counter"
          >
            {/* Horizon Ink Baseline */}
            <line
              className="mural-stroke"
              x1="30"
              y1="440"
              x2="1250"
              y2="440"
              stroke="#111111"
              strokeWidth="3"
            />
            <line
              className="mural-stroke"
              x1="30"
              y1="454"
              x2="1250"
              y2="454"
              stroke="#111111"
              strokeWidth="1.5"
              strokeDasharray="10 8"
            />

            {/* LEFT ZONE: SAITAN GALI SIGNPOST */}
            <g>
              <line
                className="mural-stroke"
                x1="130"
                y1="440"
                x2="130"
                y2="165"
                stroke="#111111"
                strokeWidth="4.5"
              />
              <path
                className="mural-stroke"
                d="M70 185 L220 175 L245 198 L220 220 L70 212 Z"
                fill="none"
                stroke="#111111"
                strokeWidth="3.5"
              />
              <path
                className="mural-stroke"
                d="M110 245 L275 245 L275 280 L110 280 Z"
                fill="none"
                stroke="#FF4522"
                strokeWidth="3"
              />
              <text
                x="152"
                y="202"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
                fontSize="15"
                textAnchor="middle"
                fill="#111111"
              >
                SAITAN GALI
              </text>
              <text
                x="192"
                y="268"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
                fontSize="13"
                textAnchor="middle"
                fill="#FF4522"
              >
                SECTOR 666 →
              </text>
              {/* Heritage Lantern */}
              <path
                className="mural-stroke"
                d="M130 165 Q130 130 170 130 L170 148 M158 148 L182 148 L178 176 L162 176 Z"
                fill="none"
                stroke="#FF4522"
                strokeWidth="2.5"
              />
            </g>

            {/* CENTER ZONE: SAMSAN KE SAAMNE SILHOUETTE ACROSS THE STREET */}
            <g>
              {/* Wrought iron fence & gate silhouette */}
              <path
                className="mural-stroke"
                d="M350 440 V345 M375 440 V355 M400 440 V345 M425 440 V355 M450 440 V345 M475 440 V355 M500 440 V345 M350 365 H500"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
              />
              <path
                className="mural-stroke"
                d="M395 345 Q425 295 455 345"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
              />
              {/* Cypress & Peepal trees */}
              <path
                className="mural-stroke"
                d="M540 440 V260 M540 315 Q500 280 518 245 Q540 215 562 245 Q580 280 540 315"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
              />
              <path
                className="mural-stroke"
                d="M315 440 Q295 380 315 320 Q335 380 315 440"
                fill="none"
                stroke="#111111"
                strokeWidth="2"
              />
              {/* Mist Ribbons */}
              <path
                className="mural-stroke"
                d="M310 415 Q380 398 445 415 T580 412"
                fill="none"
                stroke="#FF4522"
                strokeWidth="2"
              />
              <text
                x="430"
                y="490"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
                fontSize="13"
                textAnchor="middle"
                fill="#111111"
              >
                ACROSS STREET: SAMSAN KE SAAMNE
              </text>
            </g>

            {/* RIGHT ZONE: KHATRA MAHAL PALACE + DOWNWARD ESCALATOR + -₹1L COUNTER */}
            <g>
              {/* Palace Wings & Central Dome */}
              <path
                className="mural-stroke"
                d="M675 440 V190 H755 V125 H965 V190 H1045 V440"
                fill="none"
                stroke="#111111"
                strokeWidth="4"
              />
              {/* Minarets & Onion Domes */}
              <path
                className="mural-stroke"
                d="M700 190 V130 Q715 95 730 130 V190 M990 190 V130 Q1005 95 1020 130 V190"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
              />
              <path
                className="mural-stroke"
                d="M800 125 Q860 32 920 125 M860 72 V34"
                fill="none"
                stroke="#FF4522"
                strokeWidth="3.5"
              />
              {/* Ornate Grand Entry Arch */}
              <path
                className="mural-stroke"
                d="M795 440 V285 Q795 215 860 195 Q925 215 925 285 V440"
                fill="none"
                stroke="#FF4522"
                strokeWidth="4"
              />
              {/* Side Arches */}
              <path
                className="mural-stroke"
                d="M710 440 V315 Q735 280 760 315 V440 M960 440 V315 Q985 280 1010 315 V440"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
              />

              {/* Express Downward Lava Escalator */}
              <path
                className="mural-stroke"
                d="M845 365 L1175 515 M885 365 L1215 515 M845 365 L885 365"
                fill="none"
                stroke="#FF4522"
                strokeWidth="3.5"
              />
              <path
                className="mural-stroke"
                d="M875 385 L905 385 M925 408 L955 408 M975 431 L1005 431 M1025 454 L1055 454 M1075 477 L1105 477"
                fill="none"
                stroke="#111111"
                strokeWidth="2.5"
              />

              {/* -₹1,00,000 Cashback Settlement Booth */}
              <rect
                className="mural-stroke"
                x="1080"
                y="245"
                width="160"
                height="120"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
              />
              <rect
                className="mural-stroke"
                x="1095"
                y="265"
                width="130"
                height="44"
                fill="none"
                stroke="#FF4522"
                strokeWidth="2.5"
              />
              <text
                x="1160"
                y="293"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
                fontSize="16"
                textAnchor="middle"
                fill="#FF4522"
              >
                -₹1,00,000
              </text>
              <text
                x="1160"
                y="335"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
                fontSize="10.5"
                textAnchor="middle"
                fill="#111111"
              >
                NO NOMINEES
              </text>
              <text
                x="860"
                y="165"
                fontFamily="Anybody, sans-serif"
                fontWeight="900"
                fontSize="18"
                textAnchor="middle"
                fill="#111111"
              >
                KHATRA MAHAL
              </text>
              <text
                x="1030"
                y="505"
                fontFamily="Space Mono, monospace"
                fontWeight="700"
                fontSize="12"
                textAnchor="middle"
                fill="#FF4522"
              >
                PAATAAL EXPRESS ESCALATOR ↘
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
