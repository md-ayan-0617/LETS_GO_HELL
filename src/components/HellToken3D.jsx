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

function TokenLayers({ explodeRef, pointerRef, dragRotRef }) {
  const rootRef = useRef(null);
  const obsidianRef = useRef(null);
  const goldRef = useRef(null);
  const emberRef = useRef(null);
  const spotRef = useRef(null);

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

    // Subtle idle drift + user drag inertia
    drag.vx *= 0.92;
    drag.vy *= 0.92;
    drag.rx += drag.vy;
    drag.ry += drag.vx + (drag.active ? 0 : delta * 0.35);

    if (rootRef.current) {
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        drag.rx + ptr.y * 0.25,
        0.12
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        drag.ry + ptr.x * 0.45,
        0.12
      );
    }

    if (obsidianRef.current && goldRef.current && emberRef.current) {
      obsidianRef.current.position.z = THREE.MathUtils.lerp(obsidianRef.current.position.z, -explode * 0.85, 0.14);
      goldRef.current.position.z = THREE.MathUtils.lerp(goldRef.current.position.z, 0, 0.14);
      emberRef.current.position.z = THREE.MathUtils.lerp(emberRef.current.position.z, explode * 0.9, 0.14);
    }

    if (spotRef.current) {
      spotRef.current.position.x = THREE.MathUtils.lerp(spotRef.current.position.x, ptr.x * 4.2, 0.1);
      spotRef.current.position.y = THREE.MathUtils.lerp(spotRef.current.position.y, ptr.y * 3.5 + 1.5, 0.1);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight ref={spotRef} position={[2, 2, 4]} intensity={24} color="#FFD37E" distance={14} />
      <pointLight position={[-3, -2, 3]} intensity={14} color="#FF4522" distance={12} />
      <directionalLight position={[0, 4, 2]} intensity={1.6} color="#EDEAE2" />

      <group ref={rootRef}>
        {/* Layer 1: Extruded Obsidian Beveled Housing */}
        <group ref={obsidianRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.65, 1.65, 0.22, 48]} />
            <meshStandardMaterial color="#121216" metalness={0.85} roughness={0.28} />
          </mesh>
          {/* Outer notched rim studs */}
          <mesh>
            <torusGeometry args={[1.68, 0.08, 16, 48]} />
            <meshStandardMaterial color="#1D1D24" metalness={0.9} roughness={0.22} />
          </mesh>
        </group>

        {/* Layer 2: Molten Gold Khatra Mahal VIP Seal */}
        <group ref={goldRef}>
          <mesh>
            <torusGeometry args={[1.28, 0.1, 20, 48]} />
            <meshStandardMaterial color="#E5A93C" metalness={0.94} roughness={0.18} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[1.15, 1.15, 0.26, 6]} />
            <meshStandardMaterial color="#B57E20" metalness={0.88} roughness={0.24} />
          </mesh>
        </group>

        {/* Layer 3: Glowing Inferno Ember Core Emblem */}
        <group ref={emberRef}>
          <mesh>
            <torusGeometry args={[0.72, 0.06, 16, 36]} />
            <meshStandardMaterial
              color="#FF4522"
              emissive="#FF4522"
              emissiveIntensity={1.6}
              metalness={0.5}
              roughness={0.2}
            />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <octahedronGeometry args={[0.42, 0]} />
            <meshStandardMaterial
              color="#FF6538"
              emissive="#FF4522"
              emissiveIntensity={2.1}
              metalness={0.7}
              roughness={0.15}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}

function StaticFallbackToken() {
  return (
    <div className="w-full h-[360px] flex items-center justify-center bg-[#131316] border border-[var(--hairline-border)] relative overflow-hidden">
      <div className="relative w-52 h-52 rounded-full border-4 border-[#E5A93C] bg-[#09090B] shadow-[0_0_60px_rgba(255,69,34,0.35)] flex flex-col items-center justify-center">
        <div className="w-36 h-36 rounded-full border-2 border-[#FF4522] flex flex-col items-center justify-center">
          <span className="font-mono-tech text-[10px] tracking-[0.25em] text-[#E5A93C]">SECTOR 666</span>
          <span className="font-crisis text-2xl text-[#EDEAE2] mt-1">HELL</span>
          <span className="font-mono-tech text-xs text-[#C8FF2E] mt-1">
            -<span className="font-rupee">₹</span>1,00,000
          </span>
        </div>
      </div>
    </div>
  );
}

export default function HellToken3D() {
  const sectionRef = useRef(null);
  const explodeRef = useRef(0.15);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRotRef = useRef({ rx: 0.2, ry: 0.4, vx: 0, vy: 0, active: false });
  const [explodePct, setExplodePct] = useState(15);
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
          // Peak explosion mid-viewport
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
            <div className="font-mono-tech text-xs tracking-[0.25em] text-[#E5A93C] uppercase">
              UNDERWORLD SPECIMEN // 3D VIP TOKEN
            </div>
            <h2
              className="font-anybody font-black uppercase text-4xl sm:text-5xl text-[#EDEAE2] tracking-tight"
              style={{ fontVariationSettings: '"wdth" 110, "wght" 900' }}
            >
              THE HELL-PASS TOKEN.
            </h2>
            <p className="font-editorial text-[#EDEAE2]/78 text-base sm:text-lg leading-relaxed">
              Minted in matte volcanic obsidian and forged 24-karat molten brass. Drag across the
              specimen to inspect its bevels, or scroll past to split the three bonded layers apart.
            </p>

            <div className="space-y-3 pt-2 border-t border-[var(--hairline-border)] font-mono-tech text-xs">
              <div className="flex justify-between py-2 border-b border-[var(--hairline-border)]">
                <span className="text-[#EDEAE2]/55">LAYER 01 // SHELL</span>
                <span className="text-[#EDEAE2]">EXTRUDED OBSIDIAN CARRIER</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--hairline-border)]">
                <span className="text-[#EDEAE2]/55">LAYER 02 // SEAL</span>
                <span className="text-[#E5A93C]">KHATRA MAHAL HEX BRASS</span>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--hairline-border)]">
                <span className="text-[#EDEAE2]/55">LAYER 03 // CORE</span>
                <span className="text-[#FF4522]">
                  EMBER CREDIT CHIP (-<span className="font-rupee">₹</span>1L)
                </span>
              </div>
              <div className="flex justify-between pt-2">
                <span className="text-[#EDEAE2]/55">SCROLL EXPLOSION</span>
                <span className="text-[#C8FF2E] tabular-nums">{explodePct}% SEPARATION</span>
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
              className="relative w-full h-[360px] sm:h-[440px] border border-[var(--hairline-border)] bg-[#111114] overflow-hidden touch-pan-y select-none"
            >
              <div className="absolute top-4 left-4 z-10 font-mono-tech text-[10px] tracking-[0.2em] text-[#EDEAE2]/65 uppercase pointer-events-none">
                DRAG TO ROTATE // SCROLL TO EXPLODE LAYERS
              </div>
              {reducedMotion ? (
                <StaticFallbackToken />
              ) : (
                <WebGLErrorBoundary fallback={<StaticFallbackToken />}>
                  <Suspense fallback={<StaticFallbackToken />}>
                    <Canvas
                      dpr={[1, 2]}
                      camera={{ position: [0, 0, 5.2], fov: 42 }}
                      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                    >
                      <TokenLayers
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
