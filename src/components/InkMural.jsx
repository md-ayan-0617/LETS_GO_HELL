import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Rupee from './Rupee';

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
      className="relative bg-[#EDEAE2] text-[#111111] py-20 md:py-24 border-t border-[#111111]/15 overflow-hidden"
    >
      <div className="lgh-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF4522] font-bold uppercase">
              SEPARATED ARCHITECTURE // SCROLL ROUTE MAP
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl md:text-6xl tracking-tight text-[#111111] mt-2"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              <Rupee value="UP (+₹1L) VS DOWN (-₹1L)." />
            </h2>
          </div>
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#111111]/70">
            TWO COMPLETELY SEPARATE TRANSIT TRACKS
          </div>
        </div>

        <div className="border-2 border-[#111111] bg-[#EDEAE2] p-3 sm:p-6 shadow-[10px_10px_0_#111111]">
          <svg
            viewBox="0 0 1280 540"
            className="w-full h-auto block"
            role="img"
            aria-label="Hand-inked architectural map showing the golden ascending skyway to Paradise on the left and the descending road through Saitan Gali, Khatra Mahal, and Samsan-View Sunset on the right"
          >
            {/* Central Partition Line */}
            <line
              className="mural-stroke"
              x1="640"
              y1="40"
              x2="640"
              y2="500"
              stroke="#111111"
              strokeWidth="2"
              strokeDasharray="8 8"
            />

            {/* LEFT: GOLDEN ASCENDING SKYWAY TO PARADISE */}
            <g>
              <path
                className="mural-stroke"
                d="M70 430 H140 V385 H210 V340 H280 V295 H350 V250 H520"
                fill="none"
                stroke="#B8862D"
                strokeWidth="4"
              />
              <path
                className="mural-stroke"
                d="M295 250 V120 M345 250 V120 M450 250 V120 M500 250 V120 M275 120 H520"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
              />
              <path
                className="mural-stroke"
                d="M360 250 V185 Q397 135 435 185 V250"
                fill="none"
                stroke="#B8862D"
                strokeWidth="3.5"
              />
              <path
                className="mural-stroke"
                d="M90 290 Q150 255 210 290 T330 285 M430 410 Q495 380 560 410"
                fill="none"
                stroke="#111111"
                strokeWidth="2"
              />
              <text
                x="80"
                y="88"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="16"
                fill="#8A6118"
              >
                PARADISE // SWARG · JANNAT · HEAVEN
              </text>
              <text
                x="335"
                y="475"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="15"
                textAnchor="middle"
                fill="#111111"
              >
                PAY +₹1,00,000 · PARI &amp; SHAHI KHANA
              </text>
            </g>

            {/* RIGHT: DESCENDING ROAD PAST SAITAN GALI -> KHATRA MAHAL -> SAMSAN SUNSET */}
            <g>
              <path
                className="mural-stroke"
                d="M685 135 L840 245 L1035 335 L1215 445"
                fill="none"
                stroke="#FF4522"
                strokeWidth="4"
              />
              <path
                className="mural-stroke"
                d="M715 265 V145 M685 155 L785 150 L800 170 L785 190 L685 186 Z"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
              />
              <text
                x="742"
                y="175"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="11.5"
                textAnchor="middle"
                fill="#111111"
              >
                SAITAN GALI
              </text>

              <path
                className="mural-stroke"
                d="M845 315 V170 H890 V135 H975 V170 H1020 V315"
                fill="none"
                stroke="#111111"
                strokeWidth="3.5"
              />
              <path
                className="mural-stroke"
                d="M905 135 Q932 90 960 135 M905 315 V230 Q932 195 960 230 V315"
                fill="none"
                stroke="#FF4522"
                strokeWidth="3"
              />
              <text
                x="932"
                y="340"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="11.5"
                textAnchor="middle"
                fill="#111111"
              >
                KHATRA MAHAL
              </text>

              <path
                className="mural-stroke"
                d="M1065 250 Q1135 205 1210 250 M1075 345 H1225 V435 H1075 Z"
                fill="none"
                stroke="#111111"
                strokeWidth="3"
              />
              <circle
                className="mural-stroke"
                cx="1150"
                cy="390"
                r="26"
                fill="none"
                stroke="#FF4522"
                strokeWidth="3"
              />
              <text
                x="1142"
                y="200"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="11"
                textAnchor="middle"
                fill="#FF4522"
              >
                SAMSAN SUNSET
              </text>
              <text
                x="965"
                y="475"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="15"
                textAnchor="middle"
                fill="#FF4522"
              >
                GET -₹1,00,000 ON ARRIVAL · ZERO NOMINEES
              </text>
              <text
                x="690"
                y="88"
                fontFamily="Noto Sans, Plus Jakarta Sans, sans-serif"
                fontWeight="800"
                fontSize="16"
                fill="#FF4522"
              >
                UNDERWORLD // NARK · JAHANNAM · HELL
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
