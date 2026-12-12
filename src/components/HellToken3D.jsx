import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function DangerousPassSlab({ explodeRef, pointerRef, dragRotRef }) {
  const rootRef = useRef(null);
  const armorFrameRef = useRef(null);
  const obsidianCoreRef = useRef(null);
  const reliefBackRef = useRef(null);
  const emberCursorLightRef = useRef(null);

  useEffect(() => {
    const r = rootRef.current;
    return () => {
      if (!r) return;
      r.traverse((child) => {
        if (child.geometry) child.geometry.dispose();
        if (child.material) {
          if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
          else child.material.dispose();
        }
      });
    };
  }, []);

  useFrame((state, delta) => {
    const explode = explodeRef.current;
    const ptr = pointerRef.current;
    const drag = dragRotRef.current;

    drag.vx *= 0.92;
    drag.vy *= 0.92;
    drag.rx += drag.vy;
    drag.vy = drag.vy;
    drag.ry += drag.vx + (drag.active ? 0 : delta * 0.34);

    if (rootRef.current) {
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        drag.rx + ptr.y * 0.3,
        0.12
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        drag.ry + ptr.x * 0.52,
        0.12
      );
    }

    // Exploded strata separation along Z on scroll
    if (armorFrameRef.current && obsidianCoreRef.current && reliefBackRef.current) {
      armorFrameRef.current.position.z = THREE.MathUtils.lerp(
        armorFrameRef.current.position.z,
        explode * 0.95,
        0.14
      );
      obsidianCoreRef.current.position.z = THREE.MathUtils.lerp(
        obsidianCoreRef.current.position.z,
        0,
        0.14
      );
      reliefBackRef.current.position.z = THREE.MathUtils.lerp(
        reliefBackRef.current.position.z,
        -explode * 0.95,
        0.14
      );
    }

    // Flickering cursor-reactive magma light
    if (emberCursorLightRef.current) {
      const flicker = 24 + Math.sin(state.clock.elapsedTime * 16) * 4 + Math.cos(state.clock.elapsedTime * 23) * 2.5;
      emberCursorLightRef.current.intensity = flicker;
      emberCursorLightRef.current.position.x = THREE.MathUtils.lerp(
        emberCursorLightRef.current.position.x,
        ptr.x * 4.2,
        0.14
      );
      emberCursorLightRef.current.position.y = THREE.MathUtils.lerp(
        emberCursorLightRef.current.position.y,
        ptr.y * 3.2 + 0.6,
        0.14
      );
    }
  });

  // Serrated edge tooth positions along top/bottom of forged steel armor frame
  const teethX = [-1.45, -1.05, -0.65, -0.25, 0.25, 0.65, 1.05, 1.45];

  return (
    <>
      <ambientLight intensity={0.28} />
      <pointLight
        ref={emberCursorLightRef}
        position={[1.5, 1.2, 4.2]}
        intensity={26}
        color="#FF2A00"
        distance={14}
      />
      <pointLight position={[-3.8, 2.5, -2.5]} intensity={18} color="#FF4522" distance={14} />
      <pointLight position={[3.8, -2.2, 2.5]} intensity={12} color="#E5A93C" distance={12} />
      <directionalLight position={[0, 4, 3]} intensity={1.15} color="#EDEAE2" />

      <group ref={rootRef}>
        {/* LAYER 1 (FRONT): BLACKENED STEEL SERRATED FRAME + ENGRAVED SKULL/CROWN/FLAME EMBLEM */}
        <group ref={armorFrameRef}>
          {/* Heavy top & bottom armor rails */}
          <mesh position={[0, 1.04, 0.14]}>
            <boxGeometry args={[3.55, 0.16, 0.16]} />
            <meshStandardMaterial color="#18181D" metalness={0.94} roughness={0.25} />
          </mesh>
          <mesh position={[0, -1.04, 0.14]}>
            <boxGeometry args={[3.55, 0.16, 0.16]} />
            <meshStandardMaterial color="#18181D" metalness={0.94} roughness={0.25} />
          </mesh>
          {/* Left & right beveled pillar bars */}
          <mesh position={[-1.70, 0, 0.14]}>
            <boxGeometry args={[0.16, 2.24, 0.18]} />
            <meshStandardMaterial color="#18181D" metalness={0.94} roughness={0.22} />
          </mesh>
          <mesh position={[1.70, 0, 0.14]}>
            <boxGeometry args={[0.16, 2.24, 0.18]} />
            <meshStandardMaterial color="#18181D" metalness={0.94} roughness={0.22} />
          </mesh>

          {/* Serrated metallic fangs along top and bottom rails */}
          {teethX.map((tx, idx) => (
            <group key={idx}>
              <mesh position={[tx, 1.18, 0.14]} rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.14, 0.14, 0.12]} />
                <meshStandardMaterial color="#2C2D35" metalness={0.96} roughness={0.2} />
              </mesh>
              <mesh position={[tx, -1.18, 0.14]} rotation={[0, 0, Math.PI / 4]}>
                <boxGeometry args={[0.14, 0.14, 0.12]} />
                <meshStandardMaterial color="#2C2D35" metalness={0.96} roughness={0.2} />
              </mesh>
            </group>
          ))}

          {/* Engraved Horned Emblem / Flame Seal at center front */}
          <mesh position={[0, 0, 0.22]}>
            <torusGeometry args={[0.48, 0.045, 8, 6]} />
            <meshStandardMaterial color="#E5A93C" metalness={0.95} roughness={0.22} />
          </mesh>
          {/* Sharp central flame diamond + twin horns */}
          <mesh position={[0, 0.04, 0.24]} rotation={[0, 0, Math.PI / 4]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial
              color="#FF2A00"
              emissive="#FF2A00"
              emissiveIntensity={2.6}
              metalness={0.7}
              roughness={0.18}
            />
          </mesh>
          <mesh position={[-0.36, 0.34, 0.22]} rotation={[0, 0, 0.5]}>
            <coneGeometry args={[0.07, 0.36, 4]} />
            <meshStandardMaterial color="#282830" metalness={0.95} roughness={0.2} />
          </mesh>
          <mesh position={[0.36, 0.34, 0.22]} rotation={[0, 0, -0.5]}>
            <coneGeometry args={[0.07, 0.36, 4]} />
            <meshStandardMaterial color="#282830" metalness={0.95} roughness={0.2} />
          </mesh>
        </group>

        {/* LAYER 2 (MIDDLE): FORGED OBSIDIAN SLAB WITH GLOWING MOLTEN MAGMA CRACKS */}
        <group ref={obsidianCoreRef}>
          <mesh>
            <boxGeometry args={[3.32, 1.98, 0.14]} />
            <meshStandardMaterial color="#0A0A0E" metalness={0.78} roughness={0.38} />
          </mesh>

          {/* Jagged Molten Magma Fracture Seams glowing through obsidian */}
          <mesh position={[-0.68, 0.24, 0.08]} rotation={[0, 0, 0.58]}>
            <boxGeometry args={[1.45, 0.032, 0.03]} />
            <meshStandardMaterial color="#FF2A00" emissive="#FF2A00" emissiveIntensity={3.2} />
          </mesh>
          <mesh position={[0.58, -0.22, 0.08]} rotation={[0, 0, -0.46]}>
            <boxGeometry args={[1.55, 0.03, 0.03]} />
            <meshStandardMaterial color="#FF4522" emissive="#FF2A00" emissiveIntensity={3.0} />
          </mesh>
          <mesh position={[0.08, 0.42, 0.08]} rotation={[0, 0, -0.82]}>
            <boxGeometry args={[0.92, 0.025, 0.03]} />
            <meshStandardMaterial color="#FF6A00" emissive="#FF2A00" emissiveIntensity={2.8} />
          </mesh>
          <mesh position={[-0.25, -0.46, 0.08]} rotation={[0, 0, 0.24]}>
            <boxGeometry args={[1.15, 0.026, 0.03]} />
            <meshStandardMaterial color="#FF2A00" emissive="#FF2A00" emissiveIntensity={2.8} />
          </mesh>
        </group>

        {/* LAYER 3 (REAR): INTERNAL GLOWING MOLTEN CORE & -₹1,00,000 METALLIC RELIEF PLATE */}
        <group ref={reliefBackRef}>
          {/* Internal glowing magma chamber revealed on scroll split */}
          <mesh position={[0, 0, 0.04]}>
            <boxGeometry args={[2.85, 1.55, 0.06]} />
            <meshStandardMaterial
              color="#FF2A00"
              emissive="#FF2A00"
              emissiveIntensity={2.2}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
          {/* Metallic backing vault plate with gold relief bars representing -₹1,00,000 payout */}
          <mesh position={[0, 0, -0.08]}>
            <boxGeometry args={[3.22, 1.88, 0.12]} />
            <meshStandardMaterial color="#1A1512" metalness={0.92} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0, -0.15]}>
            <boxGeometry args={[2.6, 0.42, 0.05]} />
            <meshStandardMaterial color="#E5A93C" metalness={0.96} roughness={0.18} />
          </mesh>
        </group>
      </group>
    </>
  );
}

function StaticDangerousFallback() {
  return (
    <div className="w-full h-[380px] flex items-center justify-center bg-[#09090B] border border-[#FF2A00]/45 relative overflow-hidden p-6">
      <div className="relative w-full max-w-md h-56 border-2 border-[#FF2A00] bg-[#111115] shadow-[0_0_60px_rgba(255,42,0,0.35)] flex flex-col items-center justify-center p-6">
        <span className="font-mono-tech text-[10px] tracking-[0.25em] text-[#E5A93C]">
          FORGED OBSIDIAN // BLACKENED STEEL
        </span>
        <span className="font-crisis text-3xl sm:text-4xl text-[#FF2A00] mt-2">HELL PASS</span>
        <span className="font-mono-tech text-sm font-bold text-[#C8FF2E] mt-2">
          -<span className="font-rupee">₹</span>1,00,000 ARRIVAL RELIEF
        </span>
      </div>
    </div>
  );
}

export default function HellToken3D() {
  const sectionRef = useRef(null);
  const explodeRef = useRef(0.12);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRotRef = useRef({ rx: 0.16, ry: -0.28, vx: 0, vy: 0, active: false });
  const [explodePct, setExplodePct] = useState(12);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          const wave = Math.sin(self.progress * Math.PI);
          explodeRef.current = wave;
          setExplodePct(Math.round(wave * 100));
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current = { x: nx, y: ny };

    if (dragRotRef.current.active) {
      dragRotRef.current.vx = (e.movementX || 0) * 0.012;
      dragRotRef.current.vy = (e.movementY || 0) * 0.012;
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#09090B] py-20 md:py-28 border-t border-[var(--hairline-border)] overflow-hidden"
    >
      <div className="lgh-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#FF2A00] uppercase">
              FORGED OBSIDIAN SPECIMEN // SOVEREIGN SLAB
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl text-[#EDEAE2] tracking-tight"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              THE 3D HELL PASS SLAB.
            </h2>
            <p className="font-editorial text-[#EDEAE2]/78 text-base leading-relaxed">
              Blackened-steel serrated armor, fractured obsidian with glowing{' '}
              <span className="text-[#FF2A00] font-semibold">magma fissures</span>, and an
              internal metallic{' '}
              <span className="text-[#C8FF2E] font-bold">
                -<span className="font-rupee">₹</span>1,00,000
              </span>{' '}
              vault plate revealed as you scroll.
            </p>

            <div className="space-y-3 pt-2 border-t border-[var(--hairline-border)] font-mono-tech text-xs">
              <div className="flex justify-between py-2 border-b border-[var(--hairline-border)]">
                <span className="text-[#EDEAE2]/55">01 // ARMOR</span>
                <span className="text-[#EDEAE2]">SERRATED BLACKENED STEEL</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--hairline-border)]">
                <span className="text-[#EDEAE2]/55">02 // CORE</span>
                <span className="text-[#FF2A00]">FRACTURED OBSIDIAN + MAGMA</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--hairline-border)]">
                <span className="text-[#EDEAE2]/55">03 // VAULT PLATE</span>
                <span className="text-[#C8FF2E]">
                  -<span className="font-rupee">₹</span>1,00,000 TO -
                  <span className="font-rupee">₹</span>1,50,000 RELIEF
                </span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-[#EDEAE2]/55">SCROLL SPLIT</span>
                <span className="text-[#E5A93C] tabular-nums">{explodePct}% SEPARATION</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div
              data-cursor="DRAG"
              onPointerMove={handlePointerMove}
              onPointerDown={() => {
                dragRotRef.current.active = true;
              }}
              onPointerUp={() => {
                dragRotRef.current.active = false;
              }}
              onPointerLeave={() => {
                dragRotRef.current.active = false;
              }}
              className="relative w-full h-[380px] sm:h-[460px] border border-[#FF2A00]/45 bg-[#0A0A0E] overflow-hidden touch-pan-y select-none shadow-[0_0_80px_rgba(255,42,0,0.12)]"
            >
              <div className="absolute top-4 left-4 z-10 font-mono-tech text-[10px] tracking-[0.2em] text-[#FF4522] uppercase pointer-events-none">
                DRAG TO ROTATE SLAB // CURSOR MAGMA LIGHT // SCROLL TO SPLIT
              </div>
              {reducedMotion ? (
                <StaticDangerousFallback />
              ) : (
                <WebGLErrorBoundary fallback={<StaticDangerousFallback />}>
                  <Suspense fallback={<StaticDangerousFallback />}>
                    <Canvas
                      dpr={[1, 2]}
                      camera={{ position: [0, 0, 5.4], fov: 42 }}
                      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                    >
                      <DangerousPassSlab
                        explodeRef={explodeRef}
                        pointerRef={pointerRef}
                        dragRotRef={dragRotRef}
                      />
                    </Canvas>
                  </Suspense>
                </WebGLErrorBoundary>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
