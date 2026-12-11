import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PLATES, SushiPlate } from '../data/plates';
import { PlateVisual } from './PlateVisual';

gsap.registerPlugin(ScrollTrigger);

interface ClosingShowcaseProps {
  onNavigateTop: () => void;
  onOpenReserve: (plate?: SushiPlate) => void;
}

/**
 * SECTION 5: CLOSING CIRCULAR SHOWCASE (100vh)
 * Centered monumental title "EVERY BITE" surrounded by all 6 plates
 * arranged in a balanced full circular wreath slowly rotating in a continuous
 * GSAP loop, entering with a ScrollTrigger staggered scale/fade animation.
 */
export const ClosingShowcase: React.FC<ClosingShowcaseProps> = ({
  onNavigateTop,
  onOpenReserve,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const plateSlotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const plateInnerRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const orbit = { angle: 0 };

    const updatePositions = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Balanced circular wreath with generous vertical radiusY
      const radiusX = vw < 768 ? vw * 0.37 : Math.min(vw * 0.31, 440);
      const radiusY = vw < 768 ? vh * 0.27 : Math.min(vh * 0.32, 315);

      PLATES.forEach((_, idx) => {
        const slot = plateSlotRefs.current[idx];
        if (!slot) return;
        const theta = orbit.angle + (idx * Math.PI * 2) / PLATES.length - Math.PI / 2;
        const x = Math.cos(theta) * radiusX;
        const y = Math.sin(theta) * radiusY;

        gsap.set(slot, {
          x,
          y,
          force3D: true,
        });
      });
    };

    updatePositions();

    const ctx = gsap.context(() => {
      // Continuous smooth orbital loop
      gsap.to(orbit, {
        angle: Math.PI * 2,
        duration: 52,
        repeat: -1,
        ease: 'none',
        onUpdate: updatePositions,
      });

      // ScrollTrigger staggered scale/fade entrance for all 6 plates
      const innerEls = plateInnerRefs.current.filter(Boolean);
      gsap.fromTo(
        innerEls,
        { scale: 0.45, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.05,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 64%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      const handleResize = () => updatePositions();
      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#050507]"
    >
      {/* Ambient midnight indigo-to-obsidian radial aura */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 62% at 50% 47%, rgba(30,58,138,0.18) 0%, rgba(12,14,24,0.72) 56%, #050507 100%)',
        }}
      />
      <div className="film-grain pointer-events-none absolute inset-0 opacity-65" />

      {/* Circular Showcase Stage */}
      <div className="relative flex flex-1 min-h-[82vh] w-full items-center justify-center">
        {/* Subtle circular guide rings */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 760"
          className="pointer-events-none absolute w-[86vw] max-w-[960px] h-auto opacity-80"
          fill="none"
        >
          <ellipse
            cx="500"
            cy="380"
            rx="435"
            ry="315"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
          <ellipse
            cx="500"
            cy="380"
            rx="340"
            ry="245"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="2 10"
          />
        </svg>

        {/* Orbiting Wreath of all 6 Plates */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          {PLATES.map((plate, idx) => (
            <button
              key={plate.id}
              ref={(el) => {
                plateSlotRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => onOpenReserve(plate)}
              aria-label={`Reserve ${plate.title} — ${plate.dishName}`}
              className="pointer-events-auto group absolute flex items-center justify-center bg-transparent border-0 p-0 focus:outline-none cursor-pointer"
              style={{ willChange: 'transform' }}
            >
              <div
                ref={(el) => {
                  plateInnerRefs.current[idx] = el;
                }}
                className="relative flex flex-col items-center transition-transform duration-500 group-hover:scale-110"
              >
                <PlateVisual plate={plate} size="sm" />
                <span className="mt-1 rounded-full bg-black/55 px-2.5 py-0.5 font-mono-tech text-[9px] tracking-[0.28em] text-white/70 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100 uppercase">
                  {plate.id} · {plate.title}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Centered Monumental Title */}
        <div
          ref={titleRef}
          className="pointer-events-none relative z-20 flex flex-col items-center text-center px-4"
        >
          <span className="font-jp text-xs sm:text-sm tracking-[0.55em] text-white/55 mb-3">
            一期一会
          </span>
          <h2
            className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-[#FBF8F3] drop-shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
            style={{ fontSize: 'clamp(3.1rem, 9vw, 8.8rem)' }}
          >
            EVERY
            <br />
            BITE
          </h2>
          <p className="mt-5 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.38em] text-white/50 uppercase">
            CRAFTED IN SILENCE · SERVED IN SEASON
          </p>
        </div>
      </div>

      {/* Minimalist Luxury Footer */}
      <footer className="relative z-20 border-t border-white/10 px-6 py-7 sm:px-12 lg:px-16">
        <div className="mx-auto flex max-w-[1440px] flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-[10px] sm:text-[11px] tracking-[0.24em] text-white/45 uppercase">
          <div className="flex items-center gap-4">
            <span className="font-serif-editorial text-base font-semibold tracking-[0.3em] text-white/90">
              KURO TOKYO
            </span>
            <span className="hidden md:inline-block text-white/25">|</span>
            <span className="hidden md:inline-block">NISHIAZABU · MINATO-KU</span>
          </div>

          <div className="flex items-center gap-6 sm:gap-8">
            <button
              type="button"
              onClick={() => onOpenReserve()}
              className="text-white/65 transition-colors hover:text-white cursor-pointer"
            >
              RESERVATIONS
            </button>
            <button
              type="button"
              onClick={onNavigateTop}
              className="text-white/65 transition-colors hover:text-white cursor-pointer"
            >
              BACK TO TOP ↑
            </button>
          </div>

          <div className="text-white/35">© {new Date().getFullYear()} KURO OMAKASE</div>
        </div>
      </footer>
    </section>
  );
};
