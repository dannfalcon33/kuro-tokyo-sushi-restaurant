import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import { PLATES, SushiPlate } from '../data/plates';
import { AmbientCanvas } from './AmbientCanvas';
import { FloatingGarnishes } from './FloatingGarnishes';
import { PlateVisual } from './PlateVisual';

gsap.registerPlugin(Draggable);

interface OrbitalHeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenReserve: (plate?: SushiPlate) => void;
  modalOpen: boolean;
}

const TOTAL = PLATES.length;
const SLOT_STEP = (Math.PI * 2) / TOTAL;

function hexToRgbObj(hex: string) {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function getActiveIndexFromProgress(progress: number): number {
  // Plate i is at front when (i * SLOT_STEP + progress) % (2*PI) == 0
  const raw = Math.round(-progress / SLOT_STEP);
  return ((raw % TOTAL) + TOTAL) % TOTAL;
}

export const OrbitalHero: React.FC<OrbitalHeroProps> = ({
  onNavigate,
  onOpenReserve,
  modalOpen,
}) => {
  const heroRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const titleTextRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const bottomInfoRef = useRef<HTMLDivElement>(null);
  const plateRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const activeIndexRef = useRef(0);
  const orbitStateRef = useRef({ progress: 0 });
  const orbitTweenRef = useRef<gsap.core.Tween | null>(null);
  const bgTweenRef = useRef<gsap.core.Tween | null>(null);
  const didDragRef = useRef(false);
  const bgColorRef = useRef({
    fromR: hexToRgbObj(PLATES[0].bgGradient.from).r,
    fromG: hexToRgbObj(PLATES[0].bgGradient.from).g,
    fromB: hexToRgbObj(PLATES[0].bgGradient.from).b,
    toR: hexToRgbObj(PLATES[0].bgGradient.to).r,
    toG: hexToRgbObj(PLATES[0].bgGradient.to).g,
    toB: hexToRgbObj(PLATES[0].bgGradient.to).b,
  });

  const activePlate = PLATES[activeIndex];

  // Computes elliptical 2.5D coordinates and writes GPU-composited transforms directly
  const layoutPlates = useCallback(() => {
    const progress = orbitStateRef.current.progress;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Responsive radii: ~36vw horizontal, ~11vh vertical on desktop
    const radiusX = vw < 768 ? vw * 0.42 : Math.min(vw * 0.36, 620);
    const radiusY = vh < 680 ? vh * 0.1 : Math.min(vh * 0.115, 118);

    for (let i = 0; i < TOTAL; i++) {
      const el = plateRefs.current[i];
      if (!el) continue;

      const baseAngle = Math.PI / 2 + i * SLOT_STEP;
      const angle = baseAngle + progress;

      const x = Math.cos(angle) * radiusX;
      const y = Math.sin(angle) * radiusY;
      const depth = (Math.sin(angle) + 1) / 2; // 0 = back, 1 = front

      const scale = 0.45 + depth * 0.55;
      const zIndex = Math.max(5, Math.round(depth * 100));
      const opacity = 0.35 + depth * 0.65;

      // Subtle depth-of-field blur only on furthest back plates
      const blurPx = depth < 0.25 ? ((0.25 - depth) / 0.25) * 4.5 : 0;

      gsap.set(el, {
        x,
        y,
        scale,
        opacity,
        zIndex,
        force3D: true,
      });

      el.style.filter = blurPx > 0.15 ? `blur(${blurPx.toFixed(2)}px)` : 'none';
    }

    const nearest = getActiveIndexFromProgress(progress);
    if (nearest !== activeIndexRef.current) {
      activeIndexRef.current = nearest;
      setActiveIndex(nearest);
    }
  }, []);

  // Rotate orbit smoothly along the shortest path to any target dish index
  const rotateToIndex = useCallback(
    (targetIndex: number) => {
      const currentProgress = orbitStateRef.current.progress;
      const currentSlot = -currentProgress / SLOT_STEP;
      const currentMod = ((Math.round(currentSlot) % TOTAL) + TOTAL) % TOTAL;

      let deltaSlots = targetIndex - currentMod;
      if (deltaSlots > TOTAL / 2) deltaSlots -= TOTAL;
      if (deltaSlots < -TOTAL / 2) deltaSlots += TOTAL;

      const targetSlot = Math.round(currentSlot) + deltaSlots;
      const targetProgress = -targetSlot * SLOT_STEP;

      orbitTweenRef.current?.kill();
      orbitTweenRef.current = gsap.to(orbitStateRef.current, {
        progress: targetProgress,
        duration: 1.05,
        ease: 'power3.out',
        onUpdate: layoutPlates,
      });
    },
    [layoutPlates]
  );

  // Step forward (+1) or backward (-1)
  const stepOrbit = useCallback(
    (direction: 1 | -1) => {
      const next = (activeIndexRef.current + direction + TOTAL) % TOTAL;
      rotateToIndex(next);
    },
    [rotateToIndex]
  );

  // Smoothly interpolate Layer 0 background gradient & animate Layer 2/6 text reveals
  useEffect(() => {
    const plate = PLATES[activeIndex];
    const targetFrom = hexToRgbObj(plate.bgGradient.from);
    const targetTo = hexToRgbObj(plate.bgGradient.to);

    // Smooth radial gradient interpolation (kill previous without reverting color state)
    bgTweenRef.current?.kill();
    bgTweenRef.current = gsap.to(bgColorRef.current, {
      fromR: targetFrom.r,
      fromG: targetFrom.g,
      fromB: targetFrom.b,
      toR: targetTo.r,
      toG: targetTo.g,
      toB: targetTo.b,
      duration: 0.95,
      ease: 'power2.out',
      onUpdate: () => {
        if (!bgLayerRef.current) return;
        const c = bgColorRef.current;
        const fromRgb = `rgb(${Math.round(c.fromR)}, ${Math.round(c.fromG)}, ${Math.round(c.fromB)})`;
        const toRgb = `rgb(${Math.round(c.toR)}, ${Math.round(c.toG)}, ${Math.round(c.toB)})`;
        bgLayerRef.current.style.background = `radial-gradient(ellipse 84% 78% at 50% 48%, ${fromRgb} 0%, ${toRgb} 72%, #050507 100%)`;
      },
    });

    // Layer 2 Monumental Typography vertical masked clip-path reveal
    if (titleTextRef.current) {
      gsap.fromTo(
        titleTextRef.current,
        {
          y: 56,
          clipPath: 'inset(100% 0% 0% 0%)',
          opacity: 0.35,
        },
        {
          y: 0,
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.85,
          ease: 'power4.out',
          overwrite: 'auto',
        }
      );
    }

    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.08, ease: 'power3.out', overwrite: 'auto' }
      );
    }

    if (bottomInfoRef.current) {
      gsap.fromTo(
        bottomInfoRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', overwrite: 'auto' }
      );
    }
  }, [activeIndex]);

  // Setup initial layout, GSAP Draggable with inertia + magnetic snap, and resize listener
  useEffect(() => {
    // Initialize background immediately
    if (bgLayerRef.current) {
      const p0 = PLATES[0];
      bgLayerRef.current.style.background = `radial-gradient(ellipse 84% 78% at 50% 48%, ${p0.bgGradient.from} 0%, ${p0.bgGradient.to} 72%, #050507 100%)`;
    }

    layoutPlates();

    const ctx = gsap.context(() => {
      const proxy = document.createElement('div');
      let startProgress = 0;
      let pressStartX = 0;
      let lastX = 0;
      let lastTime = 0;
      let velocity = 0; // radians per second

      const getSensitivity = () => {
        const vw = Math.max(window.innerWidth, 360);
        return (Math.PI * 2) / (vw * 1.15);
      };

      const draggableInstances = Draggable.create(proxy, {
        trigger: heroRef.current,
        type: 'x',
        dragClickables: false,
        clickableTest: (el: Element) => Boolean(el.closest('[data-hud-clickable="true"]')),
        allowNativeTouchScrolling: true,
        minimumMovement: 6,
        onPress() {
          orbitTweenRef.current?.kill();
          didDragRef.current = false;
          startProgress = orbitStateRef.current.progress;
          pressStartX = this.x;
          lastX = this.x;
          lastTime = performance.now();
          velocity = 0;
        },
        onDragStart() {
          didDragRef.current = true;
          setIsDragging(true);
        },
        onDrag() {
          const now = performance.now();
          const dt = Math.max(now - lastTime, 8) / 1000;
          const sens = getSensitivity();

          const dx = this.x - lastX;
          const instantVel = (dx * sens) / dt;
          // Smooth exponential moving average of angular velocity
          velocity = velocity * 0.65 + instantVel * 0.35;

          orbitStateRef.current.progress = startProgress + (this.x - pressStartX) * sens;
          layoutPlates();

          lastX = this.x;
          lastTime = now;
        },
        onDragEnd() {
          setIsDragging(false);
          // Clamp inertia projection and snap magnetically to nearest 2*PI/6 slot
          const clampedVel = Math.max(-5.5, Math.min(5.5, velocity));
          const projected = orbitStateRef.current.progress + clampedVel * 0.24;
          const snapped = Math.round(projected / SLOT_STEP) * SLOT_STEP;

          orbitTweenRef.current?.kill();
          orbitTweenRef.current = gsap.to(orbitStateRef.current, {
            progress: snapped,
            duration: 0.9,
            ease: 'power3.out',
            onUpdate: layoutPlates,
          });
        },
      });

      const handleResize = () => layoutPlates();
      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        draggableInstances.forEach((d) => d.kill());
        orbitTweenRef.current?.kill();
        bgTweenRef.current?.kill();
      };
    }, heroRef);

    return () => ctx.revert();
  }, [layoutPlates]);

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepOrbit(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepOrbit(-1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, stepOrbit]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`relative h-screen min-h-[680px] w-full overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* LAYER 0: Full-bleed smooth radial gradient background */}
      <div ref={bgLayerRef} className="absolute inset-0 z-0 transition-none" />
      {/* Atmospheric vignette + organic film grain */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, transparent 32%, rgba(5,5,7,0.62) 100%)',
        }}
      />
      <div className="film-grain pointer-events-none absolute inset-0 z-[1] opacity-70" />

      {/* LAYER 1: Ambient 2D HTML5 Canvas (~80 bokeh particles & sesame motes) */}
      <AmbientCanvas accentColor={activePlate.accentColor} />

      {/* LAYER 3: Two subtle concentric tilted SVG orbital guide ellipses */}
      <div
        className="pointer-events-none absolute inset-0 z-[3] flex items-center justify-center"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 600"
          className="w-[94vw] max-w-[1440px] h-auto translate-y-[4vh] overflow-visible"
          fill="none"
        >
          {/* Outer orbital ring */}
          <ellipse
            cx="720"
            cy="300"
            rx="560"
            ry="135"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            transform="rotate(-1.5 720 300)"
          />
          {/* Inner concentric orbital ring */}
          <ellipse
            cx="720"
            cy="300"
            rx="440"
            ry="102"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth="1"
            strokeDasharray="3 9"
            transform="rotate(-1.5 720 300)"
          />
          {/* Subtle cardinal axis ticks */}
          <circle cx="160" cy="314" r="2.5" fill="rgba(255,255,255,0.28)" />
          <circle cx="1280" cy="286" r="2.5" fill="rgba(255,255,255,0.28)" />
        </svg>
      </div>

      {/* LAYER 2: Monumental Typography behind front-most plates (z-35) */}
      <div className="pointer-events-none absolute inset-0 z-[35] flex flex-col items-center justify-center pb-[9vh]">
        <div
          ref={subtitleRef}
          className="mb-2 flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.42em] text-white/60 uppercase"
        >
          <span>COURSE {activePlate.id}</span>
          <span className="inline-block h-[1px] w-8 bg-white/30" />
          <span className="font-jp tracking-[0.25em] text-white/75">
            {activePlate.japaneseTitle}
          </span>
        </div>

        <div className="overflow-hidden px-4">
          <h1
            ref={titleTextRef}
            className="font-display text-center font-extrabold uppercase leading-[0.86] tracking-[-0.04em] text-[#FBF8F3]/[0.92] drop-shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
            style={{ fontSize: 'clamp(4.2rem, 17vw, 18.5rem)' }}
          >
            {activePlate.title}
          </h1>
        </div>
      </div>

      {/* LAYER 4: Elliptical 2.5D Carousel (un-isolated container so plate zIndex sandwiches around z-35 title) */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-[6vh]">
        {PLATES.map((plate, idx) => {
          const isFront = idx === activeIndex;
          return (
            <button
              key={plate.id}
              ref={(el) => {
                plateRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => {
                if (!isFront && !didDragRef.current) {
                  rotateToIndex(idx);
                }
              }}
              aria-label={`Select ${plate.title} — ${plate.dishName}`}
              className={`pointer-events-auto absolute flex items-center justify-center bg-transparent border-0 p-0 focus:outline-none ${
                isFront ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer'
              }`}
              style={{ willChange: 'transform, opacity' }}
            >
              <PlateVisual plate={plate} size="xl" priority />
            </button>
          );
        })}
      </div>

      {/* LAYER 5: Floating vector garnishes with GSAP quickTo mouse parallax */}
      <FloatingGarnishes accentColor={activePlate.accentColor} />

      {/* LAYER 6: Ultra-Minimal Editorial HUD */}
      {/* Top Navigation Bar */}
      <header className="pointer-events-none absolute top-0 left-0 right-0 z-[120] flex items-center justify-between px-6 py-6 sm:px-10 lg:px-14 lg:py-8">
        <a
          href="#hero"
          data-hud-clickable="true"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
          className="pointer-events-auto group flex items-baseline gap-3 focus:outline-none"
        >
          <span className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-[0.28em] text-[#FBF8F3]">
            KURO
          </span>
          <span className="font-mono-tech text-[10px] tracking-[0.34em] text-white/50 uppercase transition-colors group-hover:text-white/80">
            TOKYO
          </span>
          <span
            className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full transition-colors duration-500"
            style={{ backgroundColor: activePlate.accentColor }}
          />
        </a>

        <nav className="pointer-events-auto flex items-center gap-6 sm:gap-10">
          <button
            type="button"
            data-hud-clickable="true"
            onClick={() => onNavigate('collection')}
            className="font-mono-tech text-[11px] tracking-[0.24em] text-white/70 uppercase transition-colors hover:text-white cursor-pointer"
          >
            Collection
          </button>
          <button
            type="button"
            data-hud-clickable="true"
            onClick={() => onNavigate('dining-room')}
            className="hidden sm:inline-block font-mono-tech text-[11px] tracking-[0.24em] text-white/70 uppercase transition-colors hover:text-white cursor-pointer"
          >
            Dining Room
          </button>
          <button
            type="button"
            data-hud-clickable="true"
            onClick={() => onOpenReserve(activePlate)}
            className="rounded-full border border-white/25 bg-white/[0.06] px-5 py-2 font-mono-tech text-[11px] tracking-[0.22em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:border-white/60 hover:bg-white hover:text-[#070709] cursor-pointer"
          >
            Reserve
          </button>
        </nav>
      </header>

      {/* Right Rail: Clickable Vertical Index 01 to 06 */}
      <aside
        aria-label="Course selector"
        className="pointer-events-auto absolute right-5 sm:right-8 lg:right-12 top-1/2 z-[120] -translate-y-1/2 flex flex-col items-end gap-3.5"
      >
        {PLATES.map((plate, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={plate.id}
              type="button"
              data-hud-clickable="true"
              onClick={() => rotateToIndex(idx)}
              className="group flex items-center gap-3 py-1 focus:outline-none cursor-pointer"
              aria-current={isActive ? 'true' : undefined}
              aria-label={`Jump to ${plate.id} ${plate.title}`}
            >
              <span
                className={`hidden md:inline-block font-mono-tech text-[10px] tracking-[0.25em] uppercase transition-all duration-300 ${
                  isActive
                    ? 'opacity-100 translate-x-0 text-white'
                    : 'opacity-0 translate-x-2 text-white/50 group-hover:opacity-75 group-hover:translate-x-0'
                }`}
              >
                {plate.title}
              </span>
              <span
                className={`block h-[1px] transition-all duration-500 ${
                  isActive ? 'w-10 bg-white' : 'w-3.5 bg-white/30 group-hover:w-6 group-hover:bg-white/60'
                }`}
              />
              <span
                className={`font-mono-tech text-xs tracking-[0.14em] transition-colors duration-300 ${
                  isActive ? 'text-white font-bold' : 'text-white/40 group-hover:text-white/75'
                }`}
              >
                {plate.id}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Bottom-Left: Active Dish Details */}
      <div
        ref={bottomInfoRef}
        className="pointer-events-none absolute bottom-7 left-6 sm:bottom-10 sm:left-10 lg:bottom-12 lg:left-14 z-[120] max-w-[300px] sm:max-w-[360px]"
      >
        <div className="flex items-center gap-3 mb-2">
          <span className="font-mono-tech text-[11px] tracking-[0.26em] text-white/60">
            {activePlate.id} / 0{TOTAL}
          </span>
          <span className="h-[1px] w-5 bg-white/25" />
          <span className="font-jp text-xs text-white/80">{activePlate.japaneseTitle}</span>
        </div>

        <h2 className="font-serif-editorial text-2xl sm:text-[28px] font-medium leading-tight text-[#FBF8F3] mb-2">
          {activePlate.dishName}
        </h2>

        <p className="hidden sm:block text-xs sm:text-[13px] leading-relaxed text-white/65 font-light mb-3.5">
          {activePlate.description}
        </p>

        <div className="flex items-center gap-4 font-mono-tech text-xs">
          <span className="text-white tracking-[0.12em] font-bold">{activePlate.price}</span>
          <span className="text-white/30">·</span>
          <span className="text-white/60 tracking-[0.14em] uppercase">{activePlate.pieces}</span>
        </div>
      </div>

      {/* Bottom-Center: Drag Pill Badge */}
      <div className="pointer-events-none absolute bottom-7 sm:bottom-10 lg:bottom-12 left-1/2 z-[120] -translate-x-1/2 hidden md:flex items-center">
        <div className="animate-subtle-pulse flex items-center gap-3 rounded-full border border-white/15 bg-black/25 px-5 py-2 backdrop-blur-md">
          <span className="font-mono-tech text-[10px] tracking-[0.3em] text-white/80 uppercase">
            ← DRAG TO EXPLORE →
          </span>
        </div>
      </div>

      {/* Bottom-Right: Subtle Keyboard / Scroll Hint */}
      <div className="pointer-events-none absolute bottom-10 right-10 lg:bottom-12 lg:right-14 z-[120] hidden lg:flex items-center gap-3 font-mono-tech text-[10px] tracking-[0.26em] text-white/45 uppercase">
        <span>SCROLL TO DESCEND</span>
        <span className="inline-block h-6 w-[1px] bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
};
